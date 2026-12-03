"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.UpdateDistrictsDto = void 0;
const swagger_1 = require("@nestjs/swagger");
const create_districts_dto_1 = require("./create-districts.dto");
class UpdateDistrictsDto extends (0, swagger_1.PartialType)(create_districts_dto_1.CreateDistrictDto) {
}
exports.UpdateDistrictsDto = UpdateDistrictsDto;
//# sourceMappingURL=update-districts.dto.js.map