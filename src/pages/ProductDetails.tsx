import { useParams } from "react-router-dom";
import products from "../data/products";
import { useCart } from "../context/CartContext";
import toast from "react-hot-toast";

const ProductDetails = () => {
  const { id } = useParams();
  const { addToCart } = useCart();

  const product = products.find((item) => item.id === Number(id));

  if (!product) {
    return (
      <div className="bg-black text-white min-h-screen flex justify-center items-center text-2xl">
        Product Not Found
      </div>
    );
  }

  const handleAddToCart = () => {
    addToCart(product);
    toast.success("Product added to cart");
  };

  return (
    <div className="bg-black min-h-screen text-white px-6 py-16">
      <div className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          
          {/* Left Side */}
          <div className="bg-[#171717] rounded-3xl p-4 border border-gray-800">
            <img
              src={product.image}
              alt={product.name}
              className="w-full h-[500px] object-cover rounded-2xl"
            />
          </div>

          {/* Right Side */}
          <div>
            <p className="text-gray-500 uppercase tracking-[4px] mb-3">
              Premium Product
            </p>

            <h1 className="text-5xl font-bold mb-6">
              {product.name}
            </h1>

            <p className="text-3xl text-gray-300 mb-6">
              ₹ {product.price}
            </p>

            <p className="text-gray-500 leading-8 mb-8">
              Experience premium quality and modern design with this product.
              Crafted for durability, comfort, and style. Perfect for daily use
              with excellent finishing and top-class materials.
            </p>

            <div className="flex gap-4">
              <button
                onClick={handleAddToCart}
                className="bg-white text-black px-8 py-4 rounded-xl font-semibold hover:bg-gray-200 transition"
              >
                Add to Cart
              </button>

              <button className="border border-gray-600 px-8 py-4 rounded-xl hover:border-white transition">
                Buy Now
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetails;