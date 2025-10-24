import { Link } from "react-router-dom";
import { useCart } from "../../context/CartContext";

export default function Cart() {
  const { cart, removeFromCart, clearCart } = useCart();

  if (cart.length === 0) {
    return <h3>Tu carrito está vacío</h3>;
  }

  return (
    <div>
      <h2>Carrito</h2>
      <ul className="list-group mb-3">
        {cart.map((item) => (
          <li key={item.id} className="list-group-item d-flex justify-content-between">
            {item.name} (x{item.quantity})
            <span>${item.price * item.quantity}</span>
            <button
              className="btn btn-danger btn-sm"
              onClick={() => removeFromCart(item.id)}
            >
              Eliminar
            </button>
          </li>
        ))}
      </ul>
      <button className="btn btn-warning me-2" onClick={clearCart}>
        Vaciar carrito
      </button>
      <Link to="/checkout" className="btn btn-success">
        Finalizar compra
      </Link>
    </div>
  );
}
