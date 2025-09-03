import {
  Controller,
  Get,
  Inject,
  NotFoundException,
  Post,
  Query,
  Version,
} from '@nestjs/common';
import { AppService } from './app.service';
import { ConfigService } from '@nestjs/config';
import { PORT, PRISMA_CLIENT_TOKEN } from './common/consts';
import { BusinessException } from './common/filters/business.exception';
import { MailerService } from '@nestjs-modules/mailer';
import { CACHE_MANAGER, CacheKey, CacheTTL } from '@nestjs/cache-manager';
import type { Cache } from 'cache-manager';
import { InjectRedis } from '@nestjs-modules/ioredis';
import Redis from 'ioredis';
import { InjectRepository } from '@nestjs/typeorm';
import { User } from './user/user.entity';
import { Repository } from 'typeorm';
import { PrismaService } from './database/prisma/prisma.service';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { PrismaClient } from '@prisma/client';

@Controller()
export class AppController {

  a = 1
  constructor(
    private readonly appService: AppService,
    private readonly configServe: ConfigService,
    private readonly mailerService: MailerService,
    @Inject(CACHE_MANAGER) private cacheManager: Cache,
    // @InjectRedis() private readonly redis: Redis,
    @InjectRepository(User) private readonly userRepository: Repository<User>,
    // private readonly prismaService: PrismaService,
    // @InjectModel(User.name) private userModel: Model<User>
    // @Inject(PRISMA_CLIENT_TOKEN) private prismaService: PrismaClient
  ) { }

  @Get()
  async getHello3() {
    return await this.userRepository.find(); // typeorm
    // return await (this.prismaService).user.findMany({}) // prisma
    // return await this.userModel.find().exec(); // mongodb
  }

  @Get()
  getHello1(): string {
    console.log("appService注入的内容", this.appService)
    return "111";
  }


  @Get()
  @CacheKey('custom_key')
  @CacheTTL(6000) // 接口缓存时间
  async getCacheKey() {
    console.log("缓存接口")
    return this.a++;
  }

  // @Get()
  // async getRedisCache(@Query("redisToken") token: string) {
  //   const redisToken = await this.redis.get("redisToken");
  //   console.log("redis有值吗", redisToken, token)
  //   if (redisToken) return redisToken;
  //   // 设置过期时间
  //   await this.redis.set("redisToken", token, "EX", 60);
  //   return token;
  // }

  @Get()
  async getCache(@Query("token") token: string) {
    const cacheToken = await this.cacheManager.get("token");
    console.log("有值吗", cacheToken, token)
    if (cacheToken) return cacheToken;
    await this.cacheManager.set("token", token);
    return token;
  }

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
