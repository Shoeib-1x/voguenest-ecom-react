// ═══════════════════════════════════════════════════════════════════════════
// App.jsx — Composition Root
//
// This file ONLY wires Controllers → Views.
// No business logic, no state computation, no JSX layout logic lives here.
// ═══════════════════════════════════════════════════════════════════════════

import { useUIController }      from './controllers/UIController.js';
import { useCartController }    from './controllers/CartController.js';
import { useAuthController }    from './controllers/AuthController.js';

import { NavbarView }           from './views/NavbarView.jsx';
import { HomeView }             from './views/HomeView.jsx';
import { ProductsPageView }     from './views/ProductsPageView.jsx';
import { CartDrawerView }       from './views/CartDrawerView.jsx';
import { AuthModalView }        from './views/AuthModalView.jsx';
import { ToastView }            from './views/ToastView.jsx';

export default function App() {
  // ── Instantiate Controllers ─────────────────────────────────────────────
  const ui   = useUIController();
  const cart = useCartController();
  const auth = useAuthController();

  // ── Wire to Views ────────────────────────────────────────────────────────
  return (
    <>
      {/* NAVBAR */}
      <NavbarView
        page={ui.page}
        onNavigate={ui.navigate}
        cartCount={cart.totalQty}
        onOpenCart={cart.openCart}
        user={auth.user}
        onOpenAuth={auth.openAuth}
      />

      {/* PAGE ROUTER */}
      {ui.page === 'home' && (
        <HomeView
          onNavigate={ui.navigate}
          onAddToCart={cart.addToCart}
          onShowToast={ui.showToast}
        />
      )}

      {ui.page === 'products' && (
        <ProductsPageView
          onAddToCart={cart.addToCart}
          onShowToast={ui.showToast}
        />
      )}

      {/* OVERLAYS */}
      <CartDrawerView
        isOpen={cart.isOpen}
        onClose={cart.closeCart}
        cartItems={cart.cartItems}
        subtotal={cart.subtotal}
        isEmpty={cart.isEmpty}
        onUpdateQty={cart.updateQty}
        onRemoveItem={cart.removeItem}
      />

      <AuthModalView
        isOpen={auth.isOpen}
        onClose={auth.closeAuth}
        tab={auth.tab}
        form={auth.form}
        errors={auth.errors}
        success={auth.success}
        onSwitchTab={auth.switchTab}
        onUpdateField={auth.updateField}
        onSubmit={auth.submit}
      />

      <ToastView
        message={ui.toast.message}
        visible={ui.toast.visible}
      />
    </>
  );
}
