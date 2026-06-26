import { useWishlist } from "../context/WishlistContext";
import { FiX } from "react-icons/fi";
import { useCart } from "../context/CartContext";
import toast from "react-hot-toast";

const WishlistDrawer = ({ open, setOpen }: any) => {
    const { wishlist, removeFromWishlist } = useWishlist();
    const { addToCart } = useCart();

    const handleMoveToCart = (item: any) => {
        addToCart(item);
        removeFromWishlist(item.id);
        toast.success("Moved to cart");
    };
    return (
        <>
            {/* Overlay */}
            {open && (
                <div
                    className="fixed inset-0 bg-black/60 backdrop-blur-sm z-40"
                    onClick={() => setOpen(false)}
                />
            )}

            {/* Drawer */}
            <div
                className={`fixed top-0 right-0 h-full w-[420px] bg-[#111111] border-l border-gray-800 z-50 p-6 transition-transform duration-300 shadow-2xl ${open ? "translate-x-0" : "translate-x-full"
                    }`}
            >
                {/* Header */}
                <div className="flex justify-between items-center mb-8">
                    <div>
                        <h2 className="text-3xl font-bold text-white">Wishlist</h2>
                        <p className="text-gray-500 text-sm mt-1">
                            {wishlist.length} items saved
                        </p>
                    </div>

                    <button
                        onClick={() => setOpen(false)}
                        className="bg-[#1a1a1a] p-3 rounded-full hover:bg-red-500 transition"
                    >
                        <FiX size={20} className="text-white" />
                    </button>
                </div>

                {/* Content */}
                <div className="overflow-y-auto h-[85%] pr-2">
                    {wishlist.length === 0 ? (
                        <div className="h-full flex flex-col items-center justify-center text-center">
                            <h3 className="text-xl text-gray-400 mb-2">
                                Wishlist Empty ❤️
                            </h3>
                            <p className="text-gray-500">
                                Save products you love here.
                            </p>
                        </div>
                    ) : (
                        <div className="space-y-5">
                            {wishlist.map((item) => (
                                <div
                                    key={item.id}
                                    className="bg-[#171717] rounded-2xl p-4 border border-gray-800 hover:border-gray-600 transition"
                                >
                                    <img
                                        src={item.image}
                                        className="w-full h-40 object-cover rounded-xl"
                                        alt={item.name}
                                    />

                                    <h3 className="mt-4 text-lg font-semibold text-white">
                                        {item.name}
                                    </h3>

                                    <p className="text-gray-400 mt-2">
                                        ₹ {item.price}
                                    </p>
                                    <div className="grid grid-cols-2 gap-3 mt-4">
                                        <button
                                            onClick={() => handleMoveToCart(item)}
                                            className="bg-white text-black py-3 rounded-xl font-semibold hover:bg-gray-200 transition"
                                        >
                                            Add to Cart
                                        </button>

                                        <button
                                            onClick={() => removeFromWishlist(item.id)}
                                            className="bg-red-500 hover:bg-red-600 py-3 rounded-xl font-semibold transition"
                                        >
                                            Remove
                                        </button>
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}
                </div>
            </div>
        </>
    );
};

export default WishlistDrawer;