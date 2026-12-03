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
Object.defineProperty(exports, "__esModule", { value: true });
exports.District = void 0;
const provinces_entity_1 = require("../../provinces/entities/provinces.entity");
const typeorm_1 = require("typeorm");
let District = class District {
    id;
    name;
    province;
};
exports.District = District;
__decorate([
    (0, typeorm_1.PrimaryColumn)(),
    __metadata("design:type", Number)
], District.prototype, "id", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'varchar', length: 225, unique: true }),
    __metadata("design:type", String)
], District.prototype, "name", void 0);
__decorate([
    (0, typeorm_1.ManyToOne)(() => provinces_entity_1.Province),
    (0, typeorm_1.JoinColumn)({ name: 'province_id', referencedColumnName: 'id' }),
    __metadata("design:type", provinces_entity_1.Province)
], District.prototype, "province", void 0);
exports.District = District = __decorate([
    (0, typeorm_1.Entity)('districts')
], District);
//# sourceMappingURL=districts.entity.js.map