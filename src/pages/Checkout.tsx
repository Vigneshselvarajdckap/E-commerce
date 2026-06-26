import { useCart } from "../context/CartContext";
import { useState } from "react";
import toast from "react-hot-toast";
import {
  FiUser,
  FiMail,
  FiMapPin,
  FiCreditCard,
  FiShoppingBag,
} from "react-icons/fi";

const Checkout = () => {
  const { cart } = useCart();

  const subtotal = cart.reduce(
    (sum, item) => sum + item.price * (item.quantity || 1),
    0
  );

  const delivery = 99;
  const total = subtotal + delivery;

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    address: "",
    payment: "COD",
  });

  const handleSubmit = () => {
    if (!formData.name || !formData.email || !formData.address) {
      toast.error("Please fill all fields");
      return;
    }

    toast.success("Order placed successfully");
  };

  return (
    <div className="bg-black min-h-screen text-white px-6 py-12">
      <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-10">
        
        {/* Left */}
        <div className="bg-[#171717] border border-gray-800 p-8 rounded-3xl shadow-xl">
          <h1 className="text-4xl font-bold mb-8">Checkout</h1>

          <div className="space-y-5">
            <div className="relative">
              <FiUser className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
              <input
                type="text"
                placeholder="Full Name"
                className="w-full bg-black border border-gray-700 pl-12 p-4 rounded-xl"
                onChange={(e) =>
                  setFormData({ ...formData, name: e.target.value })
                }
              />
            </div>

            <div className="relative">
              <FiMail className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
              <input
                type="email"
                placeholder="Email"
                className="w-full bg-black border border-gray-700 pl-12 p-4 rounded-xl"
                onChange={(e) =>
                  setFormData({ ...formData, email: e.target.value })
                }
              />
            </div>

            <div className="relative">
              <FiMapPin className="absolute left-4 top-5 text-gray-400" />
              <textarea
                placeholder="Address"
                rows={4}
                className="w-full bg-black border border-gray-700 pl-12 p-4 rounded-xl"
                onChange={(e) =>
                  setFormData({ ...formData, address: e.target.value })
                }
              />
            </div>

            <div className="relative">
              <FiCreditCard className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
              <select
                className="w-full bg-black border border-gray-700 pl-12 p-4 rounded-xl"
                onChange={(e) =>
                  setFormData({ ...formData, payment: e.target.value })
                }
              >
                <option>COD</option>
                <option>UPI</option>
                <option>Card</option>
              </select>
            </div>
          </div>
        </div>

        {/* Right */}
        <div className="bg-[#171717] border border-gray-800 p-8 rounded-3xl h-fit shadow-xl">
          <div className="flex items-center gap-3 mb-8">
            <FiShoppingBag size={24} />
            <h2 className="text-3xl font-bold">Order Summary</h2>
          </div>

          <div className="space-y-4">
            {cart.map((item) => (
              <div
                key={item.id}
                className="flex justify-between border-b border-gray-800 pb-3"
              >
                <p>{item.name}</p>
                <p>₹ {item.price}</p>
              </div>
            ))}
          </div>

          <div className="mt-8 space-y-3 text-gray-300">
            <div className="flex justify-between">
              <span>Subtotal</span>
              <span>₹ {subtotal}</span>
            </div>

            <div className="flex justify-between">
              <span>Delivery Fee</span>
              <span>₹ {delivery}</span>
            </div>
          </div>

          <div className="border-t border-gray-700 pt-5 mt-6">
            <div className="flex justify-between text-2xl font-bold">
              <span>Total</span>
              <span>₹ {total}</span>
            </div>
          </div>

          <button
            onClick={handleSubmit}
            className="w-full mt-8 bg-white text-black py-4 rounded-xl font-bold hover:bg-gray-200 transition"
          >
            Place Order
          </button>
        </div>
      </div>
    </div>
  );
};

export default Checkout;