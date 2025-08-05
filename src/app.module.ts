import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { ConfigModule } from './common/config/config.module';
import { LogsModule } from './common/logger/logger.module';
import { MailModule } from './common/mail/mail.module';

@Module({
  imports: [ConfigModule, LogsModule, MailModule],
  controllers: [AppController,],
  providers: [AppService],
})
export class AppModule { }
