import { useCart } from "../context/CartContext";
import { useState } from "react";
import toast from "react-hot-toast";
import { useNavigate } from "react-router-dom";

const Cart = () => {
  const { cart, removeFromCart, increaseQty, decreaseQty } = useCart();
  const navigate = useNavigate();

  const [view, setView] = useState("grid");

  const total = cart.reduce(
    (sum, item) => sum + item.price * (item.quantity || 1),
    0
  );

  return (
    <div className="bg-black min-h-screen text-white px-6 py-12">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-4xl font-bold mb-6">Shopping Cart</h1>

        <div className="flex gap-4 mb-8">
          <button
            onClick={() => setView("grid")}
            className={`px-4 py-2 rounded-lg transition ${
              view === "grid"
                ? "bg-white text-black"
                : "bg-[#171717] text-white"
            }`}
          >
            Grid
          </button>

          <button
            onClick={() => setView("list")}
            className={`px-4 py-2 rounded-lg transition ${
              view === "list"
                ? "bg-white text-black"
                : "bg-[#171717] text-white"
            }`}
          >
            List
          </button>
        </div>

        {cart.length === 0 ? (
          <p className="text-gray-400 text-lg">Your cart is empty.</p>
        ) : (
          <>
            {view === "grid" ? (
              <div className="grid md:grid-cols-2 gap-6">
                {cart.map((item) => (
                  <div key={item.id} className="bg-[#171717] p-5 rounded-2xl">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-full h-52 object-cover rounded-xl"
                    />

                    <h2 className="text-xl font-semibold mt-4">{item.name}</h2>
                    <p className="text-gray-400 mt-2">₹ {item.price}</p>

                    <div className="flex items-center gap-4 mt-4">
                      <button
                        onClick={() => decreaseQty(item.id)}
                        className="bg-gray-700 px-3 py-1 rounded"
                      >
                        -
                      </button>

                      <span>{item.quantity}</span>

                      <button
                        onClick={() => increaseQty(item.id)}
                        className="bg-gray-700 px-3 py-1 rounded"
                      >
                        +
                      </button>
                    </div>

                    <button
                      onClick={() => {
                        removeFromCart(item.id);
                        toast.error("Product removed");
                      }}
                      className="mt-4 bg-red-500 px-4 py-2 rounded-lg"
                    >
                      Remove
                    </button>
                  </div>
                ))}
              </div>
            ) : (
              <div className="space-y-6">
                {cart.map((item) => (
                  <div
                    key={item.id}
                    className="bg-[#171717] p-5 rounded-2xl flex items-center justify-between gap-6"
                  >
                    <div className="flex items-center gap-6">
                      <img
                        src={item.image}
                        alt={item.name}
                        className="w-24 h-24 object-cover rounded-xl"
                      />

                      <div>
                        <h2 className="text-xl font-semibold">{item.name}</h2>
                        <p className="text-gray-400">₹ {item.price}</p>
                      </div>
                    </div>

                    <div className="flex items-center gap-4">
                      <button
                        onClick={() => decreaseQty(item.id)}
                        className="bg-gray-700 px-3 py-1 rounded"
                      >
                        -
                      </button>

                      <span>{item.quantity}</span>

                      <button
                        onClick={() => increaseQty(item.id)}
                        className="bg-gray-700 px-3 py-1 rounded"
                      >
                        +
                      </button>
                    </div>

                    <button
                      onClick={() => {
                        removeFromCart(item.id);
                        toast.error("Product removed");
                      }}
                      className="bg-red-500 px-4 py-2 rounded-lg"
                    >
                      Remove
                    </button>
                  </div>
                ))}
              </div>
            )}

            <div className="mt-10 bg-[#171717] p-6 rounded-2xl">
              <h2 className="text-2xl font-bold">Total: ₹ {total}</h2>

              <button
                onClick={() => navigate("/checkout")}
                className="mt-5 bg-white text-black px-8 py-3 rounded-xl font-semibold"
              >
                Checkout
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default Cart;