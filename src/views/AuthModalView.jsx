// ═══════════════════════════════════════════════════════════════════════════
// VIEW: AuthModalView
// Renders the Login / Signup modal.
// Pure view — all state and actions come from AuthController via App.
// ═══════════════════════════════════════════════════════════════════════════

export function AuthModalView({
  isOpen,
  onClose,
  tab,
  form,
  errors,
  success,
  loading,
  onSwitchTab,
  onUpdateField,
  onSubmit,
}) {
  // Close on backdrop click
  const handleOverlayClick = (e) => {
    if (e.target === e.currentTarget) onClose();
  };

  return (
    <div
      className={`modal-overlay ${isOpen ? 'open' : ''}`}
      onClick={handleOverlayClick}
    >
      <div className="modal" role="dialog" aria-modal="true">
        <button className="modal-close" onClick={onClose} aria-label="Close">
          ✕
        </button>

        {/* Modal header */}
        <div className="modal-logo">VOGUE<span>NEST</span></div>
        <p className="modal-subtitle">Your personal style, curated just for you.</p>

        {/* Content: success state or form */}
        {success ? (
          <SuccessView />
        ) : (
          <>
            <TabSwitcher tab={tab} onSwitchTab={onSwitchTab} />

            {tab === 'signup' && (
              <FormField
                label="Full Name"
                fieldKey="name"
                type="text"
                value={form.name}
                error={errors.name}
                onChange={onUpdateField}
              />
            )}

            <FormField
              label="Email Address"
              fieldKey="email"
              type="email"
              value={form.email}
              error={errors.email}
              onChange={onUpdateField}
            />

            <FormField
              label="Password"
              fieldKey="password"
              type="password"
              value={form.password}
              error={errors.password}
              onChange={onUpdateField}
            />

            {tab === 'login' && (
              <button className="forgot-link">Forgot your password?</button>
            )}

            {tab === 'signup' && (
              <FormField
                label="Confirm Password"
                fieldKey="confirm"
                type="password"
                value={form.confirm}
                error={errors.confirm}
                onChange={onUpdateField}
              />
            )}

            <button
              className="form-submit"
              onClick={onSubmit}
              disabled={loading}
            >
              {loading ? (
                <span className="spinner" />
              ) : tab === 'login' ? (
                'Sign In'
              ) : (
                'Create Account'
              )}
            </button>

            <div className="divider">or continue with</div>

            <div className="social-btns">
              <button className="social-btn">🌐 Google</button>
              <button className="social-btn">🍎 Apple</button>
            </div>
          </>
        )}
      </div>
    </div>
  );
}

// ── TabSwitcher ───────────────────────────────────────────────────────────────
function TabSwitcher({ tab, onSwitchTab }) {
  return (
    <div className="auth-tabs">
      <button
        className={`auth-tab ${tab === 'login' ? 'active' : ''}`}
        onClick={() => onSwitchTab('login')}
      >
        Sign In
      </button>
      <button
        className={`auth-tab ${tab === 'signup' ? 'active' : ''}`}
        onClick={() => onSwitchTab('signup')}
      >
        Create Account
      </button>
    </div>
  );
}

// ── FormField ─────────────────────────────────────────────────────────────────
function FormField({ label, fieldKey, type, value, error, onChange }) {
  return (
    <div className="form-group">
      <label className="form-label" htmlFor={fieldKey}>
        {label}
      </label>
      <input
        id={fieldKey}
        className={`form-input ${error ? 'error' : ''}`}
        type={type}
        value={value}
        placeholder={label}
        onChange={e => onChange(fieldKey, e.target.value)}
        autoComplete={type === 'password' ? 'current-password' : fieldKey}
      />
      {error && <div className="form-error" role="alert">{error}</div>}
    </div>
  );
}

// ── SuccessView ───────────────────────────────────────────────────────────────
function SuccessView() {
  return (
    <div className="auth-success">
      <div className="success-icon">✓</div>
      <div className="success-text">Welcome back!</div>
      <div className="success-sub">You&apos;re now signed in to your account.</div>
    </div>
  );
}
