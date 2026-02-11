import { Controller, Get, Post, Body, Query, ParseIntPipe } from '@nestjs/common';
import { GridRowService } from './grid-row.service';
import { UpdateGridRowDto } from './dto/update-grid-row.dto';

@Controller('grid-rows')
export class GridRowController {
    constructor(private readonly gridRowService: GridRowService) {}

    @Get()
    async getAll(
        @Query('page', ParseIntPipe) page = 1,
        @Query('limit', ParseIntPipe) limit = 100,
    ) {
        const skip = (page - 1) * limit;
        const { rows, total } = await this.gridRowService.getAll(skip, limit);

        return { rows, total, page, limit };
    }

    @Post('update')
    async update(@Body() body: UpdateGridRowDto) {
        return this.gridRowService.update(body.id, body.field, body.value);
    }
}
