import { BrowserRouter, Routes, Route } from 'react-router-dom';
import NavBar from '../components/molecules/NavBar';
import ItemListContainer from '../components/templates/ItemListContainer';
import ItemDetailContainer from '../components/templates/ItemDetailContainer';
import Cart from '../components/organisms/Cart';
import CheckoutForm from '../components/pages/Checkout';
import { CartProvider } from './context/CartContext';

export default function App() {
  return (
    <CartProvider>
      <BrowserRouter>
        <NavBar />
        <div className="container mt-4">
          <Routes>
            <Route path="/" element={<ItemListContainer />} />
            <Route path="/category/:categoryId" element={<ItemListContainer />} />
            <Route path="/item/:itemId" element={<ItemDetailContainer />} />
            <Route path="/cart" element={<Cart />} />
            <Route path="/checkout" element={<CheckoutForm />} />
          </Routes>
        </div>
      </BrowserRouter>
    </CartProvider>
  );
}
