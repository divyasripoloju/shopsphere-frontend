/**
 * Per-module backend mode configuration.
 * Keep 'mock' while developing the UI standalone, then flip each module
 * to 'api' one by one as you implement the Spring Boot controllers.
 */
export const SERVICE_MODE = {
  products: (import.meta.env.VITE_PRODUCTS_MODE as 'mock' | 'api') || 'mock',
  auth: (import.meta.env.VITE_AUTH_MODE as 'mock' | 'api') || 'mock',
  orders: (import.meta.env.VITE_ORDERS_MODE as 'mock' | 'api') || 'mock',
} as const;

export const STORAGE_KEYS = {
  token: 'shopsphere_token',
  user: 'shopsphere_user',
  cart: 'shopsphere_cart',
  products: 'shopsphere_mock_products',
  orders: 'shopsphere_mock_orders',
} as const;
