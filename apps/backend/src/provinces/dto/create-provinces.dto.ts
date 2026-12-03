import { IsInt, IsNotEmpty, IsString, MaxLength } from 'class-validator';

export class CreateProvinceDto {
  @IsString()
  @IsNotEmpty()
  @MaxLength(200)
  name: string;

  @IsInt()
  id: number;
}
