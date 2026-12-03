import { District } from 'src/districts/entities/districts.entity';
import { Column, Entity, JoinColumn, ManyToOne, PrimaryColumn } from 'typeorm';

@Entity('municipalities')
export class Municipality {
  @PrimaryColumn({ unique: true })
  id: number;

  @Column({ type: 'varchar', length: 225, unique: true })
  name: string;

  @ManyToOne(() => District)
  @JoinColumn({ name: 'district_id', referencedColumnName: 'id' })
  district: District;
}
