import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/authContextValue';
import { useCart } from '../context/cartContextValue';
import { placeOrder } from '../services/orderService';
import type { ShippingAddress } from '../types/order';

export function CheckoutPage() {
  const { user } = useAuth();
  const { items, subtotal, clearCart } = useCart();
  const navigate = useNavigate();

  const [address, setAddress] = useState<ShippingAddress>({
    fullName: user?.fullName ?? '',
    phone: '',
    street: '',
    city: '',
    state: '',
    postalCode: '',
  });
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const shippingFee = subtotal >= 100 ? 0 : 9.99;
  const total = Number((subtotal + shippingFee).toFixed(2));

  if (items.length === 0) {
    return (
      <div className="page-container">
        <div className="status-empty">
          <h2>Nothing to check out</h2>
          <p>Your cart is currently empty.</p>
          <Link to="/" className="btn-primary">
            Return to Shop
          </Link>
        </div>
      </div>
    );
  }

  const handleChange = (field: keyof ShippingAddress, value: string) => {
    setAddress((prev) => ({ ...prev, [field]: value }));
  };

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!user) return;
    setSubmitting(true);
    setError(null);

    try {
      const order = await placeOrder(
        {
          items: items.map((ci) => ({
            productId: ci.product.id,
            quantity: ci.quantity,
          })),
          shippingAddress: address,
        },
        items,
        user,
      );
      clearCart();
      navigate('/orders', { state: { placedOrderId: order.id } });
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to place order');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="page-container">
      <div className="page-header">
        <h1>Checkout</h1>
      </div>

      {error && (
        <div className="alert-box error" role="alert">
          {error}
        </div>
      )}

      <div className="cart-layout">
        <form className="panel-card form-grid" onSubmit={handleSubmit}>
          <h2>Shipping Address</h2>

          <label className="field">
            <span>Full Name</span>
            <input
              type="text"
              required
              value={address.fullName}
              onChange={(e) => handleChange('fullName', e.target.value)}
            />
          </label>

          <label className="field">
            <span>Phone Number</span>
            <input
              type="tel"
              required
              placeholder="+91 98765 43210"
              value={address.phone}
              onChange={(e) => handleChange('phone', e.target.value)}
            />
          </label>

          <label className="field field-full">
            <span>Street Address</span>
            <input
              type="text"
              required
              placeholder="House / Flat, Street Name"
              value={address.street}
              onChange={(e) => handleChange('street', e.target.value)}
            />
          </label>

          <label className="field">
            <span>City</span>
            <input
              type="text"
              required
              value={address.city}
              onChange={(e) => handleChange('city', e.target.value)}
            />
          </label>

          <label className="field">
            <span>State</span>
            <input
              type="text"
              required
              value={address.state}
              onChange={(e) => handleChange('state', e.target.value)}
            />
          </label>

          <label className="field">
            <span>Postal Code</span>
            <input
              type="text"
              required
              value={address.postalCode}
              onChange={(e) => handleChange('postalCode', e.target.value)}
            />
          </label>

          <div className="field-full">
            <button
              type="submit"
              className="btn-primary btn-block"
              disabled={submitting}
            >
              {submitting ? 'Placing Order...' : `Place Order ($${total.toFixed(2)})`}
            </button>
          </div>
        </form>

        <aside className="summary-card">
          <h2>Order Review</h2>
          <ul className="review-list">
            {items.map(({ product, quantity }) => (
              <li key={product.id}>
                <span>
                  {product.name} &times; {quantity}
                </span>
                <span>${(product.price * quantity).toFixed(2)}</span>
              </li>
            ))}
          </ul>
          <div className="summary-row">
            <span>Subtotal</span>
            <span>${subtotal.toFixed(2)}</span>
          </div>
          <div className="summary-row">
            <span>Shipping</span>
            <span>{shippingFee === 0 ? 'Free' : `$${shippingFee.toFixed(2)}`}</span>
          </div>
          <div className="summary-row total">
            <span>Total</span>
            <span>${total.toFixed(2)}</span>
          </div>
        </aside>
      </div>
    </div>
  );
}
