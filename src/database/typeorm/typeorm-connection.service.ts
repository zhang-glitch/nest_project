import { TYPEORM_CONNECTIONS } from "@/common/consts";
import { Inject, Injectable, OnApplicationShutdown } from "@nestjs/common";
import { DataSource } from "typeorm";

@Injectable()
export class TypeormConnectionService implements OnApplicationShutdown {
  constructor(@Inject(TYPEORM_CONNECTIONS) private connections: Map<string, DataSource>) { }

  onApplicationShutdown(signal?: string) {
    console.log("------------------------------------down")
    Array.from(this.connections.values()).forEach(connection => {
      console.log("断开连接", this.connections.keys())
      connection.destroy()
    })
  }
}