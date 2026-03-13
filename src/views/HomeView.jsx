// ═══════════════════════════════════════════════════════════════════════════
// VIEW: HomeView
// Full homepage: Hero → Categories → New Arrivals → Editorial → Newsletter → Footer.
// Sub-components are private to this module (not exported individually).
// ═══════════════════════════════════════════════════════════════════════════

import { useState } from 'react';
import { ProductCardView } from './ProductCardView.jsx';
import { FooterView }      from './FooterView.jsx';
import { SEED_PRODUCTS, GRADIENTS } from '../data/productData.js';

export function HomeView({ onNavigate, onAddToCart, onShowToast }) {
  const newArrivals = SEED_PRODUCTS.filter(p => p.isNew);

  return (
    <>
      <HeroSection      onNavigate={onNavigate} />
      <CategoriesSection onNavigate={onNavigate} />
      <NewArrivalsSection
        products={newArrivals}
        onAddToCart={onAddToCart}
        onShowToast={onShowToast}
      />
      <EditorialSection onNavigate={onNavigate} />
      <NewsletterSection />
      <FooterView />
    </>
  );
}

// ── HeroSection ───────────────────────────────────────────────────────────────
function HeroSection({ onNavigate }) {
  return (
    <section className="hero">
      {/* Left content */}
      <div className="hero-content">
        <p className="hero-tag">New Collection — Spring/Summer 2025</p>
        <h1 className="hero-title">
          Dress with<br />
          <em>intention,</em><br />
          live with grace.
        </h1>
        <p className="hero-sub">
          Thoughtfully crafted pieces for the modern wardrobe. Timeless
          silhouettes, sustainable fabrics, and effortless style.
        </p>
        <div className="hero-actions">
          <button className="btn-primary" onClick={() => onNavigate('products')}>
            Shop New Arrivals
          </button>
          <button className="btn-ghost" onClick={() => onNavigate('products')}>
            View Lookbook
          </button>
        </div>
      </div>

      {/* Right visual */}
      <div className="hero-visual">
        <div className="hero-gradient" />
        <div className="hero-fashion-display">
          <div className="hero-mannequin">👗</div>
        </div>
        <div className="hero-labels">
          <div className="hero-label">
            <div className="hero-label-title">Season</div>
            <div className="hero-label-val">SS '25</div>
          </div>
          <div className="hero-label">
            <div className="hero-label-title">New Pieces</div>
            <div className="hero-label-val">48 Items</div>
          </div>
        </div>
        <div className="hero-scroll-hint">
          <div className="scroll-line" />
          Scroll
        </div>
      </div>
    </section>
  );
}

// ── CategoriesSection ─────────────────────────────────────────────────────────
function CategoriesSection({ onNavigate }) {
  const categories = [
    { name: 'Women',       count: '124 items',     emoji: '👗', cls: 'cat-card-women' },
    { name: 'Men',         count: '98 items',       emoji: '👔', cls: 'cat-card-men' },
    { name: 'Accessories', count: '56 items',       emoji: '👜', cls: 'cat-card-access' },
    { name: 'Sale',        count: 'Up to 40% off',  emoji: '🏷️',cls: 'cat-card-sale' },
  ];

  return (
    <section className="section">
      <div className="section-header">
        <span className="section-tag">Browse by</span>
        <h2 className="section-title">Categories</h2>
      </div>
      <div className="categories-grid">
        {categories.map(cat => (
          <div
            key={cat.name}
            className={`cat-card ${cat.cls}`}
            onClick={() => onNavigate('products')}
          >
            <div className="cat-bg" />
            <div className="cat-emoji">{cat.emoji}</div>
            <div className="cat-info">
              <span className="cat-name">{cat.name}</span>
              <span className="cat-count">{cat.count}</span>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

// ── NewArrivalsSection ────────────────────────────────────────────────────────
function NewArrivalsSection({ products, onAddToCart, onShowToast }) {
  return (
    <section className="section" style={{ paddingTop: 0 }}>
      <div className="section-header">
        <span className="section-tag">Just dropped</span>
        <h2 className="section-title">New Arrivals</h2>
      </div>
      <div className="products-grid" style={{ padding: 0 }}>
        {products.map((product, i) => (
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
    </section>
  );
}

// ── EditorialSection ──────────────────────────────────────────────────────────
function EditorialSection({ onNavigate }) {
  return (
    <div className="editorial-section">
      <div className="editorial-content">
        <p className="editorial-tag">The Edit — SS '25</p>
        <h3 className="editorial-title">
          Effortless pieces for <em>every season</em>
        </h3>
        <p className="editorial-body">
          This season we embrace the quiet luxury of well-made essentials.
          Each piece is designed to carry you from morning to evening,
          from city to coast, with the same understated elegance.
        </p>
        <button className="btn-primary" onClick={() => onNavigate('products')}>
          Explore The Collection
        </button>
      </div>
      <div className="editorial-visual">🧥</div>
    </div>
  );
}

// ── NewsletterSection ─────────────────────────────────────────────────────────
function NewsletterSection() {
  const [email, setEmail] = useState('');
  const [sent, setSent]   = useState(false);

  const handleSubscribe = () => {
    if (email.includes('@')) setSent(true);
  };

  return (
    <div className="newsletter">
      <div className="newsletter-text">
        <span className="tag">Stay in the loop</span>
        <h3>Join the VOGUENEST circle</h3>
      </div>
      <div className="newsletter-form">
        {sent ? (
          <div style={{ color: 'var(--color-accent)', fontSize: '0.85rem', letterSpacing: '0.05em' }}>
            ✓ Thank you for subscribing!
          </div>
        ) : (
          <>
            <input
              className="newsletter-input"
              type="email"
              placeholder="Your email address"
              value={email}
              onChange={e => setEmail(e.target.value)}
            />
            <button className="newsletter-submit" onClick={handleSubscribe}>
              Subscribe
            </button>
          </>
        )}
      </div>
    </div>
  );
}
