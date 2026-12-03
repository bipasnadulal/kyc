import { IsInt, IsNotEmpty, IsString, MaxLength } from 'class-validator';

export class CreateDistrictDto {
  @IsInt()
  id: number;

  @IsString()
  @IsNotEmpty()
  @MaxLength(200)
  name: string;

  @IsInt()
  province_id: number;
}
