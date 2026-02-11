import { useCart } from "../context/CartContext";
import "../App.css";
import { Link } from "react-router-dom";

export default function Cart() {
  const {
    cartItems = [],
    removeFromCart,
    clearCart,
    increaseQuantity,
    decreaseQuantity,
  } = useCart();

  if (!cartItems.length){
    return (
      <div style={{ textAlign: "center", padding: "50px" }}>
        
        <h2 style={{ padding: "20px" }}>Your cart is empty.</h2>
        <p style={{ padding: "20px" }}>Looks like you haven't added anything to your cart yet.</p>

        <Link to="/shop">
          <button style={{ padding: "10px 20px", fontSize: "16px", backgroundColor: "#007bff", color: "#fff", border: "none", borderRadius: "5px", cursor: "pointer" }}>
            Go To Shop
          </button>
        </Link>

      </div>
    );
  }
  const totalPrice = cartItems.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  return (
    <div className="cart-container">
      <h2>Your Cart</h2>
      {cartItems.map((item) => (
        <div key={item.id} className="cart-item">
          <img
            src={item.image || "https://via.placeholder.com/100"}
            alt={item.title}
          />
          <div className="cart-item-info">
            <h4>{item.title}</h4>
            <p>Price: ${item.price}</p>
            <div className="quantity-controls">
              <button onClick={() => decreaseQuantity(item.id)}>-</button>
              <span>{item.quantity}</span>
              <button onClick={() => increaseQuantity(item.id)}>+</button>
            </div>
            <button onClick={() => removeFromCart(item.id)}>Remove</button>
          </div>
        </div>
      ))}
      <h3>Total: ${totalPrice.toFixed(2)}</h3>
      <button onClick={clearCart}>Clear Cart</button>
    </div>
  );
}
