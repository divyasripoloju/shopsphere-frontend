import api from './api';
import { SERVICE_MODE, STORAGE_KEYS } from './config';
import { INITIAL_PRODUCTS } from '../data/mockData';
import type {
  PageResponse,
  Product,
  ProductRequest,
} from '../types/product';

export interface GetProductsParams {
  category?: string;
  search?: string;
  sort?: 'newest' | 'price_asc' | 'price_desc';
  page?: number;
  size?: number;
  includeInactive?: boolean;
}

function readMockProducts(): Product[] {
  const raw = localStorage.getItem(STORAGE_KEYS.products);
  if (!raw) {
    localStorage.setItem(STORAGE_KEYS.products, JSON.stringify(INITIAL_PRODUCTS));
    return INITIAL_PRODUCTS;
  }
  try {
    return JSON.parse(raw) as Product[];
  } catch {
    localStorage.setItem(STORAGE_KEYS.products, JSON.stringify(INITIAL_PRODUCTS));
    return INITIAL_PRODUCTS;
  }
}

function writeMockProducts(products: Product[]): void {
  localStorage.setItem(STORAGE_KEYS.products, JSON.stringify(products));
}

export async function getProducts(
  params: GetProductsParams = {},
): Promise<PageResponse<Product>> {
  if (SERVICE_MODE.products === 'api') {
    const response = await api.get<PageResponse<Product>>('/products', {
      params: {
        category: params.category,
        search: params.search,
        page: params.page ?? 0,
        size: params.size ?? 12,
      },
    });
    return response.data;
  }

  let items = readMockProducts();
  if (!params.includeInactive) {
    items = items.filter((p) => p.active);
  }
  if (params.category && params.category !== 'All') {
    const cat = params.category.toLowerCase();
    items = items.filter((p) => p.category.toLowerCase() === cat);
  }
  if (params.search?.trim()) {
    const term = params.search.trim().toLowerCase();
    items = items.filter(
      (p) =>
        p.name.toLowerCase().includes(term) ||
        p.description.toLowerCase().includes(term) ||
        p.category.toLowerCase().includes(term),
    );
  }

  if (params.sort === 'price_asc') {
    items = [...items].sort((a, b) => a.price - b.price);
  } else if (params.sort === 'price_desc') {
    items = [...items].sort((a, b) => b.price - a.price);
  } else {
    items = [...items].sort((a, b) => b.createdAt.localeCompare(a.createdAt));
  }

  const page = params.page ?? 0;
  const size = params.size ?? 12;
  const totalElements = items.length;
  const totalPages = Math.max(1, Math.ceil(totalElements / size));
  const start = page * size;
  const content = items.slice(start, start + size);

  return {
    content,
    totalElements,
    totalPages,
    number: page,
    size,
  };
}

export async function getProductById(id: string): Promise<Product> {
  if (SERVICE_MODE.products === 'api') {
    const response = await api.get<Product>(`/products/${id}`);
    return response.data;
  }

  const product = readMockProducts().find((p) => p.id === id);
  if (!product) {
    throw new Error(`Product not found (${id})`);
  }
  return product;
}

export async function createProduct(request: ProductRequest): Promise<Product> {
  if (SERVICE_MODE.products === 'api') {
    const response = await api.post<Product>('/products', request);
    return response.data;
  }

  const products = readMockProducts();
  const timestamp = new Date().toISOString();
  const created: Product = {
    id: `prod-${Date.now()}`,
    ...request,
    createdAt: timestamp,
    updatedAt: timestamp,
  };
  writeMockProducts([created, ...products]);
  return created;
}

export async function updateProduct(
  id: string,
  request: ProductRequest,
): Promise<Product> {
  if (SERVICE_MODE.products === 'api') {
    const response = await api.put<Product>(`/products/${id}`, request);
    return response.data;
  }

  const products = readMockProducts();
  const index = products.findIndex((p) => p.id === id);
  if (index === -1) {
    throw new Error(`Product not found (${id})`);
  }
  const updated: Product = {
    ...products[index],
    ...request,
    updatedAt: new Date().toISOString(),
  };
  const next = [...products];
  next[index] = updated;
  writeMockProducts(next);
  return updated;
}

export async function deleteProduct(id: string): Promise<void> {
  if (SERVICE_MODE.products === 'api') {
    await api.delete(`/products/${id}`);
    return;
  }

  const products = readMockProducts().filter((p) => p.id !== id);
  writeMockProducts(products);
}

export async function getCategories(): Promise<string[]> {
  if (SERVICE_MODE.products === 'api') {
    const page = await getProducts({ page: 0, size: 100 });
    return Array.from(new Set(page.content.map((p) => p.category))).sort();
  }
  const products = readMockProducts().filter((p) => p.active);
  return Array.from(new Set(products.map((p) => p.category))).sort();
}
