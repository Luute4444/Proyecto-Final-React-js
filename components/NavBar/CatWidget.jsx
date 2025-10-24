import { Link } from 'react-router-dom';

export default function CartWidget({ totalItems }) {
  return (
    <Link to="/cart" className="btn btn-outline-primary">
      🛒 Carrito ({totalItems})
    </Link>
  );
}
