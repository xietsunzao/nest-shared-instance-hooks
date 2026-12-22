import 'reflect-metadata';
import {
  Injectable,
  Module,
  type OnModuleDestroy,
  type OnModuleInit,
} from '@nestjs/common';
import { NestFactory } from '@nestjs/core';

@Injectable()
class RedisService implements OnModuleInit, OnModuleDestroy {
  onModuleInit() {
    console.log('onModuleInit');
  }
  onModuleDestroy() {
    console.log('onModuleDestroy');
  }
}

@Module({ providers: [RedisService], exports: [RedisService] })
class RedisModule {}

@Module({
  imports: [RedisModule],
  providers: [
    {
      provide: 'CACHE',
      useFactory: (redis: RedisService) => redis,
      inject: [RedisService],
    },
  ],
})
class CacheModule {}

const app = await NestFactory.createApplicationContext(CacheModule, {
  logger: false,
});
await app.close();
