import api from './api';
import { SERVICE_MODE, STORAGE_KEYS } from './config';
import { INITIAL_ORDERS } from '../data/mockData';
import type { User } from '../types/auth';
import type { CartItem } from '../types/cart';
import type { CreateOrderRequest, Order, OrderStatus } from '../types/order';

function readMockOrders(): Order[] {
  const raw = localStorage.getItem(STORAGE_KEYS.orders);
  if (!raw) {
    localStorage.setItem(STORAGE_KEYS.orders, JSON.stringify(INITIAL_ORDERS));
    return INITIAL_ORDERS;
  }
  try {
    return JSON.parse(raw) as Order[];
  } catch {
    localStorage.setItem(STORAGE_KEYS.orders, JSON.stringify(INITIAL_ORDERS));
    return INITIAL_ORDERS;
  }
}

function writeMockOrders(orders: Order[]): void {
  localStorage.setItem(STORAGE_KEYS.orders, JSON.stringify(orders));
}

export async function placeOrder(
  request: CreateOrderRequest,
  cartItems: CartItem[],
  user: User,
): Promise<Order> {
  if (SERVICE_MODE.orders === 'api') {
    const response = await api.post<Order>('/orders', request);
    return response.data;
  }

  const items = cartItems.map((ci) => ({
    productId: ci.product.id,
    productName: ci.product.name,
    unitPrice: ci.product.price,
    quantity: ci.quantity,
    lineTotal: Number((ci.product.price * ci.quantity).toFixed(2)),
  }));

  const subtotal = Number(
    items.reduce((sum, item) => sum + item.lineTotal, 0).toFixed(2),
  );
  const shippingFee = subtotal >= 100 ? 0 : 9.99;
  const totalAmount = Number((subtotal + shippingFee).toFixed(2));
  const timestamp = new Date().toISOString();

  const order: Order = {
    id: `ORD-${new Date().getFullYear()}-${Math.floor(1000 + Math.random() * 9000)}`,
    userId: user.id,
    customerEmail: user.email,
    items,
    shippingAddress: request.shippingAddress,
    subtotal,
    shippingFee,
    totalAmount,
    status: 'PENDING',
    createdAt: timestamp,
    updatedAt: timestamp,
  };

  const existing = readMockOrders();
  writeMockOrders([order, ...existing]);
  return order;
}

export async function getMyOrders(user: User): Promise<Order[]> {
  if (SERVICE_MODE.orders === 'api') {
    const response = await api.get<Order[]>('/orders/my');
    return response.data;
  }

  return readMockOrders().filter(
    (o) => o.userId === user.id || o.customerEmail === user.email,
  );
}

export async function getAllOrders(): Promise<Order[]> {
  if (SERVICE_MODE.orders === 'api') {
    const response = await api.get<Order[]>('/orders');
    return response.data;
  }

  return readMockOrders();
}

export async function updateOrderStatus(
  orderId: string,
  status: OrderStatus,
): Promise<Order> {
  if (SERVICE_MODE.orders === 'api') {
    const response = await api.patch<Order>(`/orders/${orderId}/status`, {
      status,
    });
    return response.data;
  }

  const orders = readMockOrders();
  const index = orders.findIndex((o) => o.id === orderId);
  if (index === -1) {
    throw new Error(`Order not found (${orderId})`);
  }
  const updated: Order = {
    ...orders[index],
    status,
    updatedAt: new Date().toISOString(),
  };
  const next = [...orders];
  next[index] = updated;
  writeMockOrders(next);
  return updated;
}
