import { Injectable, OnModuleInit } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { GridRow } from './grid-row.entity';
import { GridRowData } from './grid-row.types';
import { faker } from '@faker-js/faker';

export const TEXT_COLUMNS = [
    'col1','col2','col3','col4','col5',
    'col6','col7','col8','col9','col10'
] as const;

export const NUMBER_COLUMNS = [
    'col11','col12','col13','col14','col15'
] as const;

export const SELECT_COLUMNS = [
    'col16','col17','col18','col19','col20'
] as const;

@Injectable()
export class GridRowService implements OnModuleInit {
    constructor(
        @InjectRepository(GridRow)
        private readonly rowRepository: Repository<GridRow>,
    ) {}

    async onModuleInit() {
        const count = await this.rowRepository.count();
        if (count > 0) return;

        const rows: { data: GridRowData }[] = [];

        for (let i = 0; i < 50000; i++) {
            const data = this.generateRowData();
            rows.push({ data });
        }

        await this.rowRepository.insert(rows);
        console.log('Generated 50000 mock grid rows');
    }

    private generateRowData(): GridRowData {
        const data = {} as GridRowData;

        TEXT_COLUMNS.forEach(col => {
            data[col] = faker.lorem.word();
        });

        NUMBER_COLUMNS.forEach(col => {
            data[col] = faker.number.int({ min: 1, max: 100 });
        });

        SELECT_COLUMNS.forEach(col => {
            data[col] = faker.helpers.arrayElement([
                'Option1',
                'Option2',
                'Option3',
            ]);
        });

        return data;
    }

    async getAll(
        skip = 0,
        take = 100,
    ): Promise<{ rows: GridRow[]; total: number }> {
        const [rows, total] = await Promise.all([
            this.rowRepository.find({
                skip,
                take,
                order: { id: 'ASC' },
            }),
            this.rowRepository.count(),
        ]);

        return { rows, total };
    }

    async update<
        K extends keyof GridRowData
    >(
        id: number,
        field: K,
        value: GridRowData[K],
    ): Promise<GridRow> {
        const row = await this.rowRepository.findOne({ where: { id } });
        if (!row) throw new Error('GridRow not found');

        row.data[field] = value;

        return this.rowRepository.save(row);
    }
}
