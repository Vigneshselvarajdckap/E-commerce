import { useCart } from "../context/CartContext";
import { useState } from "react";
import toast from "react-hot-toast";
import { useNavigate } from "react-router-dom";
import { useNotification } from "../context/NotificationContext";
import { addDoc, collection, serverTimestamp } from "firebase/firestore";
import { db } from "../firebase";
import { useAuth } from "../context/AuthContext";

import {
  FiUser,
  FiMail,
  FiMapPin,
  FiCreditCard,
  FiShoppingBag,
} from "react-icons/fi";

const Checkout = () => {
  const { cart } = useCart();
  const navigate = useNavigate();
  const { addNotification } = useNotification();
  const { user } = useAuth();

  const [coupon, setCoupon] = useState("");
  const [discount, setDiscount] = useState(0);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    address: "",
    payment: "COD",
  });

  const subtotal = cart.reduce(
    (sum, item) => sum + item.price * (item.quantity || 1),
    0
  );

  const delivery = 99;
  const total = subtotal + delivery - discount;

  const applyCoupon = () => {
    if (coupon === "SAVE10") {
      setDiscount(subtotal * 0.1);
      toast.success("10% discount applied");
      addNotification("Coupon applied successfully", "success");
    } else if (coupon === "FLAT500") {
      setDiscount(500);
      toast.success("₹500 discount applied");
      addNotification("Coupon applied successfully", "success");
    } else if (coupon === "FREESHIP") {
      setDiscount(99);
      toast.success("Free shipping applied");
      addNotification("Coupon applied successfully", "success");
    } else {
      setDiscount(0);
      toast.error("Invalid coupon");
      addNotification("Invalid coupon code", "warning");
    }
  };

  const applyCouponCode = (code: string) => {
    setCoupon(code);

    if (code === "SAVE10") {
      setDiscount(subtotal * 0.1);
      toast.success("10% discount applied");
    } else if (code === "FLAT500") {
      setDiscount(500);
      toast.success("₹500 discount applied");
    } else if (code === "FREESHIP") {
      setDiscount(99);
      toast.success("Free shipping applied");
    }

    addNotification("Coupon applied successfully", "success");
  };

  const handleSubmit = async () => {
    if (!formData.name || !formData.email || !formData.address) {
      toast.error("Please fill all fields");
      return;
    }

    if (!user) {
      toast.error("Please login to place order");
      navigate("/login");
      return;
    }

    if (cart.length === 0) {
      toast.error("Your cart is empty");
      return;
    }

    try {
      const newOrder = {
        userId: user.uid,
        customer: formData,
        items: cart,
        subtotal,
        delivery,
        discount,
        total,
        coupon,
        status: "Order Placed",
        date: new Date().toLocaleDateString(),
        createdAt: serverTimestamp(),
      };

      await addDoc(collection(db, "orders"), newOrder);

      toast.success("Order placed successfully");
      addNotification("Your order has been placed successfully", "success");

      navigate("/success");
    } catch (error: any) {
      toast.error(error.message || "Failed to place order");
    }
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
                className="w-full bg-black border border-gray-700 pl-12 p-4 rounded-xl outline-none focus:border-white transition"
                value={formData.name}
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
                className="w-full bg-black border border-gray-700 pl-12 p-4 rounded-xl outline-none focus:border-white transition"
                value={formData.email}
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
                className="w-full bg-black border border-gray-700 pl-12 p-4 rounded-xl outline-none focus:border-white transition"
                value={formData.address}
                onChange={(e) =>
                  setFormData({ ...formData, address: e.target.value })
                }
              />
            </div>

            <div className="relative">
              <FiCreditCard className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
              <select
                className="w-full bg-black border border-gray-700 pl-12 p-4 rounded-xl outline-none focus:border-white transition"
                value={formData.payment}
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
                <div>
                  <p>{item.name}</p>
                  <p className="text-gray-500 text-sm">
                    Qty: {item.quantity || 1}
                  </p>
                </div>
                <p>₹ {item.price * (item.quantity || 1)}</p>
              </div>
            ))}
          </div>

          {/* Coupon */}
          <div className="mt-6 mb-6">
            <h3 className="mb-3 font-semibold">Coupon Code</h3>

            <div className="flex gap-3 flex-wrap mb-4">
              {["SAVE10", "FLAT500", "FREESHIP"].map((code) => (
                <button
                  key={code}
                  onClick={() => applyCouponCode(code)}
                  className={`px-4 py-2 rounded-full border transition ${
                    coupon === code
                      ? "bg-white text-black border-white"
                      : "bg-black border-gray-700 hover:border-white"
                  }`}
                >
                  {code}
                </button>
              ))}
            </div>

            <div className="flex gap-3">
              <input
                type="text"
                placeholder="Enter coupon"
                value={coupon}
                onChange={(e) => setCoupon(e.target.value.toUpperCase())}
                className="flex-1 bg-black border border-gray-700 px-4 py-3 rounded-xl outline-none focus:border-white transition"
              />

              <button
                onClick={applyCoupon}
                className="bg-white text-black px-5 rounded-xl font-semibold"
              >
                Apply
              </button>
            </div>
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

            <div className="flex justify-between text-green-400">
              <span>Discount</span>
              <span>- ₹ {discount}</span>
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