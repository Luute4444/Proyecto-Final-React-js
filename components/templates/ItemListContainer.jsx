import { Link, useParams } from "react-router-dom";
import ProductCard from "../organisms/ProductCard";

const mockProducts = [
  { id: 1, name: "Notebook", price: 1000, category: "electronics" },
  { id: 2, name: "Celular", price: 500, category: "electronics" },
  { id: 3, name: "Zapatillas", price: 120, category: "fashion" },
];

export default function ItemListContainer() {
  const { categoryId } = useParams();
  const products = categoryId
    ? mockProducts.filter((p) => p.category === categoryId)
    : mockProducts;

  return (
    <div>
      <h2>Productos</h2>
      <div className="row">
        {products.map((p) => (
          <div className="col-md-4" key={p.id}>
            <div className="card p-3 mb-3">
              <ProductCard product={p} />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
