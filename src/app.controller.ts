import { Controller, Get, NotFoundException, Version } from '@nestjs/common';
import { AppService } from './app.service';
import { ConfigService } from '@nestjs/config';
import { PORT } from './common/consts';
import { BusinessException } from './common/filters/business.exception';

@Controller()
export class AppController {
  constructor(private readonly appService: AppService, private readonly configServe: ConfigService) { }

  @Get()
  @Version('1')
  getHello(): string {
    console.log(this.configServe.get(PORT))
    // throw new NotFoundException("暂无")
    // throw new Error("处理异常")
    // throw new BusinessException("处理异常")
    return this.appService.getHello();
  }
  @Get()
  getHello2(): string {
    console.log(this.configServe.get(PORT))
    // throw new NotFoundException("暂无")
    // throw new Error("处理异常")
    // throw new BusinessException("处理异常")
    return "2222";
  }
}
