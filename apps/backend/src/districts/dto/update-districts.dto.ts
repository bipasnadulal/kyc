import { PartialType } from '@nestjs/swagger';
import { CreateDistrictDto } from './create-districts.dto';

export class UpdateDistrictsDto extends PartialType(CreateDistrictDto) {}
