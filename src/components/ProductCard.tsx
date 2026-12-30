import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../context/cartContextValue';
import type { Product } from '../types/product';

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  const { addToCart } = useCart();
  const [justAdded, setJustAdded] = useState(false);

  const outOfStock = product.stockQuantity <= 0;
  const lowStock = product.stockQuantity > 0 && product.stockQuantity <= 5;

  const handleAdd = () => {
    if (outOfStock) return;
    addToCart(product, 1);
    setJustAdded(true);
    window.setTimeout(() => setJustAdded(false), 1200);
  };

  return (
    <article className="product-card">
      <Link to={`/products/${product.id}`} className="product-image-wrap">
        {product.imageUrl ? (
          <img
            src={product.imageUrl}
            alt={product.name}
            className="product-image"
            loading="lazy"
          />
        ) : (
          <div className="product-image placeholder">No image</div>
        )}
        {outOfStock && <span className="stock-badge out">Out of stock</span>}
        {lowStock && (
          <span className="stock-badge low">
            Only {product.stockQuantity} left
          </span>
        )}
      </Link>

      <div className="product-body">
        <span className="product-category">{product.category}</span>
        <Link to={`/products/${product.id}`} className="product-title-link">
          <h3>{product.name}</h3>
        </Link>
        <p className="product-description">
          {product.description || 'No description available.'}
        </p>

        <div className="product-footer">
          <div className="product-price-block">
            <span className="product-price">${product.price.toFixed(2)}</span>
            <span className="product-stock">
              {outOfStock ? 'Unavailable' : `${product.stockQuantity} in stock`}
            </span>
          </div>

          <button
            type="button"
            className={`btn-sm ${justAdded ? 'btn-success' : 'btn-primary'}`}
            disabled={outOfStock}
            onClick={handleAdd}
          >
            {outOfStock ? 'Sold Out' : justAdded ? 'Added' : 'Add to Cart'}
          </button>
        </div>
      </div>
    </article>
  );
}
