import { useState } from "react";
import { useCart } from "../context/CartContext";
import ReceiptModal from "../components/ReceiptModal";

const CheckoutPage = () => {
  const { cart, checkout, clearCart} = useCart();
  const [form, setForm] = useState({ name: "", email: "" });
  const [receipt, setReceipt] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const res = await checkout(cart.map((item) => ({
      price: item.product.price,
      qty: item.qty
    })));
    setReceipt(res.receipt);
    clearCart();
  };

  return (
    <div>
      <h1 className="text-2xl font-bold mb-6">Checkout</h1>

      <form
        onSubmit={handleSubmit}
        className="bg-white shadow-md p-6 rounded-lg w-full max-w-md mx-auto"
      >
        <label className="block mb-2 font-semibold">Name</label>
        <input
          type="text"
          value={form.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })}
          required
          className="border w-full p-2 mb-4 rounded"
        />

        <label className="block mb-2 font-semibold">Email</label>
        <input
          type="email"
          value={form.email}
          onChange={(e) => setForm({ ...form, email: e.target.value })}
          required
          className="border w-full p-2 mb-4 rounded"
        />

        <button
          type="submit"
          className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition w-full"
        >
          Complete Checkout
        </button>
      </form>

      <ReceiptModal receipt={receipt} onClose={() => setReceipt(null)} />
    </div>
  );
};

export default CheckoutPage;
