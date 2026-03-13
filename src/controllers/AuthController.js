// ═══════════════════════════════════════════════════════════════════════════
// CONTROLLER: useAuthController
// Manages authentication state, modal open/close, form state, and validation.
// Delegates all validation and user construction to UserModel.
// ═══════════════════════════════════════════════════════════════════════════

import { useState } from 'react';
import { UserModel } from '../models/UserModel.js';

const EMPTY_FORM = { name: '', email: '', password: '', confirm: '' };

export function useAuthController() {
  const [user, setUser]       = useState(null);
  const [isOpen, setOpen]     = useState(false);
  const [tab, setTab]         = useState('login');
  const [form, setForm]       = useState(EMPTY_FORM);
  const [errors, setErrors]   = useState({});
  const [success, setSuccess] = useState(false);
  const [loading, setLoading] = useState(false);

  // ── Modal actions ─────────────────────────────────────────────────────────

  const openAuth = () => {
    setOpen(true);
    setSuccess(false);
    setErrors({});
  };

  const closeAuth = () => {
    setOpen(false);
    setErrors({});
    setForm(EMPTY_FORM);
  };

  // ── Tab switching ─────────────────────────────────────────────────────────

  const switchTab = (newTab) => {
    setTab(newTab);
    setErrors({});
    setForm(EMPTY_FORM);
  };

  // ── Form field update ─────────────────────────────────────────────────────

  const updateField = (key, value) => {
    setForm(prev => ({ ...prev, [key]: value }));
    // Clear error for this field on change
    if (errors[key]) {
      setErrors(prev => ({ ...prev, [key]: '' }));
    }
  };

  // ── Submit ────────────────────────────────────────────────────────────────

  const submit = async () => {
    const validationErrors = UserModel.validate(form, tab);
    if (UserModel.hasErrors(validationErrors)) {
      setErrors(validationErrors);
      return;
    }

    setLoading(true);

    // Simulate API call (replace with real auth API in production)
    await new Promise(resolve => setTimeout(resolve, 600));

    const newUser = UserModel.fromFormData(form, tab);
    setUser(newUser);
    setSuccess(true);
    setLoading(false);
    setForm(EMPTY_FORM);

    // Auto-close after showing success
    setTimeout(() => {
      setSuccess(false);
      closeAuth();
    }, 1800);
  };

  // ── Logout ────────────────────────────────────────────────────────────────

  const logout = () => {
    setUser(null);
    setForm(EMPTY_FORM);
    setTab('login');
  };

  return {
    // State
    user,
    isOpen,
    tab,
    form,
    errors,
    success,
    loading,
    isLoggedIn: !!user,
    // Actions
    openAuth,
    closeAuth,
    switchTab,
    updateField,
    submit,
    logout,
  };
}
