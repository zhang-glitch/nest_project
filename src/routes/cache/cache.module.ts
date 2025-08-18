import { Module } from '@nestjs/common';
import CacheService from './cache.service';
import CacheContaner from './cache.controller';

@Module({
  controllers: [CacheContaner],
  providers: [CacheService],
})
export class CacheModule { }