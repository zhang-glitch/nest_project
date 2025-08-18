

import { Module } from '@nestjs/common';
import { CacheModule as CacheManagerModule } from '@nestjs/cache-manager';
import { createKeyv } from '@keyv/redis';
import { ConfigService } from '@nestjs/config';
import { REDIS_PORT, REDIS_HOST, CACHE_TTL } from '../consts';

@Module({
  imports: [
    CacheManagerModule.registerAsync({
      isGlobal: true,
      inject: [ConfigService],
      useFactory: async (configService: ConfigService) => {
        const redisHost = configService.get(REDIS_HOST);
        const redisPort = configService.get(REDIS_PORT);
        const ttl = configService.get(CACHE_TTL);
        return {
          stores: [createKeyv(`redis://${redisHost}:${redisPort}`)],
          ttl
        };
      },
    }),
  ],
})
export class CacheModule { }


