// ═══════════════════════════════════════════════════════════════════════════
// MODEL: CartModel + CartItemModel
// Immutable cart state with pure business logic methods.
// Every mutating method returns a NEW CartModel instance (immutability).
// No JSX, no React imports.
// ═══════════════════════════════════════════════════════════════════════════

export class CartItemModel {
  constructor(product, qty = 1) {
    this.id       = product.id;
    this.name     = product.name;
    this.price    = product.price;
    this.category = product.category;
    this.emoji    = product.emoji;
    this.qty      = qty;
  }

  get subtotal() {
    return this.price * this.qty;
  }

  get displaySubtotal() {
    return `$${this.subtotal.toFixed(2)}`;
  }
}

export class CartModel {
  constructor(items = []) {
    this.items = items;
  }

  // ── Derived values ───────────────────────────────────────────────────────

  get totalQty() {
    return this.items.reduce((sum, item) => sum + item.qty, 0);
  }

  get subtotal() {
    return this.items.reduce((sum, item) => sum + item.price * item.qty, 0);
  }

  get formattedSubtotal() {
    return `$${this.subtotal.toFixed(2)}`;
  }

  get itemCount() {
    return this.items.length;
  }

  isEmpty() {
    return this.items.length === 0;
  }

  hasItem(id) {
    return this.items.some(i => i.id === id);
  }

  // ── Immutable operations (each returns a new CartModel) ──────────────────

  addItem(product) {
    const existing = this.items.find(i => i.id === product.id);
    if (existing) {
      return new CartModel(
        this.items.map(i =>
          i.id === product.id ? { ...i, qty: i.qty + 1 } : i
        )
      );
    }
    return new CartModel([...this.items, new CartItemModel(product)]);
  }

  updateQty(id, qty) {
    if (qty <= 0) return this.removeItem(id);
    return new CartModel(
      this.items.map(i => i.id === id ? { ...i, qty } : i)
    );
  }

  removeItem(id) {
    return new CartModel(this.items.filter(i => i.id !== id));
  }

  clear() {
    return new CartModel([]);
  }
}
