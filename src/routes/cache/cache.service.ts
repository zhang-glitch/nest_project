import { Injectable } from '@nestjs/common';

interface Product {
  id: number;
  name: string;
  price: number;
  category: string;
}

@Injectable()
export default class CacheService {
  private readonly products: Product[] = [
    { id: 1, name: 'Laptop', price: 1200, category: 'Electronics' },
    { id: 2, name: 'Smartphone', price: 800, category: 'Electronics' },
    { id: 3, name: 'Desk Chair', price: 150, category: 'Furniture' },
  ];

  // 模拟数据库查询延迟
  private async simulateDbDelay(ms = 300) {
    return new Promise(resolve => setTimeout(resolve, ms));
  }

  async findAll(): Promise<Product[]> {
    await this.simulateDbDelay();
    console.log('Fetching all products from database...');
    return this.products;
  }

  async findOne(id: number): Promise<Product | null> {
    await this.simulateDbDelay();
    console.log(`Fetching product ${id} from database...`);
    return this.products.find(p => p.id === id) || null;
  }

  async findByCategory(category: string): Promise<Product[]> {
    await this.simulateDbDelay();
    console.log(`Fetching products in category "${category}" from database...`);
    return this.products.filter(p => p.category === category);
  }

  async create(product: Omit<Product, 'id'>): Promise<Product> {
    await this.simulateDbDelay();
    const newProduct = {
      id: this.products.length + 1,
      ...product
    };
    this.products.push(newProduct);
    console.log(`Created new product: ${newProduct.name}`);
    return newProduct;
  }
}