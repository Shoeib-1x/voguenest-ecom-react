// ═══════════════════════════════════════════════════════════════════════════
// VIEW: ToastView
// Simple slide-up notification toast. Fully presentational.
// ═══════════════════════════════════════════════════════════════════════════

export function ToastView({ message, visible }) {
  return (
    <div
      className={`toast ${visible ? 'visible' : ''}`}
      role="status"
      aria-live="polite"
    >
      {message}
    </div>
  );
}
