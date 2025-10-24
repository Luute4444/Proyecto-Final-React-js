import { useState } from "react";
import { useCart } from "../../context/CartContext";

export default function CheckoutForm() {
  const { cart, clearCart } = useCart();
  const [name, setName] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    clearCart();
  };

  if (submitted) {
    return <h3>¡Gracias por tu compra, {name}!</h3>;
  }

  if (cart.length === 0) {
    return <h3>No tienes productos en el carrito</h3>;
  }

  return (
    <form onSubmit={handleSubmit} className="card p-4">
      <h2>Finalizar Compra</h2>
      <div className="mb-3">
        <label>Nombre</label>
        <input
          type="text"
          className="form-control"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
        />
      </div>
      <button type="submit" className="btn btn-primary">
        Comprar
      </button>
    </form>
  );
}
