import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { ConfigModule } from './common/config/config.module';
import { LogsModule } from './common/logger/logger.module';
import { MailModule } from './common/mail/mail.module';
import { CacheModule } from './common/cache/cache.module';
import { RedisModule } from "@nestjs-modules/ioredis"

@Module({
  imports: [ConfigModule, LogsModule, MailModule, CacheModule,
    RedisModule.forRootAsync({
      useFactory: () => ({
        type: 'single',
        url: 'redis://localhost:6379',
      }),
    }),
  ],
  controllers: [AppController,],
  providers: [AppService],
})
export class AppModule { }
