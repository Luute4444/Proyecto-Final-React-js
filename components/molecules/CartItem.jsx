export default function CartItem({ item, removeItem }) {
  return (
    <div className="card mb-2">
      <div className="card-body d-flex justify-content-between align-items-center">
        <div>
          <h5>{item.title}</h5>
          <p>Cantidad: {item.quantity}</p>
          <p>Precio unitario: ${item.price}</p>
        </div>
        <div>
          <button className="btn btn-outline-danger" onClick={() => removeItem(item.id)}>
            Eliminar
          </button>
        </div>
      </div>
    </div>
  );
}
