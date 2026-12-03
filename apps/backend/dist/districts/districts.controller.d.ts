import { DistrictService } from './districts.service';
import { CreateDistrictDto } from './dto/create-districts.dto';
import { UpdateDistrictsDto } from './dto/update-districts.dto';
export declare class DistrictsController {
    private readonly districtsService;
    constructor(districtsService: DistrictService);
    findAll(): Promise<import("./entities/districts.entity").District[]>;
    create(createDistrictDto: CreateDistrictDto): Promise<import("./entities/districts.entity").District>;
    update(id: number, updateDistrictsDto: UpdateDistrictsDto): Promise<import("./entities/districts.entity").District>;
    remove(id: number): Promise<{
        message: string;
    }>;
}
