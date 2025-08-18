import { Controller, Get, Param, Post, Body, UseInterceptors, Inject } from '@nestjs/common';
import {
  CacheKey,
  CacheTTL,
  CacheInterceptor,
  CACHE_MANAGER,
  Cache
} from '@nestjs/cache-manager';
import CacheService from './cache.service';


interface Product {
  id: number;
  name: string;
  price: number;
  category: string;
}

@Controller('cache')
@UseInterceptors(CacheInterceptor) // 全局启用缓存拦截器
export default class CacheController {
  private a = 1
  constructor(private readonly cacheService: CacheService, @Inject(CACHE_MANAGER) private cacheManager: Cache) { }

  @Get()
  @CacheKey('empty') // 自定义缓存键
  @CacheTTL(60 * 1000)
  async findAll(): Promise<number> {
    console.log("缓存", this.a, new Date().toLocaleTimeString())
    return this.a++;
  }

  @Get(':id')
  // @CacheKey((request) => {
  //   // 添加日志验证函数是否执行
  //   console.log(`生成缓存键，ID: ${request.params.id}`);
  //   return `PRODUCT_${request.params.id}`;
  // }) // 动态缓存键
  @CacheTTL(30 * 1000) // 30秒缓存
  async findOne(@Param('id') id: string) {
    const cacheKey = `params_${id}`;
    let cached = await this.cacheManager.get(cacheKey);
    console.log("cached", cached)
    if (cached) {
      return cached;
    }
    console.log(`请求参数id ${id}`)
    return `请求参数id ${id}`
  }

  // 按类别获取产品（使用参数化缓存键）
  @Get('category/:category')
  @CacheKey((request: any) => `PRODUCTS_CATEGORY_${request.params.category}`)
  @CacheTTL(45 * 1000) // 45秒缓存
  async findByCategory(@Param('category') category: string): Promise<Product[]> {
    return this.cacheService.findByCategory(category);
  }

  // 创建新产品（创建后清除相关缓存）
  @Post()
  async create(@Body() productData: Omit<Product, 'id'>): Promise<Product> {
    const newProduct = await this.cacheService.create(productData);

    // 清除相关缓存（实际项目中应使用Redis发布订阅清除所有实例的缓存）
    await this.clearProductCaches();

    return newProduct;
  }

  private async clearProductCaches() {
    // 在实际应用中，这里应该调用缓存服务清除相关缓存
    // 例如：清除所有产品列表缓存、类别缓存等
    console.log('Clearing all product-related caches...');
  }
}