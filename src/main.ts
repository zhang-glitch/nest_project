import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { HttpExceptionFilter } from './common/filters/http.exception.filter';
import { AllExceptionsFilter } from './common/filters/base.exception.filter';
import { WINSTON_MODULE_NEST_PROVIDER } from 'nest-winston';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  console.log(process.env.NODE_ENV)
  app.useLogger(app.get(WINSTON_MODULE_NEST_PROVIDER));
  // http错误拦截器后注册
  app.useGlobalFilters(
    new AllExceptionsFilter(),
    new HttpExceptionFilter(),
  )
  await app.listen(process.env.PORT ?? 3000);
}
bootstrap();
