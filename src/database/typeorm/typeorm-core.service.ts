import { Inject, Injectable } from "@nestjs/common";
import { REQUEST } from "@nestjs/core";
import type { Request } from "express";

@Injectable()
export class TypeormCoreService {
  constructor(@Inject(REQUEST) private request: Request) { }

  getDatabaseConfig() {
    const xTenantId = this.request.headers['x-tenant-id'];
    if (xTenantId === "mysql2") {
      return {
        port: 3307,
        xTenantId
      }

    } else if (xTenantId === "postgresql") {
      return {
        port: 5432,
        type: "postgres",
        xTenantId
      }

    } else {
      return {
        port: 3306,
        xTenantId
      }
    }
  }
}