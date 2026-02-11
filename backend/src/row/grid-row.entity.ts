import { Entity, PrimaryGeneratedColumn, Column } from 'typeorm';
import { GridRowData } from './grid-row.types';

@Entity('grid_rows')
export class GridRow {
    @PrimaryGeneratedColumn()
    id: number;

    @Column({ type: 'jsonb' })
    data: GridRowData;
}
