import { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { ProductCard } from '../components/ProductCard';
import { getCategories, getProducts } from '../services/productService';
import type { Product } from '../types/product';

type SortOption = 'newest' | 'price_asc' | 'price_desc';

export function HomePage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const urlSearch = searchParams.get('search') ?? '';

  const [category, setCategory] = useState('All');
  const [categories, setCategories] = useState<string[]>([]);
  const [sort, setSort] = useState<SortOption>('newest');
  const [page, setPage] = useState(0);
  const [products, setProducts] = useState<Product[]>([]);
  const [totalElements, setTotalElements] = useState(0);
  const [totalPages, setTotalPages] = useState(1);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;
    getCategories()
      .then((cats) => {
        if (!cancelled) setCategories(['All', ...cats]);
      })
      .catch(() => {
        if (!cancelled) setCategories(['All']);
      });
    return () => {
      cancelled = true;
    };
  }, []);

  useEffect(() => {
    let cancelled = false;
    getProducts({
      category: category === 'All' ? undefined : category,
      search: urlSearch || undefined,
      sort,
      page,
      size: 8,
    })
      .then((res) => {
        if (cancelled) return;
        setProducts(res.content);
        setTotalElements(res.totalElements);
        setTotalPages(Math.max(1, res.totalPages));
        setError(null);
      })
      .catch((err: unknown) => {
        if (cancelled) return;
        setError(err instanceof Error ? err.message : 'Failed to load products');
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, [category, urlSearch, sort, page]);

  const handleCategoryChange = (nextCategory: string) => {
    setLoading(true);
    setCategory(nextCategory);
    setPage(0);
  };

  const handleSortChange = (nextSort: SortOption) => {
    setLoading(true);
    setSort(nextSort);
    setPage(0);
  };

  const clearSearch = () => {
    setLoading(true);
    setSearchParams({});
    setPage(0);
  };

  return (
    <div className="page-container">
      <section className="hero-banner">
        <div className="hero-content">
          <span className="hero-eyebrow">New Season Arrivals</span>
          <h1>Everything you need, delivered fast.</h1>
          <p>
            Explore electronics, everyday essentials, and workspace gear. Free
            shipping on orders over $100.
          </p>
        </div>
        <div className="hero-stats">
          <div className="stat-card">
            <strong>{totalElements}</strong>
            <span>Active Products</span>
          </div>
          <div className="stat-card">
            <strong>Free</strong>
            <span>Shipping $100+</span>
          </div>
        </div>
      </section>

      <section className="catalog-controls" aria-label="Filters">
        <div className="category-pills" role="tablist" aria-label="Categories">
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              role="tab"
              aria-selected={category === cat}
              className={`pill ${category === cat ? 'active' : ''}`}
              onClick={() => handleCategoryChange(cat)}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="controls-right">
          {urlSearch && (
            <button
              type="button"
              className="btn-ghost btn-sm"
              onClick={clearSearch}
            >
              Clear search: &ldquo;{urlSearch}&rdquo; &times;
            </button>
          )}
          <label className="sort-label">
            <span>Sort:</span>
            <select
              value={sort}
              onChange={(e) => handleSortChange(e.target.value as SortOption)}
            >
              <option value="newest">Newest</option>
              <option value="price_asc">Price: Low to High</option>
              <option value="price_desc">Price: High to Low</option>
            </select>
          </label>
        </div>
      </section>

      {error && (
        <div className="alert-box error" role="alert">
          <strong>Error loading catalog:</strong> {error}
        </div>
      )}

      {!error && loading && (
        <div className="status-empty">Loading products...</div>
      )}

      {!error && !loading && products.length === 0 && (
        <div className="status-empty">
          <h3>No matching products found</h3>
          <p>Try clearing your search filter or picking another category.</p>
          {(urlSearch || category !== 'All') && (
            <button
              type="button"
              className="btn-primary"
              onClick={() => {
                setCategory('All');
                clearSearch();
              }}
            >
              Reset Filters
            </button>
          )}
        </div>
      )}

      {!error && !loading && products.length > 0 && (
        <>
          <div className="product-grid">
            {products.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>

          {totalPages > 1 && (
            <div className="pagination">
              <button
                type="button"
                className="btn-ghost"
                disabled={page === 0}
                onClick={() => {
                  setLoading(true);
                  setPage((p) => Math.max(0, p - 1));
                }}
              >
                &larr; Previous
              </button>
              <span className="pagination-info">
                Page {page + 1} of {totalPages}
              </span>
              <button
                type="button"
                className="btn-ghost"
                disabled={page + 1 >= totalPages}
                onClick={() => {
                  setLoading(true);
                  setPage((p) => p + 1);
                }}
              >
                Next &rarr;
              </button>
            </div>
          )}
        </>
      )}
    </div>
  );
}
