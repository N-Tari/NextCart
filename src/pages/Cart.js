import { useCart } from "../context/CartContext";


export default function Cart() {
    const { cart, removeFromCart } = useCart();


    return (
        <div style={{ padding: 40 }}>
            <h2>Cart</h2>
            {cart.map((p) => (
            <div key={p.id}>
                {p.title} — ${p.price}
                <button onClick={() => removeFromCart(p.id)}>Remove</button>
            </div>
            ))}
        </div>
);
}