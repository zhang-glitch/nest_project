import { DataSource, DataSourceOptions } from 'typeorm';
import * as dotenv from 'dotenv';
import * as fs from 'fs';
import type { TypeOrmModuleOptions } from '@nestjs/typeorm';
import { DATABASE } from './src/common/consts';
export function getEnv(env: string) {
  if (fs.existsSync(env)) {
    return dotenv.parse(fs.readFileSync(env));
  }
}

export function buildConnectionOptions() {
  const defaultConfig = getEnv('.env');
  const envConfig = getEnv(`.env.${process.env.NODE_ENV || 'development'}`);

  const config = { ...defaultConfig, ...envConfig };
  return {
    type: config[DATABASE.TYPE],
    host: config[DATABASE.HOST],
    port: config[DATABASE.PORT],
    username: config[DATABASE.USER],
    password: config[DATABASE.PASS],
    database: config[DATABASE.NAME],
    entities: [__dirname + '/**/*.entity{.ts,.js}'],
    synchronize: Boolean(config[DATABASE.SYNC]),
    autoLoadEntities: Boolean(config[DATABASE.AUTOLOAD]),
  } as TypeOrmModuleOptions;
}

export default new DataSource({
  ...buildConnectionOptions(),
} as DataSourceOptions);
