import { FiCheckCircle } from "react-icons/fi";
import { useNavigate } from "react-router-dom";

const OrderSuccess = () => {
  const navigate = useNavigate();

  const orderId = Math.floor(Math.random() * 1000000);

  return (
    <div className="bg-blackmin-h-screen text-white flex justify-center items-center px-6">
      <div className="bg-[#171717] border border-gray-800 rounded-3xl p-12 text-center max-w-2xl w-full animate-pulse">

        <div className="flex justify-center mb-6">
          <FiCheckCircle size={90} className="text-green-400" />
        </div>

        <h1 className="text-5xl font-bold mb-4 text-green-400">
          Order Confirmed!
        </h1>

        <p className="text-gray-400 text-lg mb-4">
          Thank you for shopping with ShopSphere.
        </p>

        <p className="text-gray-500 mb-8">
          Order ID: #{orderId}
        </p>

        <button
          onClick={() => navigate("/")}
          className="bg-white text-black px-8 py-4 rounded-xl font-bold hover:bg-gray-200 transition"
        >
          Continue Shopping
        </button>
      </div>
    </div>
  );
};

export default OrderSuccess;