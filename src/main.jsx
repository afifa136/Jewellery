import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { CartProvider } from './context/CartContext.jsx'
import { BrowserRouter } from 'react-router-dom';
import { WishlistProvider } from "./context/WishlistContext";



createRoot(document.getElementById('root')).render(
  <CartProvider>
  <StrictMode>
    <BrowserRouter>
    <WishlistProvider>
    <App />
    </WishlistProvider>
    </BrowserRouter>
  </StrictMode>
  </CartProvider>
)
