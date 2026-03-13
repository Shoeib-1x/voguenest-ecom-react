// ═══════════════════════════════════════════════════════════════════════════
// MODEL: ProductModel
// Defines product data shape and all product-related business logic.
// No JSX, no React imports — pure JavaScript class.
// ═══════════════════════════════════════════════════════════════════════════

export class ProductModel {
  constructor({ id, name, category, price, original, sizes, colors, isNew, isSale, emoji }) {
    this.id       = id;
    this.name     = name;
    this.category = category;
    this.price    = price;
    this.original = original;
    this.sizes    = sizes;
    this.colors   = colors;
    this.isNew    = isNew;
    this.isSale   = isSale;
    this.emoji    = emoji;
  }

  // ── Computed properties ──────────────────────────────────────────────────

  get discountPercent() {
    if (!this.isSale || this.original === this.price) return 0;
    return Math.round(((this.original - this.price) / this.original) * 100);
  }

  get displayPrice() {
    return `$${this.price}`;
  }

  get displayOriginalPrice() {
    return this.isSale ? `$${this.original}` : null;
  }

  get isOnSale() {
    return this.isSale && this.original > this.price;
  }

  // ── Filter / sort logic ──────────────────────────────────────────────────

  matchesCategory(category) {
    if (category === 'All') return true;
    return this.category === category;
  }

  matchesSearch(query) {
    const q = query.toLowerCase();
    return (
      this.name.toLowerCase().includes(q) ||
      this.category.toLowerCase().includes(q)
    );
  }

  static sortProducts(products, sortKey) {
    const copy = [...products];
    switch (sortKey) {
      case 'price-asc':
        return copy.sort((a, b) => a.price - b.price);
      case 'price-desc':
        return copy.sort((a, b) => b.price - a.price);
      case 'name-asc':
        return copy.sort((a, b) => a.name.localeCompare(b.name));
      case 'newest':
      default:
        return copy.sort((a, b) => b.id - a.id);
    }
  }
}
