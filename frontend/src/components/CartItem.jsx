import { useCart } from "../context/CartContext";

const CartItem = ({ item }) => {
  const { removeFromCart } = useCart();

  return (
    <div className="flex justify-between items-center bg-white p-4 rounded-lg shadow-sm m-8">
      <div>
        <h3 className="text-xl font-bold">{item.product?.name}</h3>
        
        <p className="text-lg text-gray-500 mt-5">
          ₹{item.product?.price} × {item.qty}
        </p>
      </div>
      <button
        onClick={() => removeFromCart(item._id)}
        className="text-red-500 hover:text-red-700 text-lg"
      >
        Remove
      </button>
    </div>
  );
};

export default CartItem;
