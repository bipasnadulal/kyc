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
exports.MunicipalitiesController = void 0;
const common_1 = require("@nestjs/common");
const municipalities_service_1 = require("./municipalities.service");
const create_muncipalities_dto_1 = require("./dto/create-muncipalities.dto");
const update_muncipalities_dto_1 = require("./dto/update-muncipalities.dto");
let MunicipalitiesController = class MunicipalitiesController {
    municipalityService;
    constructor(municipalityService) {
        this.municipalityService = municipalityService;
    }
    findAll() {
        return this.municipalityService.findAll();
    }
    create(createMunicipalitiesDto) {
        return this.municipalityService.create(createMunicipalitiesDto);
    }
    update(id, updateMuncipalitiesDto) {
        return this.municipalityService.update(id, updateMuncipalitiesDto);
    }
    remove(id) {
        return this.municipalityService.remove(id);
    }
};
exports.MunicipalitiesController = MunicipalitiesController;
__decorate([
    (0, common_1.Get)(),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", void 0)
], MunicipalitiesController.prototype, "findAll", null);
__decorate([
    (0, common_1.Post)(),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [create_muncipalities_dto_1.CreateMunicipalitiesDto]),
    __metadata("design:returntype", void 0)
], MunicipalitiesController.prototype, "create", null);
__decorate([
    (0, common_1.Patch)(':id'),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number, update_muncipalities_dto_1.UpdateMunicipalitiesDto]),
    __metadata("design:returntype", void 0)
], MunicipalitiesController.prototype, "update", null);
__decorate([
    (0, common_1.Delete)(':id'),
    __param(0, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number]),
    __metadata("design:returntype", void 0)
], MunicipalitiesController.prototype, "remove", null);
exports.MunicipalitiesController = MunicipalitiesController = __decorate([
    (0, common_1.Controller)('municipality'),
    __metadata("design:paramtypes", [municipalities_service_1.MunicipalityService])
], MunicipalitiesController);
//# sourceMappingURL=municipalities.controller.js.map