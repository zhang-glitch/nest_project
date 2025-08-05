import {
  Controller,
  Get,
  NotFoundException,
  Post,
  Version,
} from '@nestjs/common';
import { AppService } from './app.service';
import { ConfigService } from '@nestjs/config';
import { PORT } from './common/consts';
import { BusinessException } from './common/filters/business.exception';
import { MailerService } from '@nestjs-modules/mailer';

@Controller()
export class AppController {
  constructor(
    private readonly appService: AppService,
    private readonly configServe: ConfigService,
    private readonly mailerService: MailerService,
  ) { }

  @Get()
  @Version('1')
  getHello(): string {
    // throw new NotFoundException("暂无")
    // throw new Error("处理异常")
    // throw new BusinessException("处理异常")
    return '111';
  }
  @Get()
  @Version('2')
  getHello2(): string {
    // throw new NotFoundException("暂无")
    // throw new Error("处理异常")
    // throw new BusinessException("处理异常")
    return '2222';
  }

  @Get()
  getHello0(): string {
    return '000';
  }

  @Post('/mail')
  sendMail() {
    this.mailerService
      .sendMail({
        to: '669638556@qq.com',
        from: '669638556@qq.com',
        subject: 'Testing Nest Mailermodule with template ✔',
        template: 'code',
        context: {
          name: "zh-llm"
        },
      })
      .then(() => {
        console.log("发送成功!")
      })
      .catch((error) => {
        console.error("发送失败!", error)
      });
  }
}
