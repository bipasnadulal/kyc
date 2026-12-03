import { Repository } from 'typeorm';
import { Kyc } from './entities/kyc.entity';
import { CreateKycDto } from './dto/create-kyc.dto';
import { UpdateKycDto } from './dto/update-kyc.dto';
export declare class KycService {
    private readonly kycRepository;
    constructor(kycRepository: Repository<Kyc>);
    findAll(): Promise<Kyc[]>;
    create(createKycDto: CreateKycDto, profilePhoto?: Express.Multer.File): Promise<Kyc>;
    importCsv(file: Express.Multer.File): Promise<{
        message: string;
        totalRows: number;
    }>;
    findOne(id: string): Promise<Kyc>;
    update(id: string, updateKycDto: UpdateKycDto, profilePhoto?: Express.Multer.File): Promise<Kyc>;
    remove(id: string): Promise<{
        message: string;
    }>;
}
