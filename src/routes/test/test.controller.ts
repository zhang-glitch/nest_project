// app.controller.ts
import {
  Controller,
  Get,
  Inject,
  Query,
  Param,
  UseInterceptors,
} from '@nestjs/common';
import { Cache, CACHE_MANAGER, CacheInterceptor, CacheKey, CacheTTL } from '@nestjs/cache-manager';
import type { Cache as CacheType } from 'cache-manager';

@Controller("test")
@UseInterceptors(CacheInterceptor)
export class TestController {
  private counter = 1;

  constructor(
    @Inject(CACHE_MANAGER) private cacheManager: CacheType,
  ) { }

  // 示例1: 基础缓存使用
  @Get()
  @UseInterceptors(CacheInterceptor)
  @CacheKey('basic_example')
  @CacheTTL(30) // 30秒过期
  getBasicCache() {
    console.log('执行了 getBasicCache 方法'); // 缓存命中时不打印
    return {
      message: '这是一个基础缓存示例',
      timestamp: new Date().toISOString(),
      counter: this.counter++
    };
  }

  // 示例2: 带参数的缓存
  @Get('user/:id')
  @CacheKey('user_profile')
  @CacheTTL(60) // 1分钟过期
  getUserProfile(@Param('id') id: string) {
    console.log(`获取用户 ${id} 的资料`); // 不同 id 会产生不同的缓存
    return {
      id,
      name: `用户${id}`,
      email: `user${id}@example.com`,
      lastLogin: new Date().toISOString()
    };
  }

  // 示例3: 带查询参数的缓存
  @Get('search')
  @CacheKey('search_results')
  @CacheTTL(45) // 45秒过期
  searchProducts(@Query('q') query: string, @Query('page') page: string = '1') {
    console.log(`搜索产品: ${query}, 页面: ${page}`); // 不同参数组合产生不同缓存
    return {
      query,
      page: parseInt(page),
      results: [
        { id: 1, name: `产品${query}1`, price: 100 },
        { id: 2, name: `产品${query}2`, price: 200 }
      ],
      total: 2
    };
  }

  // 示例4: 只使用 @CacheKey（使用全局默认 TTL）
  @Get('default-ttl')
  @CacheKey('default_example')
  // 不设置 @CacheTTL，使用全局配置的 TTL
  getDefaultTTL() {
    console.log('使用默认 TTL 的缓存示例');
    return {
      message: '使用全局默认 TTL',
      timestamp: new Date().toISOString(),
      value: Math.random()
    };
  }

  // 示例5: 不使用装饰器的手动缓存对比
  @Get('manual-cache')
  async getManualCache(@Query('key') key: string = 'default') {
    const cacheKey = `manual_cache_${key}`;

    // 手动检查缓存
    const cached = await this.cacheManager.get(cacheKey);
    if (cached) {
      console.log('手动缓存命中');
      return {
        data: cached,
        from: 'cache',
        key
      };
    }

    console.log('手动缓存未命中，执行业务逻辑');
    // 模拟业务逻辑
    const result = {
      data: `手动缓存数据 - ${key}`,
      generatedAt: new Date().toISOString(),
      random: Math.random()
    };

    // 手动设置缓存
    await this.cacheManager.set(cacheKey, result, 30000); // 30秒

    return {
      data: result,
      from: 'database',
      key
    };
  }

  // 示例6: 清除缓存的端点
  @Get('clear-cache')
  async clearCache(@Query('key') key: string) {
    if (key) {
      await this.cacheManager.del(key);
      return { message: `缓存键 ${key} 已清除` };
    }

    await this.cacheManager.clear();
    return { message: '所有缓存已清除' };
  }
}