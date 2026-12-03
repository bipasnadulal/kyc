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
exports.ProvincesService = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const typeorm_2 = require("typeorm");
const provinces_entity_1 = require("./entities/provinces.entity");
let ProvincesService = class ProvincesService {
    provinceRepository;
    constructor(provinceRepository) {
        this.provinceRepository = provinceRepository;
    }
    findAll() {
        return this.provinceRepository.find();
    }
    async create(createProvinceDto) {
        const provinces = this.provinceRepository.create(createProvinceDto);
        return this.provinceRepository.save(provinces);
    }
    async findOne(id) {
        const province = await this.provinceRepository.findOne({
            where: { id },
        });
        if (!province) {
            throw new common_1.NotFoundException('Province id not found');
        }
        return province;
    }
    async update(id, updateProvinceDto) {
        const provinces = await this.provinceRepository.preload({
            id,
            ...updateProvinceDto,
        });
        if (!provinces) {
            throw new common_1.NotFoundException(`Province with ID ${id} not found`);
        }
        return this.provinceRepository.save(provinces);
    }
    async remove(id) {
        const provinces = await this.provinceRepository.findOne({
            where: { id },
        });
        if (!provinces) {
            throw new common_1.NotFoundException(`Province with ID ${id} not found`);
        }
        await this.provinceRepository.remove(provinces);
        return {
            message: 'Province deleted successfully',
        };
    }
};
exports.ProvincesService = ProvincesService;
exports.ProvincesService = ProvincesService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, typeorm_1.InjectRepository)(provinces_entity_1.Province)),
    __metadata("design:paramtypes", [typeorm_2.Repository])
], ProvincesService);
//# sourceMappingURL=provinces.service.js.map