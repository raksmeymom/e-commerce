import React, { useContext } from "react";
import { Routes, Route, Link } from "react-router-dom";
import ProductList from "./pages/ProductList";
import ProductDetail from "./pages/ProductDetail";
import CartPage from "./pages/CartPage";
import { CartContext } from "./contexts/CartContext";

export default function App() {
  const { cart } = useContext(CartContext);
  const qty = cart.reduce((s, p) => s + p.quantity, 0);

  return (
    <div>
      <header className="topbar">
        <Link to="/" className="logo">
          MyShop
        </Link>
        <nav>
          <Link to="/cart" className="cart-link">
            Cart ({qty})
          </Link>
        </nav>
      </header>

      <main className="container">
        <Routes>
          <Route path="/" element={<ProductList />} />
          <Route path="/product/:id" element={<ProductDetail />} />
          <Route path="/cart" element={<CartPage />} />
        </Routes>
      </main>
    </div>
  );
}
