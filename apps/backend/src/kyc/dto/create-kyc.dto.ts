import { Type } from 'class-transformer';
import {
  IsDateString,
  IsIn,
  IsInt,
  IsNotEmpty,
  IsOptional,
  IsString,
  IsEmail,
  MaxLength,
} from 'class-validator';

export class CreateKycDto {
  @IsString()
  @IsNotEmpty()
  @MaxLength(200)
  fullName: string;

  @IsString()
  @IsNotEmpty()
  @IsIn(['Male', 'Female', 'Other'])
  gender: string;

  @IsOptional()
  @IsString()
  @MaxLength(10)
  dobBs?: string;

  @IsDateString()
  dobAd: string;

  @IsString()
  @IsNotEmpty()
  @MaxLength(50)
  citizenshipNumber: string;

  @IsOptional()
  @IsString()
  @MaxLength(100)
  citizenshipIssuedDistrict?: string;

  @IsOptional()
  @IsDateString()
  citizenshipIssuedDate?: string;

  @IsString()
  @IsNotEmpty()
  @MaxLength(20)
  phoneNumber: string;

  @IsOptional()
  @IsEmail()
  @MaxLength(255)
  email?: string;

  @Type(() => Number)
  @IsInt()
  permanentProvinceId: number;

  @Type(() => Number)
  @IsInt()
  permanentDistrictId: number;

  @Type(() => Number)
  @IsInt()
  permanentMunicipalityId: number;

  @Type(() => Number)
  @IsInt()
  permanentWardNo: number;

  @IsOptional()
  @IsInt()
  temporaryProvinceId?: number;

  @IsOptional()
  @IsInt()
  temporaryDistrictId?: number;

  @IsOptional()
  @IsInt()
  temporaryMunicipalityId?: number;

  @IsOptional()
  @IsInt()
  temporaryWardNo?: number;

  @IsOptional()
  @IsString()
  @MaxLength(200)
  fatherName?: string;

  @IsOptional()
  @IsString()
  @MaxLength(200)
  motherName?: string;

  @IsOptional()
  @IsString()
  @MaxLength(200)
  grandfatherName?: string;

  @IsOptional()
  @IsString()
  @MaxLength(100)
  occupation?: string;

  @IsOptional()
  @IsString()
  @MaxLength(20)
  panNumber?: string;
}
