// ═══════════════════════════════════════════════════════════════════════════
// CONTROLLER: useUIController
// Manages global UI state: page routing and toast notifications.
// Keeps UI orchestration out of individual views and out of App.
// ═══════════════════════════════════════════════════════════════════════════

import { useState, useCallback } from 'react';

export function useUIController() {
  const [page, setPage]   = useState('home');
  const [toast, setToast] = useState({ message: '', visible: false });

  // ── Actions ──────────────────────────────────────────────────────────────

  const navigate = (targetPage) => {
    setPage(targetPage);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const showToast = useCallback((message, duration = 2500) => {
    setToast({ message, visible: true });
    setTimeout(() => {
      setToast(prev => ({ ...prev, visible: false }));
    }, duration);
  }, []);

  return {
    // State
    page,
    toast,
    // Actions
    navigate,
    showToast,
  };
}
