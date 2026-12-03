import { Province } from 'src/provinces/entities/provinces.entity';
import { Column, Entity, PrimaryColumn, ManyToOne, JoinColumn } from 'typeorm';

@Entity('districts')
export class District {
  @PrimaryColumn()
  id: number;

  @Column({ type: 'varchar', length: 225, unique: true })
  name: string;

  @ManyToOne(() => Province)
  // name: Name of the foreign key column in the current table.
  // referencedColumnName: column in the target entity that this foreign key references
  @JoinColumn({ name: 'province_id', referencedColumnName: 'id' })
  province: Province;
}
