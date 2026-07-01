import { useParams } from "react-router-dom";
import products from "../data/products";
import { useCart } from "../context/CartContext";
import toast from "react-hot-toast";
import ReviewSection from "../components/ReviewSection";
import ProductCard from "../components/ProductCard";
import { useState } from "react";



const ProductDetails = () => {
  const { id } = useParams();
  const { addToCart } = useCart();

const product = products
  .map((item) => ({ ...item, id: String(item.id) }))
  .find((item) => item.id === id);
  

  if (!product) {
    return (
      <div className="bg-blacktext-white min-h-screen flex justify-center items-center text-2xl">
        Product Not Found
      </div>
    );
  }

  const [selectedImage, setSelectedImage] = useState(
    product.images?.[0] || product.image
  );

const relatedProducts = products
  .map((item) => ({ ...item, id: String(item.id) }))
  .filter(
    (item) =>
      item.category === product?.category &&
      item.id !== product?.id
  )
  .slice(0, 4);

  const handleAddToCart = () => {
    addToCart(product);
    toast.success("Product added to cart");
  };

  return (
    <div className="bg-blackmin-h-screen text-white px-6 py-16">
      <div className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-2 gap-12 items-center">

          {/* Left Side */}
          <div>
            {/* Main Image */}
            <div className="bg-[#171717] rounded-3xl p-4 border border-gray-800 overflow-hidden">
              <img
                src={selectedImage}
                alt={product.name}
                className="w-full h-[500px] object-cover rounded-2xl transition duration-500 hover:scale-110 cursor-zoom-in"
              />
            </div>

            {/* Thumbnail Gallery */}
            <div className="flex gap-4 mt-4">
              {(product.images || [product.image]).map((img, index) => (
                <img
                  key={index}
                  src={img}
                  onClick={() => setSelectedImage(img)}
                  className={`w-24 h-24 object-cover rounded-xl cursor-pointer border-2 transition ${
                    selectedImage === img
                      ? "border-white"
                      : "border-gray-700 hover:border-gray-400"
                  }`}
                />
              ))}
            </div>
          </div>

          {/* Right Side */}
          <div>
            <p className="text-gray-500 uppercase tracking-[4px] mb-3">
              Premium Product
            </p>

            <h1 className="text-5xl font-bold mb-6">{product.name}</h1>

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

        {/* Review Section */}
        <ReviewSection />

        {/* Related Products */}
        <div className="mt-20">
          <h2 className="text-4xl font-bold mb-8">Related Products</h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {relatedProducts.map((item) => (
              <ProductCard key={item.id} product={item} />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetails;