import { KycService } from './kyc.service';
import { CreateKycDto } from './dto/create-kyc.dto';
import { UpdateKycDto } from './dto/update-kyc.dto';
export declare class KycController {
    private readonly kycService;
    constructor(kycService: KycService);
    findAll(): Promise<import("./entities/kyc.entity").Kyc[]>;
    create(createKycDto: CreateKycDto, profilePhoto?: Express.Multer.File): Promise<import("./entities/kyc.entity").Kyc>;
    importCsv(file: Express.Multer.File): Promise<{
        message: string;
        totalRows: number;
    }>;
    findOne(id: string): Promise<import("./entities/kyc.entity").Kyc>;
    update(id: string, updateKycDto: UpdateKycDto, profilePhoto?: Express.Multer.File): Promise<import("./entities/kyc.entity").Kyc>;
    remove(id: string): Promise<{
        message: string;
    }>;
}
