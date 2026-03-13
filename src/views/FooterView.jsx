// ═══════════════════════════════════════════════════════════════════════════
// VIEW: FooterView
// Shared site footer — used in both Home and Products pages.
// ═══════════════════════════════════════════════════════════════════════════

export function FooterView() {
  const links = ['Privacy', 'Terms', 'Returns', 'Contact'];

  return (
    <footer className="footer">
      <div className="footer-logo">
        VOGUE<span>NEST</span>
      </div>

      <div className="footer-links">
        {links.map(label => (
          <button key={label} className="footer-link">
            {label}
          </button>
        ))}
      </div>

      <div style={{ fontSize: '0.68rem' }}>
        © 2025 VogueNest. All rights reserved.
      </div>
    </footer>
  );
}
