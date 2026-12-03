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
exports.MunicipalityService = void 0;
const typeorm_1 = require("@nestjs/typeorm");
const municipality_entity_1 = require("./entities/municipality.entity");
const typeorm_2 = require("typeorm");
const common_1 = require("@nestjs/common");
let MunicipalityService = class MunicipalityService {
    municipalityRepository;
    constructor(municipalityRepository) {
        this.municipalityRepository = municipalityRepository;
    }
    findAll() {
        return this.municipalityRepository.find({
            relations: { district: { province: true } },
        });
    }
    async create(createMuncipalitiesDto) {
        const municipalities = this.municipalityRepository.create(createMuncipalitiesDto);
        return this.municipalityRepository.save(municipalities);
    }
    async findOne(id) {
        const municipality = await this.municipalityRepository.findOne({
            where: { id },
        });
        if (!municipality) {
            throw new common_1.NotFoundException('Muncipality ID not found');
        }
        return municipality;
    }
    async update(id, updateMunicipalitiesDto) {
        const municipality = await this.municipalityRepository.preload({
            id,
            ...updateMunicipalitiesDto,
        });
        if (!municipality) {
            throw new common_1.NotFoundException(`Municipality with ID ${id} not found`);
        }
        return this.municipalityRepository.save(municipality);
    }
    async remove(id) {
        const municipality = await this.municipalityRepository.findOne({
            where: { id },
        });
        if (!municipality) {
            throw new common_1.NotFoundException(`Municipality with ID ${id} not found`);
        }
        await this.municipalityRepository.remove(municipality);
        return {
            message: 'District deleted successfully.',
        };
    }
};
exports.MunicipalityService = MunicipalityService;
exports.MunicipalityService = MunicipalityService = __decorate([
    __param(0, (0, typeorm_1.InjectRepository)(municipality_entity_1.Municipality)),
    __metadata("design:paramtypes", [typeorm_2.Repository])
], MunicipalityService);
//# sourceMappingURL=municipalities.service.js.map