import { useCart } from "../context/CartContext";
import toast from "react-hot-toast";
import { useNavigate } from "react-router-dom";
import { FiHeart, FiEye } from "react-icons/fi";
import { useWishlist } from "../context/WishlistContext";
import { useNotification } from "../context/NotificationContext";

type Product = {
  id: string;
  name: string;
  price: number;
  category: string;
  badge?: string;
  image: string;
  images?: string[];
  stock?: number;
};

type Props = {
  product: Product;
  onQuickView?: (product: Product) => void;
};

const ProductCard = ({
  product,
  onQuickView,
}: Props) => {
  const { addToCart } = useCart();
  const { wishlist, addToWishlist } = useWishlist();
  const navigate = useNavigate();
  const { addNotification } = useNotification();

  const isWishlisted = wishlist.some((item) => item.id === product.id);

  const handleAddToCart = () => {
    addToCart(product);
    toast.success("Product added to cart");
    addNotification(`${product.name} added to cart`, "success");
  };
  return (
    <div className="relative bg-[#171717] rounded-2xl border border-gray-800 hover:scale-105 hover:border-gray-600 transition duration-300">

      <button
        onClick={() => addToWishlist(product)}
        className={`absolute top-4 right-4 z-10 p-3 rounded-full ${isWishlisted
            ? "bg-red-500 text-white"
            : "bg-black/70 text-white"
          }`}
      >
        <FiHeart size={20} />
      </button>

      <button
       onClick={() => onQuickView?.(product)}
        className="absolute top-4 left-4 z-10 bg-black/70 p-3 rounded-full text-white"
      >
        <FiEye size={20} />
      </button>

      <img
        onClick={() => navigate(`/product/${product.id}`)}
        src={product.image}
        alt={product.name}
        className="w-full h-64 object-cover cursor-pointer rounded-t-2xl"
      />

      <div className="p-5">
        <h3 className="text-xl font-semibold">{product.name}</h3>
        <p className="text-gray-400 mt-2">₹ {product.price}</p>

        <button
          onClick={handleAddToCart}
          className="w-full mt-4 bg-white text-black py-3 rounded-xl font-semibold"
        >
          Add to Cart
        </button>
      </div>
    </div>
  );
};

export default ProductCard;