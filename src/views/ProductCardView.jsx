// ═══════════════════════════════════════════════════════════════════════════
// VIEW: ProductCardView
// Renders a single product card. Fully presentational — no state.
// All actions delegated upward via props.
// ═══════════════════════════════════════════════════════════════════════════

export function ProductCardView({ product, index, gradient, onAddToCart, onShowToast }) {
  const handleQuickAdd = () => {
    onAddToCart(product);
    onShowToast(`${product.name} added to cart`);
  };

  return (
    <div
      className="product-card"
      style={{ animationDelay: `${(index % 8) * 0.07}s` }}
    >
      {/* Image area */}
      <div className="product-image-wrap">
        <div className="product-gradient" style={{ background: gradient }} />
        <div className="product-emoji-display">{product.emoji}</div>

        {/* Badges */}
        {product.isNew  && <span className="product-badge badge-new">New</span>}
        {product.isSale && <span className="product-badge badge-sale">Sale</span>}

        {/* Hover actions */}
        <div className="product-actions">
          <button className="quick-add" onClick={handleQuickAdd}>
            Quick Add
          </button>
          <button className="wishlist-btn" aria-label="Add to wishlist">
            ♡
          </button>
        </div>
      </div>

      {/* Product info */}
      <div className="product-name">{product.name}</div>
      <div className="product-price">
        {product.isSale ? (
          <>
            <span className="price-sale">{product.displayPrice}</span>
            <span className="price-original">{product.displayOriginalPrice}</span>
          </>
        ) : (
          <span>{product.displayPrice}</span>
        )}
      </div>
    </div>
  );
}
