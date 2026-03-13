import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App.jsx';

// Import all stylesheets
import './styles/global.css';
import './styles/navbar.css';
import './styles/hero.css';
import './styles/products.css';
import './styles/cart.css';
import './styles/auth.css';
import './styles/animations.css';

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
