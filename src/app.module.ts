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
import { TypeOrmModule, TypeOrmModuleOptions } from '@nestjs/typeorm';
import { ConfigService } from '@nestjs/config';
import { DATABASE } from './common/consts';
import { User } from './user/user.entity';
import { PrismaModule } from './database/prisma/prisma.module';
import { MongooseModule } from '@nestjs/mongoose';
import { UserSchema } from './user/user.schema';
import { TypeormCoreModule } from './database/typeorm/typeorm-core.module';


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
    // TypeOrmModule.forRootAsync({
    //   inject: [ConfigService],
    //   useFactory: (configService: ConfigService) => ({
    //     type: configService.get(DATABASE.TYPE),
    //     host: configService.get(DATABASE.HOST),
    //     port: +configService.get(DATABASE.PORT),
    //     username: configService.get(DATABASE.USER),
    //     password: configService.get(DATABASE.PASS),
    //     database: configService.get(DATABASE.NAME),
    //     autoLoadEntities: true, // 是否自动加载实体，指定该选项后，通过 forFeature() 方法注册的每个实体都将自动添加到配置对象的 entities 数组中。
    //     synchronize: true, // 是否自动将entity同步数据库
    //   } as TypeOrmModuleOptions),
    // }),
    TypeormCoreModule,
    TypeOrmModule.forFeature([User]),
    MyCacheModule,
    PrismaModule,
    MongooseModule.forRootAsync({
      inject: [ConfigService],
      useFactory: (configService: ConfigService) => ({
        uri: configService.get(DATABASE.MONGO_URL),
        useNewUrlParser: true,
        useUnifiedTopology: true,
      }),
    }),
    MongooseModule.forFeature([{ name: User.name, schema: UserSchema }])
  ],
  controllers: [AppController, TestController],
  // providers: [AppService],
  providers: [{
    provide: AppService,
    useValue: { // 注入的AppService实例将被替换成useValue中传递的内容
      a: 1
    }
  }],
})
export class AppModule { }
