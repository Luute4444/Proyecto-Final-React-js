import { useState } from 'react';
import ItemCount from '../atoms/ItemCount';
import { useCart } from '../../context/CartContext';

export default function ItemDetail({ product }) {
  const { addToCart } = useCart();
  const [added, setAdded] = useState(false);

  const handleOnAdd = (quantity) => {
    addToCart(product, quantity);
    setAdded(true);
  };

  return (
    <div className="card">
      <img src={product.image} className="card-img-top" alt={product.title} />
      <div className="card-body">
        <h3>{product.title}</h3>
        <p>{product.description}</p>
        <p>Precio: ${product.price}</p>
        {!added ? (
          <ItemCount stock={product.stock} initial={1} onAdd={handleOnAdd} />
        ) : (
          <button className="btn btn-success">Ir al carrito</button>
        )}
      </div>
    </div>
  );
}
