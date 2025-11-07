import { useCart } from "../context/CartContext";
import { Link } from "react-router-dom";
import CartItem from "../components/CartItem";

const CartPage = () => {
  const { cart, total } = useCart();

  return (
    <div className="m-8">
      <h1 className="text-2xl font-bold mb-6">Your Cart</h1>

      {cart.length === 0 ? (
        <p>
          Cart is empty.{" "}
          <Link to="/" className="text-blue-600 underline">
            Shop now
          </Link>
        </p>
      ) : (
        <>
          {cart.map((item) => (
            <CartItem key={item._id} item={item} />
          ))}

          <div className="flex items-center justify-end mt-6 gap-6">
            <h3 className="text-xl font-semibold">Total: ₹{total}</h3>
            <Link
              to="/checkout"
              className="bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition"
            >
              Proceed to Checkout
            </Link>
          </div>
        </>
      )}
    </div>
  );
};

export default CartPage;
