import { WebSocketGateway, SubscribeMessage, MessageBody, WebSocketServer, ConnectedSocket } from '@nestjs/websockets';
import { Server, Socket } from 'socket.io';
import { GridRowService } from '../row/grid-row.service';

@WebSocketGateway({ cors: true })
export class WebsocketGateway {
    @WebSocketServer()
    server: Server;

    constructor(private rowService: GridRowService) {}

    @SubscribeMessage('updateCell')
    async handleUpdate(
        @MessageBody() data: { id: number; field: string; value: any },
        @ConnectedSocket() client: Socket,
    ) {
        try {
            await this.rowService.update(data.id, data.field, data.value);

            try {
                this.server.except(client.id).emit('cellUpdated', {
                    id: data.id,
                    field: data.field,
                    value: data.value,
                });
            } catch (e) {
                console.error('WS broadcast failed', e);
            }
            return { success: true };
        } catch (error) {
            client.emit('updateFailed', { error: error.message });
            return { success: false };
        }
    }
}
