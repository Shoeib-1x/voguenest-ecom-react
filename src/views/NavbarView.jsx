// ═══════════════════════════════════════════════════════════════════════════
// VIEW: NavbarView
// Renders the sticky top navigation bar.
// Receives all data + callbacks as props — zero business logic here.
// ═══════════════════════════════════════════════════════════════════════════

import { useState, useEffect } from 'react';

export function NavbarView({ page, onNavigate, cartCount, onOpenCart, user, onOpenAuth }) {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`navbar ${scrolled ? 'scrolled' : ''}`}>
      {/* Logo */}
      <div className="nav-logo" onClick={() => onNavigate('home')}>
        VOGUE<span>NEST</span>
      </div>

      {/* Navigation links */}
      <div className="nav-links">
        <button
          className={`nav-link ${page === 'home' ? 'active' : ''}`}
          onClick={() => onNavigate('home')}
        >
          Home
        </button>
        <button
          className={`nav-link ${page === 'products' ? 'active' : ''}`}
          onClick={() => onNavigate('products')}
        >
          Shop
        </button>
        <button className="nav-link">Collections</button>
        <button className="nav-link">About</button>
      </div>

      {/* Icon buttons */}
      <div className="nav-icons">
        {user ? (
          <button className="user-chip" onClick={onOpenAuth}>
            👤 {user.firstName}
          </button>
        ) : (
          <button className="nav-icon-btn" onClick={onOpenAuth} title="Sign In">
            👤
          </button>
        )}

        <button className="nav-icon-btn" title="Search">🔍</button>

        <button className="nav-icon-btn" title="Cart" onClick={onOpenCart}>
          🛒
          {cartCount > 0 && (
            <span className="cart-badge">{cartCount}</span>
          )}
        </button>
      </div>
    </nav>
  );
}
