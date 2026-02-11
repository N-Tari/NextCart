import { useState, useEffect } from "react";
import { getEcommerceProducts } from "../api/products";
import { useCart } from "../context/CartContext";
import { Link } from "react-router-dom";
import { FiShoppingCart } from "react-icons/fi";
import "../App.css";

export default function Shop() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const { addToCart, cartItems } = useCart();

  useEffect(() => {
    async function fetchProducts() {
      try {
        const data = await getEcommerceProducts();
        console.log("Ecommerce API response:", data);
        
        setProducts(Array.isArray(data) ? data : [data]);
      } catch (err) {
        console.error("RapidAPI products fetch error:", err);
      } finally {
        setLoading(false);
      }
    }
    fetchProducts();
  }, []);

  if (loading) return <p style={{ padding: "20px" }}>Loading products...</p>;

  return (
    <div className="shop-page">
      {}
      <div className="shop-header">
        <Link to="/cart" className="cart-link">
          <FiShoppingCart size={30} />
          {cartItems.length > 0 && <span className="cart-badge">{cartItems.length}</span>}
        </Link>
      </div>

      <div className="products-container">
        {products.map((product) => (
          <div key={product.id} className="product-card">
            <img
              src={product.image || "https://via.placeholder.com/150"}
              alt={product.title}
            />
            <h3>{product.title}</h3>
            <p>${product.price}</p>
            <button onClick={() => addToCart(product)}>Add to Cart</button>
          </div>
        ))}
      </div>
    </div>
  );
}
