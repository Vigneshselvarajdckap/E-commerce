import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";
import { useWishlist } from "../context/WishlistContext";
import { FiShoppingCart, FiSearch, FiHeart, FiMoon, FiSun, FiBell } from "react-icons/fi";
import { useState } from "react";
import WishlistDrawer from "./WishlistDrawer";
import { useSearch } from "../context/SearchContext";
import { useTheme } from "../context/ThemeContext";
import { useNotification } from "../context/NotificationContext";
import NotificationDrawer from "./NotificationDrawer";
import { useAuth } from "../context/AuthContext";


const Navbar = () => {
    const { cart } = useCart();
    const { wishlist } = useWishlist();
    const [wishlistOpen, setWishlistOpen] = useState(false);
    const { searchTerm, setSearchTerm } = useSearch();
    const { theme, toggleTheme } = useTheme();
    const { notifications } = useNotification();
    const [notificationOpen, setNotificationOpen] = useState(false);
    const { user, logout } = useAuth();

    return (
        <>
            <nav className="bg-[#000] border-b border-gray-800 sticky top-0 z-40">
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
                    <Link to="/orders">My Orders</Link><Link to="/admin" className="hover:text-gray-300">
                        Admin
                    </Link>
                    <Link to="/profile" className="hover:text-gray-300">
                        Profile
                    </Link>
                    <button
                        onClick={toggleTheme}
                        className="bg-[#171717] p-3 rounded-full border border-gray-700"
                    >
                        {theme === "dark" ? <FiSun /> : <FiMoon />}
                    </button>
                    {/* Right Icons */}
                    {user ? (
                        <div className="flex items-center gap-3">
                            <span className="text-sm text-gray-400">
                                {user.email}
                            </span>

                            <button
                                onClick={logout}
                                className="bg-white text-black px-4 py-2 rounded-xl font-semibold"
                            >
                                Logout
                            </button>
                        </div>
                    ) : (
                        <Link
                            to="/login"
                            className="bg-white text-black px-4 py-2 rounded-xl font-semibold"
                        >
                            Login
                        </Link>
                    )}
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
                        <div className="relative cursor-pointer">
                            <FiBell
                                size={26}
                                onClick={() => setNotificationOpen(true)}
                                className="hover:text-yellow-400 transition"
                            />

                            {notifications.length > 0 && (
                                <span className="absolute -top-2 -right-2 bg-yellow-400 text-black text-xs w-5 h-5 rounded-full flex items-center justify-center font-bold">
                                    {notifications.length}
                                </span>
                            )}
                        </div>
                    </div>
                </div>
            </nav>

            <WishlistDrawer
                open={wishlistOpen}
                setOpen={setWishlistOpen}
            />
            <NotificationDrawer
                open={notificationOpen}
                setOpen={setNotificationOpen}
            />
        </>

    );

};

export default Navbar;