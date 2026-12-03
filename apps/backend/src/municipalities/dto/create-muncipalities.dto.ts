import { IsInt, IsNotEmpty, IsString, MaxLength } from 'class-validator';

export class CreateMunicipalitiesDto {
  @IsString()
  @IsNotEmpty()
  @MaxLength(200)
  name: string;

  @IsInt()
  id: number;

  @IsInt()
  district_id: number;
}
