import { PartialType } from '@nestjs/swagger';
import { CreateMunicipalitiesDto } from './create-muncipalities.dto';

export class UpdateMunicipalitiesDto extends PartialType(
  CreateMunicipalitiesDto,
) {}
