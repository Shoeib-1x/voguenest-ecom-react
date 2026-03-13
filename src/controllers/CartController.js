// ═══════════════════════════════════════════════════════════════════════════
// CONTROLLER: useCartController
// Manages cart state and drawer open/close.
// All business logic is delegated to CartModel.
// Views NEVER mutate cart state directly — they call these actions only.
// ═══════════════════════════════════════════════════════════════════════════

import { useState } from 'react';
import { CartModel } from '../models/CartModel.js';

export function useCartController() {
  const [cart, setCart]   = useState(new CartModel());
  const [isOpen, setOpen] = useState(false);

  // ── Cart actions ─────────────────────────────────────────────────────────

  const addToCart  = (product) => setCart(prev => prev.addItem(product));
  const updateQty  = (id, qty) => setCart(prev => prev.updateQty(id, qty));
  const removeItem = (id)      => setCart(prev => prev.removeItem(id));
  const clearCart  = ()        => setCart(new CartModel());

  // ── Drawer actions ────────────────────────────────────────────────────────

  const openCart  = () => setOpen(true);
  const closeCart = () => setOpen(false);
  const toggleCart = () => setOpen(prev => !prev);

  return {
    // Derived state (computed from model)
    cartItems:  cart.items,
    totalQty:   cart.totalQty,
    subtotal:   cart.formattedSubtotal,
    itemCount:  cart.itemCount,
    isEmpty:    cart.isEmpty(),
    isOpen,
    // Actions
    addToCart,
    updateQty,
    removeItem,
    clearCart,
    openCart,
    closeCart,
    toggleCart,
  };
}
