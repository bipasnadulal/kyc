import { Column, Entity, PrimaryColumn } from 'typeorm';

@Entity('provinces')
export class Province {
  @PrimaryColumn({unique: true})
  id: number;

  @Column({ type: 'varchar', length: 225, unique: true })
  name: string;
}
