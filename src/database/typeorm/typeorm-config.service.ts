import { DATABASE, TYPEORM_CONNECTIONS } from "@/common/consts";
import { Inject, Injectable, } from "@nestjs/common";
import { ConfigService } from "@nestjs/config";
import { REQUEST } from "@nestjs/core";
import { TypeOrmModuleOptions, TypeOrmOptionsFactory } from "@nestjs/typeorm";

@Injectable()
export class TypeOrmConfigService implements TypeOrmOptionsFactory {
  constructor(
    @Inject(REQUEST) private request: Request,
    private configService: ConfigService,
  ) { }

  createTypeOrmOptions(): TypeOrmModuleOptions {
    const xTenantId = this.request.headers['x-tenant-id'];
    let extraConfig: Record<string, any> = {
      port: 3306,
      xTenantId
    }
    if (xTenantId === "mysql2") {
      extraConfig = {
        port: 3307,
        xTenantId
      }

    } else if (xTenantId === "postgresql") {
      extraConfig = {
        port: 5432,
        type: "postgres",
        xTenantId
      }

    }
    const baseConfig = {
      type: this.configService.get(DATABASE.TYPE),
      host: this.configService.get(DATABASE.HOST),
      port: +this.configService.get(DATABASE.PORT),
      username: this.configService.get(DATABASE.USER),
      password: this.configService.get(DATABASE.PASS),
      database: this.configService.get(DATABASE.NAME),
      autoLoadEntities: Boolean(this.configService.get(DATABASE.AUTOLOAD)), // 是否自动加载实体，指定该选项后，通过 forFeature() 方法注册的每个实体都将自动添加到配置对象的 entities 数组中。
      synchronize: Boolean(this.configService.get(DATABASE.SYNC)), // 是否自动将entity同步数据库
    }
    const result = Object.assign(baseConfig, extraConfig)
    console.log("数据库连接配置", result)
    return result;
  }
}