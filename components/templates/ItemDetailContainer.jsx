import { useParams } from "react-router-dom";
import { useCart } from "../../context/CartContext";
import ProductCard from "../organisms/ProductCard";

const mockProducts = [
  { id: 1, name: "Notebook", price: 1000, category: "electronics" },
  { id: 2, name: "Celular", price: 500, category: "electronics" },
  { id: 3, name: "Zapatillas", price: 120, category: "fashion" },
];

export default function ItemDetailContainer() {
  const { itemId } = useParams();
  const { addToCart } = useCart();

  const product = mockProducts.find((p) => p.id === Number(itemId));

  if (!product) return <h3>Producto no encontrado</h3>;

  return (
    <div className="card p-4">
      <h2>{product.name}</h2>
      <p>Precio: ${product.price}</p>
      <button className="btn btn-success" onClick={() => addToCart(product)}>
        Agregar al carrito
      </button>
    </div>
  );
}
