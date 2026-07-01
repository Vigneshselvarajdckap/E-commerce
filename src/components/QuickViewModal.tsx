import { FiX, FiShoppingCart, FiZap } from "react-icons/fi";
import { useCart } from "../context/CartContext";
import { useState } from "react";
import toast from "react-hot-toast";

const QuickViewModal = ({ product, open, setOpen }: any) => {
  const { addToCart } = useCart();
  const [qty, setQty] = useState(1);

  if (!open || !product) return null;

  const handleAddToCart = () => {
    for (let i = 0; i < qty; i++) {
      addToCart(product);
    }
    toast.success(`${qty} item(s) added to cart`);
    setOpen(false);
  };

  return (
    <div className="fixed inset-0 z-[999] bg-black/80 backdrop-blur-sm flex justify-center items-center px-4">
      <div className="relative w-full max-w-5xl bg-[#111111] border border-gray-800 rounded-3xl overflow-hidden shadow-2xl animate-slideUp">

        {/* Close */}
        <button
          onClick={() => setOpen(false)}
          className="absolute top-5 right-5 z-20 bg-black/60 hover:bg-red-500 p-3 rounded-full transition"
        >
          <FiX size={20} />
        </button>

        <div className="grid md:grid-cols-2">
          {/* Left */}
          <div className="bg-blackp-6">
            <img
              src={product.image}
              alt={product.name}
              className="w-full h-[500px] object-cover rounded-2xl"
            />
          </div>

          {/* Right */}
          <div className="p-8 flex flex-col justify-center">
            <p className="uppercase text-sm tracking-[4px] text-gray-500 mb-3">
              Premium Product
            </p>

            <h2 className="text-4xl font-bold mb-4">{product.name}</h2>

            <p className="text-3xl font-bold text-gray-300 mb-6">
              ₹ {product.price}
            </p>

            <p className="text-gray-500 leading-8 mb-8">
              Crafted with premium materials and modern design.
              Perfect blend of luxury, durability and comfort.
            </p>

            {/* Qty */}
            <div className="flex items-center gap-4 mb-8">
              <span className="text-gray-400">Quantity:</span>

              <button
                onClick={() => qty > 1 && setQty(qty - 1)}
                className="bg-[#1c1c1c] px-4 py-2 rounded-lg"
              >
                -
              </button>

              <span className="text-xl font-bold">{qty}</span>

              <button
                onClick={() => setQty(qty + 1)}
                className="bg-[#1c1c1c] px-4 py-2 rounded-lg"
              >
                +
              </button>
            </div>

            {/* Buttons */}
            <div className="grid grid-cols-2 gap-4">
              <button
                onClick={handleAddToCart}
                className="flex items-center justify-center gap-2 bg-white text-black py-4 rounded-xl font-bold hover:scale-105 transition"
              >
                <FiShoppingCart />
                Add to Cart
              </button>

              <button className="flex items-center justify-center gap-2 border border-gray-600 py-4 rounded-xl font-bold hover:border-white transition">
                <FiZap />
                Buy Now
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default QuickViewModal;