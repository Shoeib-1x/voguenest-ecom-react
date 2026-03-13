// ═══════════════════════════════════════════════════════════════════════════
// VIEW: ProductsPageView
// Renders the full /products shop page.
// Instantiates ProductController internally (it is the natural owner).
// Cart actions still flow in via props from App (cart is a global concern).
// ═══════════════════════════════════════════════════════════════════════════

import { ProductCardView }       from './ProductCardView.jsx';
import { FooterView }            from './FooterView.jsx';
import { useProductController }  from '../controllers/ProductController.js';
import { GRADIENTS, SORT_OPTIONS } from '../data/productData.js';

export function ProductsPageView({ onAddToCart, onShowToast }) {
  // ProductController is local to this page
  const {
    activeCategory,
    sortKey,
    categories,
    filteredProducts,
    totalCount,
    selectCategory,
    selectSort,
  } = useProductController();

  return (
    <>
      <div className="products-page">
        {/* Page header */}
        <div className="products-header">
          <div>
            <h1 className="products-title">Shop All</h1>
            <p className="products-count">{totalCount} products</p>
          </div>
        </div>

        {/* Filter + sort bar */}
        <div className="filters-bar">
          {categories.map(cat => (
            <button
              key={cat}
              className={`filter-btn ${activeCategory === cat ? 'active' : ''}`}
              onClick={() => selectCategory(cat)}
            >
              {cat}
            </button>
          ))}

          <div className="filter-divider" />

          <select
            className="sort-select"
            value={sortKey}
            onChange={e => selectSort(e.target.value)}
          >
            {SORT_OPTIONS.map(opt => (
              <option key={opt.value} value={opt.value}>
                {opt.label}
              </option>
            ))}
          </select>
        </div>

        {/* Products grid */}
        <div className="products-grid">
          {filteredProducts.map((product, i) => (
            <ProductCardView
              key={product.id}
              product={product}
              index={i}
              gradient={GRADIENTS[i % GRADIENTS.length]}
              onAddToCart={onAddToCart}
              onShowToast={onShowToast}
            />
          ))}
        </div>
      </div>

      <FooterView />
    </>
  );
}
