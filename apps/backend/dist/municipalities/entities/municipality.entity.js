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
exports.Municipality = void 0;
const districts_entity_1 = require("../../districts/entities/districts.entity");
const typeorm_1 = require("typeorm");
let Municipality = class Municipality {
    id;
    name;
    district;
};
exports.Municipality = Municipality;
__decorate([
    (0, typeorm_1.PrimaryColumn)({ unique: true }),
    __metadata("design:type", Number)
], Municipality.prototype, "id", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'varchar', length: 225, unique: true }),
    __metadata("design:type", String)
], Municipality.prototype, "name", void 0);
__decorate([
    (0, typeorm_1.ManyToOne)(() => districts_entity_1.District),
    (0, typeorm_1.JoinColumn)({ name: 'district_id', referencedColumnName: 'id' }),
    __metadata("design:type", districts_entity_1.District)
], Municipality.prototype, "district", void 0);
exports.Municipality = Municipality = __decorate([
    (0, typeorm_1.Entity)('municipalities')
], Municipality);
//# sourceMappingURL=municipality.entity.js.map