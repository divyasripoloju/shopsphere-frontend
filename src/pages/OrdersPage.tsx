import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useAuth } from '../context/authContextValue';
import { getMyOrders } from '../services/orderService';
import type { Order } from '../types/order';

export function OrdersPage() {
  const { user } = useAuth();
  const location = useLocation();
  const placedOrderId = (location.state as { placedOrderId?: string } | null)
    ?.placedOrderId;

  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!user) return;
    let cancelled = false;
    getMyOrders(user)
      .then((data) => {
        if (!cancelled) {
          setOrders(data);
          setError(null);
        }
      })
      .catch((err: unknown) => {
        if (!cancelled) {
          setError(err instanceof Error ? err.message : 'Failed to load orders');
        }
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, [user]);

  return (
    <div className="page-container">
      <div className="page-header">
        <h1>My Orders</h1>
        <Link to="/" className="btn-ghost btn-sm">
          Continue Shopping
        </Link>
      </div>

      {placedOrderId && (
        <div className="alert-box success" role="status">
          Order <strong>{placedOrderId}</strong> placed successfully!
        </div>
      )}

      {error && (
        <div className="alert-box error" role="alert">
          {error}
        </div>
      )}

      {loading && <div className="status-empty">Loading your orders...</div>}

      {!loading && !error && orders.length === 0 && (
        <div className="status-empty">
          <h3>No orders yet</h3>
          <p>When you place an order, it will appear here.</p>
          <Link to="/" className="btn-primary">
            Start Shopping
          </Link>
        </div>
      )}

      {!loading && !error && orders.length > 0 && (
        <div className="orders-list">
          {orders.map((order) => (
            <article key={order.id} className="panel-card order-card">
              <div className="order-card-header">
                <div>
                  <h3>Order {order.id}</h3>
                  <span className="order-date">
                    Placed on {new Date(order.createdAt).toLocaleString()}
                  </span>
                </div>
                <div className="order-header-right">
                  <span
                    className={`status-pill status-${order.status.toLowerCase()}`}
                  >
                    {order.status}
                  </span>
                  <strong className="order-total">
                    ${order.totalAmount.toFixed(2)}
                  </strong>
                </div>
              </div>

              <ul className="order-items-list">
                {order.items.map((item) => (
                  <li key={`${order.id}-${item.productId}`}>
                    <span>
                      {item.productName} &times; {item.quantity}
                    </span>
                    <span>${item.lineTotal.toFixed(2)}</span>
                  </li>
                ))}
              </ul>

              <div className="order-shipping">
                Ship to: {order.shippingAddress.fullName},{' '}
                {order.shippingAddress.street}, {order.shippingAddress.city},{' '}
                {order.shippingAddress.state} {order.shippingAddress.postalCode}
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
