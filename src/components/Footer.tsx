import { Link } from 'react-router-dom';
import { SERVICE_MODE } from '../services/config';

export function Footer() {
  return (
    <footer className="footer">
      <div className="footer-inner">
        <div>
          <strong>ShopSphere</strong> &mdash; Full-Stack E-Commerce Storefront
          <p className="footer-meta">
            Mode: Products ({SERVICE_MODE.products}) &middot; Auth (
            {SERVICE_MODE.auth}) &middot; Orders ({SERVICE_MODE.orders})
          </p>
        </div>
        <div className="footer-links">
          <Link to="/">Catalog</Link>
          <Link to="/cart">Cart</Link>
          <Link to="/orders">My Orders</Link>
          <Link to="/admin">Admin</Link>
        </div>
      </div>
    </footer>
  );
}
