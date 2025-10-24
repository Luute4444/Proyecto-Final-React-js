import { Link } from "react-router-dom";
import CartButton from "../atoms/CartButton";
import { useCart } from "../../context/CartContext";

export default function NavBar() {
  const { cart } = useCart();

  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-dark">
      <div className="container">
        <Link className="navbar-brand" to="/">Mi Tienda</Link>
        <div>
          <Link className="nav-link d-inline-block" to="/">Inicio</Link>
          <Link className="nav-link d-inline-block" to="/category/electronics">Electrónica</Link>
          <CartButton totalItems={cart.reduce((acc, item) => acc + item.quantity, 0)} />
        </div>
      </div>
    </nav>
  );
}
