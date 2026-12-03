import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Kyc } from './entities/kyc.entity';
import { CreateKycDto } from './dto/create-kyc.dto';
import { UpdateKycDto } from './dto/update-kyc.dto';
import { parse } from 'csv-parse/sync';

@Injectable()
export class KycService {
  constructor(
    @InjectRepository(Kyc)
    private readonly kycRepository: Repository<Kyc>,
  ) {}

  findAll() {
    return this.kycRepository.find();
  }

  async create(createKycDto: CreateKycDto, profilePhoto?: Express.Multer.File) {
    const kyc = this.kycRepository.create({
      ...createKycDto,

      profilePhoto: profilePhoto
        ? `/uploads/kyc/${profilePhoto.filename}`
        : null,
    });

    return this.kycRepository.save(kyc);
  }

  async importCsv(file: Express.Multer.File) {
    if (!file) {
      throw new BadRequestException('CSV file is required');
    }

    if (!file.originalname.toLowerCase().endsWith('.csv')) {
      throw new BadRequestException('Only CSV files are allowed');
    }

    if (!file.buffer || file.buffer.length === 0) {
      throw new BadRequestException('CSV file is empty');
    }

    let records: Record<string, string>[];

    try {
      const csvContent = file.buffer.toString('utf-8');

      records = parse(csvContent, {
        columns: true,
        skip_empty_lines: true,
        trim: true,
        bom: true,
      });
    } catch (error) {
      throw new BadRequestException(
        `Invalid CSV file: ${error instanceof Error ? error.message : 'Unable to parse CSV'}`,
      );
    }

    if (!records.length) {
      throw new BadRequestException('CSV file is empty');
    }

    const kycs = records.map((row, index) => {
      const rowNumber = index + 2;

      if (!row.fullName) {
        throw new BadRequestException(`Row ${rowNumber}: fullName is required`);
      }

      if (!row.gender) {
        throw new BadRequestException(`Row ${rowNumber}: gender is required`);
      }

      if (!['Male', 'Female', 'Other'].includes(row.gender)) {
        throw new BadRequestException(
          `Row ${rowNumber}: gender must be Male, Female or Other`,
        );
      }

      if (!row.dobAd) {
        throw new BadRequestException(`Row ${rowNumber}: dobAd is required`);
      }

      if (!row.citizenshipNumber) {
        throw new BadRequestException(
          `Row ${rowNumber}: citizenshipNumber is required`,
        );
      }

      if (!row.phoneNumber) {
        throw new BadRequestException(
          `Row ${rowNumber}: phoneNumber is required`,
        );
      }

      const permanentProvinceId = Number(row.permanentProvinceId);
      const permanentDistrictId = Number(row.permanentDistrictId);
      const permanentMunicipalityId = Number(row.permanentMunicipalityId);
      const permanentWardNo = Number(row.permanentWardNo);

      if (!Number.isInteger(permanentProvinceId)) {
        throw new BadRequestException(
          `Row ${rowNumber}: permanentProvinceId must be a number`,
        );
      }

      if (!Number.isInteger(permanentDistrictId)) {
        throw new BadRequestException(
          `Row ${rowNumber}: permanentDistrictId must be a number`,
        );
      }

      if (!Number.isInteger(permanentMunicipalityId)) {
        throw new BadRequestException(
          `Row ${rowNumber}: permanentMunicipalityId must be a number`,
        );
      }

      if (!Number.isInteger(permanentWardNo)) {
        throw new BadRequestException(
          `Row ${rowNumber}: permanentWardNo must be a number`,
        );
      }

      const temporaryProvinceId = row.temporaryProvinceId
        ? Number(row.temporaryProvinceId)
        : null;

      const temporaryDistrictId = row.temporaryDistrictId
        ? Number(row.temporaryDistrictId)
        : null;

      const temporaryMunicipalityId = row.temporaryMunicipalityId
        ? Number(row.temporaryMunicipalityId)
        : null;

      const temporaryWardNo = row.temporaryWardNo
        ? Number(row.temporaryWardNo)
        : null;

      if (row.temporaryProvinceId && !Number.isInteger(temporaryProvinceId)) {
        throw new BadRequestException(
          `Row ${rowNumber}: invalid temporaryProvinceId`,
        );
      }

      if (row.temporaryDistrictId && !Number.isInteger(temporaryDistrictId)) {
        throw new BadRequestException(
          `Row ${rowNumber}: invalid temporaryDistrictId`,
        );
      }

      if (
        row.temporaryMunicipalityId &&
        !Number.isInteger(temporaryMunicipalityId)
      ) {
        throw new BadRequestException(
          `Row ${rowNumber}: invalid temporaryMunicipalityId`,
        );
      }

      if (row.temporaryWardNo && !Number.isInteger(temporaryWardNo)) {
        throw new BadRequestException(
          `Row ${rowNumber}: invalid temporaryWardNo`,
        );
      }

      return this.kycRepository.create({
        fullName: row.fullName,
        gender: row.gender,

        dobBs: row.dobBs || null,
        dobAd: row.dobAd,

        citizenshipNumber: row.citizenshipNumber,

        citizenshipIssuedDistrict: row.citizenshipIssuedDistrict || null,

        citizenshipIssuedDate: row.citizenshipIssuedDate || null,

        phoneNumber: row.phoneNumber,
        email: row.email || null,

        permanentProvinceId,
        permanentDistrictId,
        permanentMunicipalityId,
        permanentWardNo,

        temporaryProvinceId,
        temporaryDistrictId,
        temporaryMunicipalityId,
        temporaryWardNo,

        fatherName: row.fatherName || null,
        motherName: row.motherName || null,
        grandfatherName: row.grandfatherName || null,
        occupation: row.occupation || null,
        panNumber: row.panNumber || null,

        profilePhoto: null,
      });
    });

    const chunkSize = 500;

    for (let i = 0; i < kycs.length; i += chunkSize) {
      const chunk = kycs.slice(i, i + chunkSize);

      await this.kycRepository.save(chunk);
    }

    return {
      message: 'CSV imported successfully',
      totalRows: kycs.length,
    };
  }

  async findOne(id: string) {
    const kyc = await this.kycRepository.findOne({
      where: { id },
    });
    if (!kyc) {
      throw new NotFoundException('kyc id not found');
    }
    return kyc;
  }

  async update(
    id: string,
    updateKycDto: UpdateKycDto,
    profilePhoto?: Express.Multer.File,
  ) {
    const kyc = await this.kycRepository.findOne({
      where: { id },
    });

    if (!kyc) {
      throw new NotFoundException(`KYC with ID ${id} not found`);
    }

    Object.assign(kyc, updateKycDto);

    if (profilePhoto) {
      kyc.profilePhoto = `/uploads/kyc/${profilePhoto.filename}`;
    }

    return this.kycRepository.save(kyc);
  }

  async remove(id: string) {
    const kyc = await this.kycRepository.findOne({
      where: { id },
    });

    if (!kyc) {
      throw new NotFoundException(`KYC with ID ${id} not found`);
    }

    await this.kycRepository.remove(kyc);

    return {
      message: 'KYC deleted successfully',
    };
  }

  // async exportCsv() {
  //   const kycs = await this.kycRepository.find();

  //   const data = kycs.map((kyc) => ({
  //     ID: kyc.id,
  //     'Full Name': kyc.fullName,
  //     Gender: kyc.gender,
  //     'Date of Birth (BS)': kyc.dobBs,
  //     'Date of Birth (AD)': kyc.dobAd,
  //     'Citizenship Number': kyc.citizenshipNumber,
  //     'Issued District': kyc.citizenshipIssuedDistrict,
  //     'Citizenship Issued Date': kyc.citizenshipIssuedDate,
  //     'Phone Number': kyc.phoneNumber,
  //     Email: kyc.email,

  //     'Permanent Province': kyc.permanentProvinceId?.name ?? '',
  //     'Permanent District': kyc.permanentDistrictId?.name ?? '',
  //     'Permanent Municipality': kyc.permanentMunicipalityId?.name ?? '',
  //     'Permanent Ward No': kyc.permanentWardNo ?? '',

  //     'Temporary Province': kyc.temporaryProvinceId?.name ?? '',
  //     'Temporary District': kyc.temporaryDistrictId?.name ?? '',
  //     'Temporary Municipality': kyc.temporaryMunicipalityId?.name ?? '',
  //     'Temporary Ward No': kyc.temporaryWardNo ?? '',

  //     'Father Name': kyc.fatherName,
  //     'Mother Name': kyc.motherName,
  //     'Grandfather Name': kyc.grandfatherName,
  //     Occupation: kyc.occupation,
  //     'PAN Number': kyc.panNumber,

  //     'Profile Photo': kyc.profilePhoto ?? '',
  //   }));

  //   const parser = new Parser();
  //   return parser.parse(data);
  // }
}
