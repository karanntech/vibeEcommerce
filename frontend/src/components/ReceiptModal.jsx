import {useNavigate} from "react-router-dom";
const ReceiptModal = ({ receipt, onClose }) => {

  const navigate = useNavigate();
  if (!receipt) return null;

  const handleClose = () => {
    onClose();
    navigate("/");
  }

  return (
    <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-40">
      <div className="bg-white rounded-lg shadow-lg p-6 w-80">
        <h2 className="text-xl font-bold mb-4 text-center text-green-600">
          Checkout Successful 🎉
        </h2>

        <p>Total: ₹{receipt.total}</p>
        <p>Date: {new Date(receipt.timestamp).toLocaleString()}</p>

        <button
          onClick={handleClose}
          className="mt-4 w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition"
        >
          Close
        </button>
      </div>
    </div>
  );
};

export default ReceiptModal;
