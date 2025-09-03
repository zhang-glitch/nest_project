import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { HttpExceptionFilter } from './common/filters/http.exception.filter';
import { AllExceptionsFilter } from './common/filters/base.exception.filter';
import { WINSTON_MODULE_NEST_PROVIDER } from 'nest-winston';
import { ConfigService } from '@nestjs/config';
import { GLOBAL_FILTER, PORT, PREFIX, VERSION } from './common/consts';
import { VERSION_NEUTRAL, VersioningType } from '@nestjs/common';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  const configService = app.get(ConfigService);
  const port = configService.get(PORT, 3000);
  const isGloabalFilter = configService.get(GLOBAL_FILTER) === 'true';
  const prefix = configService.get(PREFIX, "/api");
  const version = configService.get(VERSION);
  const isCors = configService.get('CORS', false) === 'true';
  app.setGlobalPrefix(prefix)
  // 如果不设置这个，路由,控制器中设置版本控制也没有用
  app.enableVersioning({
    // https://nest.nodejs.cn/techniques/versioning
    type: VersioningType.URI, // 版本将在请求的 URI 中传递
    // 支持多版本，主要用于控制未设置版本控制的路由或者控制器
    // 不需要携带版本标识进行请求
    defaultVersion: typeof version === "undefined" ? VERSION_NEUTRAL : version.includes(",") ? version.split(",") : [version],

  })
  app.useLogger(app.get(WINSTON_MODULE_NEST_PROVIDER));
  // 开启全局hooks
  app.enableShutdownHooks();
  // http错误拦截器后注册
  if (isGloabalFilter)
    app.useGlobalFilters(
      new AllExceptionsFilter(),
      new HttpExceptionFilter(),
    )
  if (isCors) app.enableCors();
  await app.listen(port);
}
bootstrap();
