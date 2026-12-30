import { Link, useNavigate } from 'react-router-dom';
import { useCart } from '../context/cartContextValue';

export function CartPage() {
  const { items, subtotal, updateQuantity, removeFromCart, clearCart } =
    useCart();
  const navigate = useNavigate();

  const shippingFee = subtotal === 0 || subtotal >= 100 ? 0 : 9.99;
  const total = Number((subtotal + shippingFee).toFixed(2));

  if (items.length === 0) {
    return (
      <div className="page-container">
        <div className="status-empty">
          <h2>Your cart is empty</h2>
          <p>Browse our catalog and add items to get started.</p>
          <Link to="/" className="btn-primary">
            Explore Products
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="page-container">
      <div className="page-header">
        <h1>Shopping Cart</h1>
        <button type="button" className="btn-ghost btn-sm" onClick={clearCart}>
          Clear Cart
        </button>
      </div>

      <div className="cart-layout">
        <section className="cart-items" aria-label="Cart items">
          {items.map(({ product, quantity }) => (
            <article key={product.id} className="cart-item-row">
              <img
                src={product.imageUrl}
                alt={product.name}
                className="cart-item-thumb"
              />
              <div className="cart-item-info">
                <Link to={`/products/${product.id}`} className="cart-item-name">
                  {product.name}
                </Link>
                <span className="cart-item-meta">
                  {product.category} &middot; ${product.price.toFixed(2)} each
                </span>
              </div>

              <div className="cart-item-qty">
                <button
                  type="button"
                  aria-label="Decrease quantity"
                  onClick={() => updateQuantity(product.id, quantity - 1)}
                >
                  &minus;
                </button>
                <span>{quantity}</span>
                <button
                  type="button"
                  aria-label="Increase quantity"
                  disabled={quantity >= product.stockQuantity}
                  onClick={() => updateQuantity(product.id, quantity + 1)}
                >
                  +
                </button>
              </div>

              <div className="cart-item-total">
                ${(product.price * quantity).toFixed(2)}
              </div>

              <button
                type="button"
                className="btn-ghost btn-sm"
                onClick={() => removeFromCart(product.id)}
                aria-label={`Remove ${product.name}`}
              >
                Remove
              </button>
            </article>
          ))}
        </section>

        <aside className="summary-card" aria-label="Order summary">
          <h2>Order Summary</h2>
          <div className="summary-row">
            <span>Subtotal</span>
            <span>${subtotal.toFixed(2)}</span>
          </div>
          <div className="summary-row">
            <span>Shipping</span>
            <span>{shippingFee === 0 ? 'Free' : `$${shippingFee.toFixed(2)}`}</span>
          </div>
          {subtotal < 100 && (
            <p className="shipping-note">
              Add ${(100 - subtotal).toFixed(2)} more for free shipping.
            </p>
          )}
          <div className="summary-row total">
            <span>Estimated Total</span>
            <span>${total.toFixed(2)}</span>
          </div>

          <button
            type="button"
            className="btn-primary btn-block"
            onClick={() => navigate('/checkout')}
          >
            Proceed to Checkout
          </button>
          <Link to="/" className="btn-ghost btn-block">
            Continue Shopping
          </Link>
        </aside>
      </div>
    </div>
  );
}
