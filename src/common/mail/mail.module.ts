
import { Module } from '@nestjs/common';
import { MailerModule } from '@nestjs-modules/mailer';
import { HandlebarsAdapter } from '@nestjs-modules/mailer/dist/adapters/handlebars.adapter';
import { ConfigService } from '@nestjs/config';
import { MAIL_PASS, MAIL_SENDER, MAIL_SERVE } from '../consts';

@Module({
  imports: [
    MailerModule.forRootAsync({
      inject: [ConfigService],
      useFactory: (configService: ConfigService) => {
        const pass = configService.get(MAIL_PASS)
        const mailServe = configService.get(MAIL_SERVE)
        const mailSender = configService.get(MAIL_SENDER)
        return ({
          transport: `smtps://${mailSender}:${pass}@${mailServe}`,
          defaults: {
            from: `"zhang-glitch" <${mailSender}>`,
          },
          template: {
            dir: __dirname + '/templates',
            adapter: new HandlebarsAdapter(),
            options: {
              strict: true,
            },
          },
        })
      },
    }),
  ],
})
export class MailModule { }
