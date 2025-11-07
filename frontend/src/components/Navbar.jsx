import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";

const Navbar = () => {
  const { cart } = useCart();

  return (
    <nav className="flex items-center justify-between px-8 py-4 bg-gray-900 text-white">
      <Link to="/" className="text-xl font-bold">
        VibeCommerce
      </Link>

      <div className="flex gap-6">
        <Link to="/" className="hover:text-gray-300">Products</Link>
        <Link to="/cart" className="hover:text-gray-300">
          Cart ({cart.length})
        </Link>
      </div>
    </nav>
  );
};

export default Navbar;
