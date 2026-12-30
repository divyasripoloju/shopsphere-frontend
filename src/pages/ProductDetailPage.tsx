import { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { useCart } from '../context/cartContextValue';
import { getProductById } from '../services/productService';
import type { Product } from '../types/product';

export function ProductDetailPage() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { addToCart } = useCart();

  const [product, setProduct] = useState<Product | null>(null);
  const [quantity, setQuantity] = useState(1);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [addedNotice, setAddedNotice] = useState(false);

  useEffect(() => {
    if (!id) return;
    let cancelled = false;
    getProductById(id)
      .then((data) => {
        if (!cancelled) {
          setProduct(data);
          setError(null);
        }
      })
      .catch((err: unknown) => {
        if (!cancelled) {
          setError(err instanceof Error ? err.message : 'Product not found');
        }
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });
    return () => {
      cancelled = true;
    };
  }, [id]);

  if (loading) {
    return (
      <div className="page-container">
        <div className="status-empty">Loading product details...</div>
      </div>
    );
  }

  if (error || !product) {
    return (
      <div className="page-container">
        <div className="alert-box error">{error ?? 'Product not found'}</div>
        <Link to="/" className="btn-ghost" style={{ marginTop: 16 }}>
          &larr; Back to Catalog
        </Link>
      </div>
    );
  }

  const outOfStock = product.stockQuantity <= 0;

  const handleAdd = () => {
    addToCart(product, quantity);
    setAddedNotice(true);
    window.setTimeout(() => setAddedNotice(false), 1600);
  };

  const handleBuyNow = () => {
    addToCart(product, quantity);
    navigate('/cart');
  };

  return (
    <div className="page-container">
      <nav className="breadcrumb" aria-label="Breadcrumb">
        <Link to="/">Shop</Link>
        <span>/</span>
        <span>{product.category}</span>
        <span>/</span>
        <span>{product.name}</span>
      </nav>

      <div className="detail-layout">
        <div className="detail-image-panel">
          {product.imageUrl ? (
            <img src={product.imageUrl} alt={product.name} />
          ) : (
            <div className="product-image placeholder">No image</div>
          )}
        </div>

        <div className="detail-info-panel">
          <span className="product-category">{product.category}</span>
          <h1>{product.name}</h1>
          <p className="detail-price">${product.price.toFixed(2)}</p>

          <p className="detail-stock">
            {outOfStock ? (
              <span className="badge badge-danger">Out of Stock</span>
            ) : (
              <span className="badge badge-success">
                In Stock ({product.stockQuantity} available)
              </span>
            )}
          </p>

          <p className="detail-description">
            {product.description || 'No description provided.'}
          </p>

          {!outOfStock && (
            <div className="detail-actions">
              <label className="qty-control">
                <span>Qty</span>
                <input
                  type="number"
                  min={1}
                  max={product.stockQuantity}
                  value={quantity}
                  onChange={(e) => {
                    const val = Number(e.target.value);
                    if (!Number.isNaN(val)) {
                      setQuantity(
                        Math.max(1, Math.min(product.stockQuantity, val)),
                      );
                    }
                  }}
                />
              </label>

              <button
                type="button"
                className="btn-primary"
                onClick={handleAdd}
              >
                {addedNotice ? 'Added to Cart!' : 'Add to Cart'}
              </button>

              <button
                type="button"
                className="btn-secondary"
                onClick={handleBuyNow}
              >
                Buy Now
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
