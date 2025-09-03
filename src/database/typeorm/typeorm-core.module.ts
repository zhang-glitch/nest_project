import { DATABASE, TYPE, TYPEORM_CONNECTIONS } from '@/common/consts';
import { Module } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';
import { TypeormCoreService } from './typeorm-core.service';
import { DataSource, DataSourceOptions } from 'typeorm';
import { TypeOrmConfigService } from './typeorm-config.service';
import { TypeormConnectionService } from './typeorm-connection.service';


const connectionMap = new Map<string, DataSource>()

@Module({
  imports: [
    TypeOrmModule.forRootAsync({
      inject: [ConfigService, TypeormCoreService],
      useFactory: (configService: ConfigService, typeormCoreService: TypeormCoreService) => {
        const baseConfig = {
          type: configService.get(DATABASE.TYPE),
          host: configService.get(DATABASE.HOST),
          port: +configService.get(DATABASE.PORT),
          username: configService.get(DATABASE.USER),
          password: configService.get(DATABASE.PASS),
          database: configService.get(DATABASE.NAME),
          autoLoadEntities: Boolean(configService.get(DATABASE.AUTOLOAD)), // 是否自动加载实体，指定该选项后，通过 forFeature() 方法注册的每个实体都将自动添加到配置对象的 entities 数组中。
          synchronize: Boolean(configService.get(DATABASE.SYNC)), // 是否自动将entity同步数据库
        }
        const extraConfig = typeormCoreService.getDatabaseConfig()
        const result = Object.assign(baseConfig, extraConfig)
        console.log("typeorm配置", result)
        return result
      },
      // 提供服务供typeorm注入
      extraProviders: [
        TypeormCoreService
      ],
      // TODO: 方式二： 异步提供数据库配置对象， 需要继承 TypeOrmOptionsFactory
      // useClass: TypeOrmConfigService,
      async dataSourceFactory(options: DataSourceOptions & { xTenantId: string }) {
        if (connectionMap.has(options.xTenantId)) return connectionMap.get(options.xTenantId)!
        const datasource = await new DataSource(options).initialize()
        connectionMap.set(options.xTenantId || "default", datasource)
        return datasource
      },
    }),

  ],
  providers: [
    TypeormConnectionService, //程序关闭，关闭数据库连接
    {
      provide: TYPEORM_CONNECTIONS, // 提供连接池
      useValue: connectionMap
    }
  ]
})
export class TypeormCoreModule { }
