import React, { useContext } from "react";
import { CartContext } from "../contexts/CartContext.jsx";

export default function CartPage() {
  const { cart, removeFromCart, clearCart, total } = useContext(CartContext);

  if (cart.length === 0) return <p>Your cart is empty.</p>;

  return (
    <div>
      <h2>Your cart</h2>
      <ul>
        {cart.map((item) => (
          <li key={item.id} className="cart-item">
            <img src={item.image} alt={item.title} className="cart-img" />
            <div>
              <div>{item.title}</div>
              <div>Qty: {item.quantity}</div>
              <div>${(item.price * item.quantity).toFixed(2)}</div>
              <button
                className="btn small"
                onClick={() => removeFromCart(item.id)}
              >
                Remove
              </button>
            </div>
          </li>
        ))}
      </ul>
      <div className="cart-total">Total: ${total.toFixed(2)}</div>
      <div>
        <button
          className="btn"
          onClick={() => alert("Checkout demo — not implemented")}
        >
          Checkout
        </button>
        <button className="btn danger" onClick={clearCart}>
          Clear
        </button>
      </div>
    </div>
  );
}
