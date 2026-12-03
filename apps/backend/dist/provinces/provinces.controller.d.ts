import { ProvincesService } from './provinces.service';
import { CreateProvinceDto } from './dto/create-provinces.dto';
import { UpdateProvincesDto } from './dto/update-provinces.dto';
export declare class ProvincesController {
    private readonly provincesService;
    constructor(provincesService: ProvincesService);
    findAll(): Promise<import("./entities/provinces.entity").Province[]>;
    create(createProvinceDto: CreateProvinceDto): Promise<import("./entities/provinces.entity").Province>;
    update(id: number, updateProvincesDto: UpdateProvincesDto): Promise<import("./entities/provinces.entity").Province>;
    remove(id: number): Promise<{
        message: string;
    }>;
}
