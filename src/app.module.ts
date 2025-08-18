import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { ConfigModule } from './common/config/config.module';
import { LogsModule } from './common/logger/logger.module';
import { MailModule } from './common/mail/mail.module';
// import { CacheModule } from './common/cache/cache.module';
import { RedisModule } from "@nestjs-modules/ioredis"
import { CacheModule as MyCacheModule } from './routes/cache/cache.module';
import { APP_INTERCEPTOR } from '@nestjs/core';
import { CacheInterceptor, CacheModule } from '@nestjs/cache-manager';
import { TestController } from './routes/test/test.controller';

@Module({
  imports: [ConfigModule, LogsModule, MailModule,
    //  CacheModule,
    // RedisModule.forRootAsync({
    //   useFactory: () => ({
    //     type: 'single',
    //     url: 'redis://localhost:6379',
    //   }),
    // }),
    CacheModule.register({
      ttl: 60 * 10000, // 30秒默认过期
      max: 100,
      isGlobal: true,
    }),
    MyCacheModule
  ],
  controllers: [AppController, TestController],
  providers: [AppService],
})
export class AppModule { }
