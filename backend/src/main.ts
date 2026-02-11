import { NestFactory } from '@nestjs/core';
import { IoAdapter } from '@nestjs/platform-socket.io';
import { createAdapter } from '@socket.io/redis-adapter';
import { createClient } from 'redis';
import { Server, ServerOptions } from 'socket.io';

import { AppModule } from './app.module';

class RedisIoAdapter extends IoAdapter {
    private pubClient;
    private subClient;

    async connectToRedis(): Promise<void> {
        this.pubClient = createClient({
            url: `redis://${process.env.REDIS_HOST}:${process.env.REDIS_PORT}`,
        });

        this.subClient = this.pubClient.duplicate();

        await this.pubClient.connect();
        await this.subClient.connect();

        console.log('Redis WS adapter connected');
    }

    createIOServer(port: number, options?: ServerOptions): Server {
        const server = super.createIOServer(port, options) as Server;

        server.adapter(createAdapter(this.pubClient, this.subClient));

        return server;
    }
}

async function bootstrap() {
    const app = await NestFactory.create(AppModule);

    const redisAdapter = new RedisIoAdapter(app);
    await redisAdapter.connectToRedis();

    app.useWebSocketAdapter(redisAdapter);

    app.enableCors({ origin: '*' });
    await app.listen(4000);
}

bootstrap();
