import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";
import { useWishlist } from "../context/WishlistContext";
import { FiShoppingCart, FiSearch, FiHeart } from "react-icons/fi";
import { useState } from "react";
import WishlistDrawer from "./WishlistDrawer";
import { useSearch } from "../context/SearchContext";

const Navbar = () => {
    const { cart } = useCart();
    const { wishlist } = useWishlist();
    const [wishlistOpen, setWishlistOpen] = useState(false);
    const { searchTerm, setSearchTerm } = useSearch();

    return (
        <>
            <nav className="bg-black text-white border-b border-gray-800 sticky top-0 z-40">
                <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">

                    {/* Logo */}
                    <Link to="/" className="text-2xl font-bold tracking-wider">
                        ShopSphere
                    </Link>

                    {/* Search */}
                    <div className="relative">
                        <FiSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />

                        <input
                            type="text"
                            placeholder="Search products..."
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            className="bg-[#171717] pl-10 pr-4 py-2 rounded-xl outline-none border border-gray-700 w-72 focus:border-white transition"
                        />
                    </div>

                    {/* Right Icons */}
                    <div className="flex items-center gap-6">

                        {/* Wishlist */}
                        <div className="relative cursor-pointer">
                            <FiHeart
                                size={26}
                                className="hover:text-red-400"
                                onClick={() => setWishlistOpen(true)}
                            />

                            <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs w-5 h-5 rounded-full flex items-center justify-center font-bold">
                                {wishlist.length}
                            </span>
                        </div>

                        {/* Cart */}
                        <div className="relative">
                            <Link to="/cart">
                                <FiShoppingCart size={28} className="hover:text-cyan-400" />
                            </Link>

                            <span className="absolute -top-2 -right-2 bg-cyan-500 text-black text-xs w-5 h-5 rounded-full flex items-center justify-center font-bold">
                                {cart.length}
                            </span>
                        </div>
                    </div>
                </div>
            </nav>

            <WishlistDrawer
                open={wishlistOpen}
                setOpen={setWishlistOpen}
            />
        </>
    );
};

export default Navbar;