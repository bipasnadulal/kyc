"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.KycService = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const typeorm_2 = require("typeorm");
const kyc_entity_1 = require("./entities/kyc.entity");
const sync_1 = require("csv-parse/sync");
let KycService = class KycService {
    kycRepository;
    constructor(kycRepository) {
        this.kycRepository = kycRepository;
    }
    findAll() {
        return this.kycRepository.find();
    }
    async create(createKycDto, profilePhoto) {
        const kyc = this.kycRepository.create({
            ...createKycDto,
            profilePhoto: profilePhoto
                ? `/uploads/kyc/${profilePhoto.filename}`
                : null,
        });
        return this.kycRepository.save(kyc);
    }
    async importCsv(file) {
        if (!file) {
            throw new common_1.BadRequestException('CSV file is required');
        }
        if (!file.originalname.toLowerCase().endsWith('.csv')) {
            throw new common_1.BadRequestException('Only CSV files are allowed');
        }
        if (!file.buffer || file.buffer.length === 0) {
            throw new common_1.BadRequestException('CSV file is empty');
        }
        let records;
        try {
            const csvContent = file.buffer.toString('utf-8');
            records = (0, sync_1.parse)(csvContent, {
                columns: true,
                skip_empty_lines: true,
                trim: true,
                bom: true,
            });
        }
        catch (error) {
            throw new common_1.BadRequestException(`Invalid CSV file: ${error instanceof Error ? error.message : 'Unable to parse CSV'}`);
        }
        if (!records.length) {
            throw new common_1.BadRequestException('CSV file is empty');
        }
        const kycs = records.map((row, index) => {
            const rowNumber = index + 2;
            if (!row.fullName) {
                throw new common_1.BadRequestException(`Row ${rowNumber}: fullName is required`);
            }
            if (!row.gender) {
                throw new common_1.BadRequestException(`Row ${rowNumber}: gender is required`);
            }
            if (!['Male', 'Female', 'Other'].includes(row.gender)) {
                throw new common_1.BadRequestException(`Row ${rowNumber}: gender must be Male, Female or Other`);
            }
            if (!row.dobAd) {
                throw new common_1.BadRequestException(`Row ${rowNumber}: dobAd is required`);
            }
            if (!row.citizenshipNumber) {
                throw new common_1.BadRequestException(`Row ${rowNumber}: citizenshipNumber is required`);
            }
            if (!row.phoneNumber) {
                throw new common_1.BadRequestException(`Row ${rowNumber}: phoneNumber is required`);
            }
            const permanentProvinceId = Number(row.permanentProvinceId);
            const permanentDistrictId = Number(row.permanentDistrictId);
            const permanentMunicipalityId = Number(row.permanentMunicipalityId);
            const permanentWardNo = Number(row.permanentWardNo);
            if (!Number.isInteger(permanentProvinceId)) {
                throw new common_1.BadRequestException(`Row ${rowNumber}: permanentProvinceId must be a number`);
            }
            if (!Number.isInteger(permanentDistrictId)) {
                throw new common_1.BadRequestException(`Row ${rowNumber}: permanentDistrictId must be a number`);
            }
            if (!Number.isInteger(permanentMunicipalityId)) {
                throw new common_1.BadRequestException(`Row ${rowNumber}: permanentMunicipalityId must be a number`);
            }
            if (!Number.isInteger(permanentWardNo)) {
                throw new common_1.BadRequestException(`Row ${rowNumber}: permanentWardNo must be a number`);
            }
            const temporaryProvinceId = row.temporaryProvinceId
                ? Number(row.temporaryProvinceId)
                : null;
            const temporaryDistrictId = row.temporaryDistrictId
                ? Number(row.temporaryDistrictId)
                : null;
            const temporaryMunicipalityId = row.temporaryMunicipalityId
                ? Number(row.temporaryMunicipalityId)
                : null;
            const temporaryWardNo = row.temporaryWardNo
                ? Number(row.temporaryWardNo)
                : null;
            if (row.temporaryProvinceId && !Number.isInteger(temporaryProvinceId)) {
                throw new common_1.BadRequestException(`Row ${rowNumber}: invalid temporaryProvinceId`);
            }
            if (row.temporaryDistrictId && !Number.isInteger(temporaryDistrictId)) {
                throw new common_1.BadRequestException(`Row ${rowNumber}: invalid temporaryDistrictId`);
            }
            if (row.temporaryMunicipalityId &&
                !Number.isInteger(temporaryMunicipalityId)) {
                throw new common_1.BadRequestException(`Row ${rowNumber}: invalid temporaryMunicipalityId`);
            }
            if (row.temporaryWardNo && !Number.isInteger(temporaryWardNo)) {
                throw new common_1.BadRequestException(`Row ${rowNumber}: invalid temporaryWardNo`);
            }
            return this.kycRepository.create({
                fullName: row.fullName,
                gender: row.gender,
                dobBs: row.dobBs || null,
                dobAd: row.dobAd,
                citizenshipNumber: row.citizenshipNumber,
                citizenshipIssuedDistrict: row.citizenshipIssuedDistrict || null,
                citizenshipIssuedDate: row.citizenshipIssuedDate || null,
                phoneNumber: row.phoneNumber,
                email: row.email || null,
                permanentProvinceId,
                permanentDistrictId,
                permanentMunicipalityId,
                permanentWardNo,
                temporaryProvinceId,
                temporaryDistrictId,
                temporaryMunicipalityId,
                temporaryWardNo,
                fatherName: row.fatherName || null,
                motherName: row.motherName || null,
                grandfatherName: row.grandfatherName || null,
                occupation: row.occupation || null,
                panNumber: row.panNumber || null,
                profilePhoto: null,
            });
        });
        const chunkSize = 500;
        for (let i = 0; i < kycs.length; i += chunkSize) {
            const chunk = kycs.slice(i, i + chunkSize);
            await this.kycRepository.save(chunk);
        }
        return {
            message: 'CSV imported successfully',
            totalRows: kycs.length,
        };
    }
    async findOne(id) {
        const kyc = await this.kycRepository.findOne({
            where: { id },
        });
        if (!kyc) {
            throw new common_1.NotFoundException('kyc id not found');
        }
        return kyc;
    }
    async update(id, updateKycDto, profilePhoto) {
        const kyc = await this.kycRepository.findOne({
            where: { id },
        });
        if (!kyc) {
            throw new common_1.NotFoundException(`KYC with ID ${id} not found`);
        }
        Object.assign(kyc, updateKycDto);
        if (profilePhoto) {
            kyc.profilePhoto = `/uploads/kyc/${profilePhoto.filename}`;
        }
        return this.kycRepository.save(kyc);
    }
    async remove(id) {
        const kyc = await this.kycRepository.findOne({
            where: { id },
        });
        if (!kyc) {
            throw new common_1.NotFoundException(`KYC with ID ${id} not found`);
        }
        await this.kycRepository.remove(kyc);
        return {
            message: 'KYC deleted successfully',
        };
    }
};
exports.KycService = KycService;
exports.KycService = KycService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, typeorm_1.InjectRepository)(kyc_entity_1.Kyc)),
    __metadata("design:paramtypes", [typeorm_2.Repository])
], KycService);
//# sourceMappingURL=kyc.service.js.map