import { useCart } from "../context/CartContext";
import toast from "react-hot-toast";
import { useNavigate } from "react-router-dom";
import { FiHeart } from "react-icons/fi";
import { useWishlist } from "../context/WishlistContext";

type Product = {
  id: number;
  name: string;
  price: number;
  image: string;
};

const ProductCard = ({ product }: { product: Product }) => {
  const { addToCart } = useCart();
  const { wishlist, addToWishlist } = useWishlist();
  const navigate = useNavigate();

  const isWishlisted = wishlist.some((item) => item.id === product.id);

  const handleAddToCart = () => {
    addToCart(product);
    toast.success("Product added to cart");
  };

  const handleWishlist = () => {
    addToWishlist(product);
    toast.success("Added to wishlist");
  };

  return (
    <div className="relative bg-[#171717] rounded-2xl overflow-hidden border border-gray-800 hover:scale-105 hover:border-gray-600 transition duration-300">
      
      {/* Wishlist Button */}
      <button
        onClick={handleWishlist}
        className={`absolute top-4 right-4 z-10 p-3 rounded-full transition duration-300 ${
          isWishlisted
            ? "bg-red-500 text-white shadow-lg shadow-red-500/40"
            : "bg-black/70 text-white hover:bg-red-500 hover:text-white"
        }`}
      >
        <FiHeart size={20} />
      </button>

      {/* Product Image */}
      <img
        onClick={() => navigate(`/product/${product.id}`)}
        src={product.image}
        alt={product.name}
        className="w-full h-64 object-cover cursor-pointer"
      />

      {/* Product Info */}
      <div className="p-5">
        <h3 className="text-xl font-semibold">{product.name}</h3>
        <p className="text-gray-400 mt-2">₹ {product.price}</p>

        <button
          onClick={handleAddToCart}
          className="w-full mt-4 bg-white text-black py-3 rounded-xl font-semibold hover:bg-gray-200 transition"
        >
          Add to Cart
        </button>
      </div>
    </div>
  );
};

export default ProductCard;