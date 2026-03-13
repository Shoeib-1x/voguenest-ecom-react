// ═══════════════════════════════════════════════════════════════════════════
// VIEW: CartDrawerView
// Renders the slide-in cart drawer and its backdrop.
// Pure view — all actions flow in as props from CartController via App.
// ═══════════════════════════════════════════════════════════════════════════

export function CartDrawerView({
  isOpen,
  onClose,
  cartItems,
  subtotal,
  isEmpty,
  onUpdateQty,
  onRemoveItem,
}) {
  const totalQty = cartItems.reduce((sum, item) => sum + item.qty, 0);

  return (
    <>
      {/* Backdrop */}
      <div
        className={`cart-overlay ${isOpen ? 'open' : ''}`}
        onClick={onClose}
      />

      {/* Drawer panel */}
      <div className={`cart-drawer ${isOpen ? 'open' : ''}`}>
        <CartHeader totalQty={totalQty} onClose={onClose} />

        <div className="cart-items">
          {isEmpty ? (
            <EmptyCartView />
          ) : (
            cartItems.map(item => (
              <CartItemRow
                key={item.id}
                item={item}
                onUpdateQty={onUpdateQty}
                onRemoveItem={onRemoveItem}
              />
            ))
          )}
        </div>

        <CartFooter subtotal={subtotal} isEmpty={isEmpty} onClose={onClose} />
      </div>
    </>
  );
}

// ── CartHeader ────────────────────────────────────────────────────────────────
function CartHeader({ totalQty, onClose }) {
  return (
    <div className="cart-head">
      <span className="cart-title">Your Cart ({totalQty})</span>
      <button className="cart-close" onClick={onClose} aria-label="Close cart">
        ✕
      </button>
    </div>
  );
}

// ── EmptyCartView ─────────────────────────────────────────────────────────────
function EmptyCartView() {
  return (
    <div className="cart-empty">
      <div className="cart-empty-icon">🛒</div>
      <div className="cart-empty-text">Your cart is empty</div>
    </div>
  );
}

// ── CartItemRow ───────────────────────────────────────────────────────────────
function CartItemRow({ item, onUpdateQty, onRemoveItem }) {
  return (
    <div className="cart-item">
      <div className="cart-item-img">{item.emoji}</div>
      <div className="cart-item-info">
        <div className="cart-item-name">{item.name}</div>
        <div className="cart-item-meta">
          {item.category} · ${item.price}
        </div>
        <div className="cart-item-footer">
          <div className="qty-control">
            <button
              className="qty-btn"
              onClick={() => onUpdateQty(item.id, item.qty - 1)}
              aria-label="Decrease quantity"
            >
              −
            </button>
            <span className="qty-val">{item.qty}</span>
            <button
              className="qty-btn"
              onClick={() => onUpdateQty(item.id, item.qty + 1)}
              aria-label="Increase quantity"
            >
              +
            </button>
          </div>
          <button
            className="item-remove"
            onClick={() => onRemoveItem(item.id)}
          >
            Remove
          </button>
        </div>
      </div>
    </div>
  );
}

// ── CartFooter ────────────────────────────────────────────────────────────────
function CartFooter({ subtotal, isEmpty, onClose }) {
  return (
    <div className="cart-footer">
      <div className="cart-subtotal">
        <span className="subtotal-label">Subtotal</span>
        <span className="subtotal-val">{subtotal}</span>
      </div>
      <button
        className="checkout-btn"
        disabled={isEmpty}
        onClick={() => !isEmpty && alert('Checkout coming soon!')}
      >
        Proceed to Checkout →
      </button>
      <button className="continue-link" onClick={onClose}>
        Continue Shopping
      </button>
    </div>
  );
}
