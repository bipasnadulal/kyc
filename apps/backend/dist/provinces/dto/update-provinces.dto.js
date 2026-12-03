"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.UpdateProvincesDto = void 0;
const swagger_1 = require("@nestjs/swagger");
const create_provinces_dto_1 = require("./create-provinces.dto");
class UpdateProvincesDto extends (0, swagger_1.PartialType)(create_provinces_dto_1.CreateProvinceDto) {
}
exports.UpdateProvincesDto = UpdateProvincesDto;
//# sourceMappingURL=update-provinces.dto.js.map