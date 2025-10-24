import Item from '../item/item';

export default function ItemList({ products }) {
  if (!products.length) {
    return <p>No hay productos para mostrar.</p>;
  }

  return (
    <div className="row">
      {products.map((prod) => (
        <div key={prod.id} className="col-md-4 mb-3">
          <Item item={prod} />
        </div>
      ))}
    </div>
  );
}
