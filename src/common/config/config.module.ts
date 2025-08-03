import { Module } from '@nestjs/common';
import { ConfigModule as Config } from "@nestjs/config"
// 校验数据类型
import Joi from "joi"
import { HOST, PORT, TYPE } from '../consts';


@Module({
	imports: [
		Config.forRoot({
			isGlobal: true,
			envFilePath: [`.env.${process.env.Node_ENV || "development"}`, ".env"], // 如果在多个文件中找到一个变量，则第一个文件优先。
			validationSchema: Joi.object({
				[PORT]: Joi.number().default(3000),
				[HOST]: Joi.string().ip().default("127.0.0.1"),
				[TYPE]: Joi.string().valid('development', 'production')
					.default('development'),
			})
		})
	]
})
export class ConfigModule { }
