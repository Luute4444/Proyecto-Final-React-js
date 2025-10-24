import { useState } from 'react';

export default function ItemCount({ stock, initial, onAdd }) {
  const [count, setCount] = useState(initial);

  const increment = () => {
    if (count < stock) setCount(count + 1);
  };

  const decrement = () => {
    if (count > 1) setCount(count - 1);
  };

  return (
    <div>
      <button className="btn btn-outline-secondary me-2" onClick={decrement}>-</button>
      <span>{count}</span>
      <button className="btn btn-outline-secondary ms-2" onClick={increment}>+</button>
      <br />
      <button className="btn btn-primary mt-2" onClick={() => onAdd(count)}>
        Agregar al carrito
      </button>
    </div>
  );
}
