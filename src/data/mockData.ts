import type { Order } from '../types/order';
import type { Product } from '../types/product';

function makeSvgThumb(label: string, bg: string, fg: string): string {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="480" height="320" viewBox="0 0 480 320">
    <rect width="480" height="320" fill="${bg}"/>
    <circle cx="240" cy="130" r="56" fill="${fg}" fill-opacity="0.16"/>
    <rect x="205" y="95" width="70" height="70" rx="14" fill="${fg}" fill-opacity="0.28"/>
    <text x="240" y="230" font-family="system-ui, -apple-system, sans-serif" font-size="22" font-weight="600" fill="${fg}" text-anchor="middle">${label}</text>
  </svg>`;
  return `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`;
}

const now = '2026-12-30T10:00:00.000Z';

export const INITIAL_PRODUCTS: Product[] = [
  {
    id: 'prod-101',
    name: 'AeroPulse Wireless Headphones',
    description:
      'Active noise-canceling over-ear Bluetooth 5.3 headphones with 40-hour battery life and USB-C fast charging.',
    price: 129.99,
    category: 'Electronics',
    stockQuantity: 18,
    imageUrl: makeSvgThumb('Headphones', '#eef2ff', '#3730a3'),
    active: true,
    createdAt: now,
    updatedAt: now,
  },
  {
    id: 'prod-102',
    name: 'KeyCraft Mechanical Keyboard',
    description:
      'Compact 75% aluminum mechanical keyboard with hot-swappable tactile switches and dual wireless connectivity.',
    price: 94.5,
    category: 'Electronics',
    stockQuantity: 12,
    imageUrl: makeSvgThumb('Keyboard', '#f0f9ff', '#075985'),
    active: true,
    createdAt: now,
    updatedAt: now,
  },
  {
    id: 'prod-103',
    name: 'Summit 27" 4K IPS Monitor',
    description:
      'Ultra-sharp 4K UHD color-accurate display with USB-C 65W power delivery and ergonomic height-adjustable stand.',
    price: 349.0,
    category: 'Electronics',
    stockQuantity: 6,
    imageUrl: makeSvgThumb('4K Monitor', '#ecfeff', '#155e75'),
    active: true,
    createdAt: now,
    updatedAt: now,
  },
  {
    id: 'prod-104',
    name: 'Merino Crewneck Sweater',
    description:
      'Lightweight breathable merino wool crewneck knit designed for everyday layering across seasons.',
    price: 68.0,
    category: 'Fashion',
    stockQuantity: 25,
    imageUrl: makeSvgThumb('Knit Sweater', '#fdf2f8', '#9d174d'),
    active: true,
    createdAt: now,
    updatedAt: now,
  },
  {
    id: 'prod-105',
    name: 'UrbanStride Running Sneakers',
    description:
      'Responsive cushioned midsole with engineered mesh upper for daily road runs and all-day walking comfort.',
    price: 112.0,
    category: 'Fashion',
    stockQuantity: 14,
    imageUrl: makeSvgThumb('Sneakers', '#fff7ed', '#9a3412'),
    active: true,
    createdAt: now,
    updatedAt: now,
  },
  {
    id: 'prod-106',
    name: 'Canvas Commuter Backpack',
    description:
      'Water-resistant 22L everyday backpack with padded 16-inch laptop sleeve and hidden passport pocket.',
    price: 74.99,
    category: 'Accessories',
    stockQuantity: 20,
    imageUrl: makeSvgThumb('Backpack', '#f0fdf4', '#166534'),
    active: true,
    createdAt: now,
    updatedAt: now,
  },
  {
    id: 'prod-107',
    name: 'BrewMaster Pour-Over Kettle',
    description:
      'Precision temperature-controlled gooseneck electric kettle in matte stainless steel for pour-over coffee.',
    price: 79.0,
    category: 'Home & Kitchen',
    stockQuantity: 9,
    imageUrl: makeSvgThumb('Kettle', '#fefce8', '#854d0e'),
    active: true,
    createdAt: now,
    updatedAt: now,
  },
  {
    id: 'prod-108',
    name: 'Nordic Ceramic Mug Set (4-Pack)',
    description:
      'Hand-glazed stoneware 12 oz coffee mugs, dishwasher and microwave safe with heat-retaining walls.',
    price: 36.0,
    category: 'Home & Kitchen',
    stockQuantity: 32,
    imageUrl: makeSvgThumb('Mug Set', '#f5f3ff', '#5b21b6'),
    active: true,
    createdAt: now,
    updatedAt: now,
  },
  {
    id: 'prod-109',
    name: 'Designing Data-Intensive Systems',
    description:
      'Practical guide to distributed architecture, databases, caching, and scalable backend engineering patterns.',
    price: 45.0,
    category: 'Books',
    stockQuantity: 15,
    imageUrl: makeSvgThumb('Engineering Book', '#f8fafc', '#334155'),
    active: true,
    createdAt: now,
    updatedAt: now,
  },
  {
    id: 'prod-110',
    name: 'Minimalist Leather Desk Mat',
    description:
      'Full-grain stitched desk pad with non-slip suede backing for a clean, quiet workspace.',
    price: 42.0,
    category: 'Accessories',
    stockQuantity: 0,
    imageUrl: makeSvgThumb('Desk Mat', '#fef2f2', '#991b1b'),
    active: true,
    createdAt: now,
    updatedAt: now,
  },
];

export const INITIAL_ORDERS: Order[] = [
  {
    id: 'ORD-2026-1001',
    userId: 'user-demo-1',
    customerEmail: 'customer@shopsphere.dev',
    items: [
      {
        productId: 'prod-101',
        productName: 'AeroPulse Wireless Headphones',
        unitPrice: 129.99,
        quantity: 1,
        lineTotal: 129.99,
      },
      {
        productId: 'prod-108',
        productName: 'Nordic Ceramic Mug Set (4-Pack)',
        unitPrice: 36.0,
        quantity: 1,
        lineTotal: 36.0,
      },
    ],
    shippingAddress: {
      fullName: 'Divya Sri',
      phone: '+91 98765 43210',
      street: '42 Indiranagar 100 Feet Rd',
      city: 'Bengaluru',
      state: 'KA',
      postalCode: '560038',
    },
    subtotal: 165.99,
    shippingFee: 0,
    totalAmount: 165.99,
    status: 'CONFIRMED',
    createdAt: '2026-12-28T09:30:00.000Z',
    updatedAt: '2026-12-28T11:15:00.000Z',
  },
];
