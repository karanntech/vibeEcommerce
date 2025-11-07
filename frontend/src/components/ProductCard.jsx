import { useCart } from "../context/CartContext";

const ProductCard = ({ product }) => {
  const { addToCart } = useCart();

  return (
    <div className="border rounded-lg p-4 shadow-sm bg-white hover:shadow-md transition">
      <img
        src={product.image}
        alt={product.name}
        className="w-full h-48 object-cover rounded-md mb-3"
      />
      <h3 className="text-lg font-semibold">{product.name}</h3>
      <p className="text-gray-600 text-sm mb-1">{product.brand}</p>
      <p className="text-gray-500 text-sm mb-1">⭐ {product.rating}</p>
      <p className="text-gray-800 text-sm">{product.description}</p>

      <div className="flex items-end justify-end gap-5">
        <p className="text-blue-600 font-bold mb-2">₹ {product.price}</p>
        <button
          onClick={() => addToCart(product.id)}
          className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition cursor-pointer"
        >
          Add to Cart
        </button>
      </div>
    </div>
  );
};

export default ProductCard;
