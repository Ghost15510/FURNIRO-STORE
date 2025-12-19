import { useCart } from "../context/CartContext";

export default function Cart() {
  const { cart, removeFromCart } = useCart();

  return (
    <div className="cart">
      {cart.map(item => (
        <div key={item.id} className="cart-item">
          <img src={item.image} />
          <div>
            <h4>{item.title}</h4>
            <p>${item.price} x {item.qty}</p>
            <button onClick={() => removeFromCart(item.id)}>Remove</button>
          </div>
        </div>
      ))}
    </div>
  );
}
