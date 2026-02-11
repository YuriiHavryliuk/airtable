import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { GridRow } from './grid-row.entity';
import { GridRowService } from './grid-row.service';
import { GridRowController } from './grid-row.controller';
import { WebsocketGateway } from '../websocket/websocket.gateway';

@Module({
    imports: [TypeOrmModule.forFeature([GridRow])],
    providers: [GridRowService, WebsocketGateway],
    controllers: [GridRowController],
    exports: [GridRowService],
})
export class GridRowModule {}
