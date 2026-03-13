// ═══════════════════════════════════════════════════════════════════════════
// MODEL: UserModel
// Defines user data shape and all validation/auth business rules.
// No JSX, no React imports.
// ═══════════════════════════════════════════════════════════════════════════

export class UserModel {
  constructor({ name, email, avatar = null }) {
    this.name   = name;
    this.email  = email;
    this.avatar = avatar;
  }

  // ── Computed properties ──────────────────────────────────────────────────

  get firstName() {
    return this.name.split(' ')[0];
  }

  get initials() {
    return this.name
      .split(' ')
      .map(w => w[0])
      .join('')
      .toUpperCase()
      .slice(0, 2);
  }

  get displayName() {
    return this.name || this.email.split('@')[0];
  }

  // ── Static validation ────────────────────────────────────────────────────

  static validate(fields, tab) {
    const errors = {};

    if (tab === 'signup') {
      if (!fields.name || !fields.name.trim()) {
        errors.name = 'Full name is required';
      } else if (fields.name.trim().length < 2) {
        errors.name = 'Name must be at least 2 characters';
      }
    }

    if (!fields.email || !fields.email.includes('@')) {
      errors.email = 'Enter a valid email address';
    }

    if (!fields.password || fields.password.length < 6) {
      errors.password = 'Password must be at least 6 characters';
    }

    if (tab === 'signup') {
      if (!fields.confirm) {
        errors.confirm = 'Please confirm your password';
      } else if (fields.password !== fields.confirm) {
        errors.confirm = 'Passwords do not match';
      }
    }

    return errors;
  }

  static hasErrors(errors) {
    return Object.keys(errors).length > 0;
  }

  static fromFormData(fields, tab) {
    return new UserModel({
      name:  tab === 'signup' ? fields.name.trim() : fields.email.split('@')[0],
      email: fields.email.toLowerCase().trim(),
    });
  }
}
