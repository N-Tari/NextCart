import { useEffect, useState } from "react";
import { useCart } from "../context/CartContext";
import { getEcommerceProducts } from "../api/products";

export default function Shop() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const { addToCart } = useCart();

  useEffect(() => {
    getEcommerceProducts()
      .then((data) => setProducts(data))
      .catch((err) => console.error(err))
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <p>Loading products...</p>;
  if (!products.length) return <p>No products found</p>;

  return (
    <div className="container">
      <h2>Shop</h2>
      <div style={{ display: "flex", flexWrap: "wrap", gap: 20 }}>
        {products.map((p) => (
          <div key={p.id || p.product_id} className="card" style={{ width: 220 }}>
            <img
              src={p.image || p.img || "https://via.placeholder.com/150"}
              alt={p.title || "Product"}
              style={{ width: "100%", borderRadius: 8 }}
            />
            <h4>{p.title || "Product"}</h4>
            <p>${p.price || "0.00"}</p>
            <a href={p.url || "#"} target="_blank" rel="noreferrer">
              View Product
            </a>
            <button onClick={() => addToCart(p)}>Add to Cart</button>
          </div>
        ))}
      </div>
    </div>
  );
}
