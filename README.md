# 🛍️ VOGUE NEST — Fashion Ecommerce

A modern, minimal fashion ecommerce website built with **React + Vite** following a clean **MVC (Model-View-Controller)** architecture.

---

## 📁 Project Structure

```
voguenest/
├── public/
│   ├── index.html          ← HTML entry point
│   └── favicon.svg         ← Site favicon
│
├── src/
│   ├── main.jsx            ← React entry point (mounts App)
│   ├── App.jsx             ← Composition root (wires MVC layers)
│   │
│   ├── models/             ← DATA SHAPE + BUSINESS RULES (no JSX)
│   │   ├── ProductModel.js
│   │   ├── CartModel.js
│   │   └── UserModel.js
│   │
│   ├── controllers/        ← STATE + ACTIONS (custom hooks, no JSX)
│   │   ├── ProductController.js
│   │   ├── CartController.js
│   │   ├── AuthController.js
│   │   └── UIController.js
│   │
│   ├── views/              ← PURE JSX (props only, no logic)
│   │   ├── NavbarView.jsx
│   │   ├── HomeView.jsx
│   │   ├── ProductsPageView.jsx
│   │   ├── ProductCardView.jsx
│   │   ├── CartDrawerView.jsx
│   │   ├── AuthModalView.jsx
│   │   ├── ToastView.jsx
│   │   └── FooterView.jsx
│   │
│   ├── data/               ← SEED DATA + CONSTANTS
│   │   └── productData.js
│   │
│   └── styles/             ← ALL CSS
│       ├── global.css      ← Reset + CSS variables
│       ├── navbar.css
│       ├── hero.css
│       ├── products.css
│       ├── cart.css
│       ├── auth.css
│       └── animations.css
│
├── package.json
├── vite.config.js
├── .eslintrc.cjs
├── .gitignore
└── README.md
```

---

## 🏗️ MVC Architecture

### Models (`/src/models/`)
Pure JavaScript classes that define data shapes and business rules. **Zero JSX.**

| Model | Responsibility |
|-------|---------------|
| `ProductModel` | Display price, discount %, filter/sort logic |
| `CartModel` | Immutable cart operations (add, remove, update qty) |
| `UserModel` | User data shape + form validation rules |

### Controllers (`/src/controllers/`)
Custom React hooks that manage state and expose actions. **Zero JSX.**

| Controller | Responsibility |
|------------|---------------|
| `useUIController` | Page routing, toast notifications |
| `useCartController` | Cart open/close, delegates to CartModel |
| `useAuthController` | Auth state, form handling, delegates to UserModel |
| `useProductController` | Filtering + sorting, delegates to ProductModel |

### Views (`/src/views/`)
Pure React components. Receive all data and callbacks as props. **No business logic.**

| View | Responsibility |
|------|---------------|
| `NavbarView` | Sticky top navigation |
| `HomeView` | Hero, categories, new arrivals, editorial, newsletter |
| `ProductsPageView` | Shop page with filter/sort bar + product grid |
| `ProductCardView` | Single product card (fully presentational) |
| `CartDrawerView` | Slide-in cart drawer |
| `AuthModalView` | Login / Signup modal |
| `ToastView` | Toast notification |
| `FooterView` | Site footer |

### App (`/src/App.jsx`)
**Composition root only.** Instantiates controllers and passes their state/actions to views. Contains zero business logic.

---

## 🚀 Getting Started

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

---

## 🎨 Design System

| Token | Value |
|-------|-------|
| Background | `#FAFAF8` |
| Text | `#111111` |
| Accent (Gold) | `#B8955A` |
| Surface | `#F2F2EE` |
| Display Font | Cormorant Garamond |
| Body Font | Jost |

---

## ✨ Features

- ✅ Homepage with Hero, Categories, New Arrivals, Editorial banner
- ✅ Product listing with live category filters + price sorting
- ✅ Slide-in cart drawer with quantity controls
- ✅ Login / Signup modal with form validation
- ✅ Toast notifications
- ✅ Sticky navbar with scroll shadow
- ✅ Fully responsive (mobile, tablet, desktop)
- ✅ CSS animations (hero entrance, product cards, float effect)

---

## 🛠️ Tech Stack

- **React 18** — UI library
- **Vite 4** — Build tool & dev server
- **Vanilla CSS** — Split into per-feature stylesheets
- **ESLint** — Code linting

---

*Built with ❤️ by VOGUE NEST*
