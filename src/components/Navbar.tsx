import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";
import { useWishlist } from "../context/WishlistContext";
import {
    FiShoppingCart,
    FiSearch,
    FiHeart,
    FiMoon,
    FiSun,
    FiBell,
    FiMenu,
    FiX,
    FiUser,
    FiPackage,
    FiHome,
} from "react-icons/fi";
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
    const { searchTerm, setSearchTerm } = useSearch();
    const { theme, toggleTheme } = useTheme();
    const { notifications } = useNotification();
    const { user, logout, role } = useAuth();

    const [wishlistOpen, setWishlistOpen] = useState(false);
    const [notificationOpen, setNotificationOpen] = useState(false);
    const [menuOpen, setMenuOpen] = useState(false);

    const closeMenu = () => setMenuOpen(false);

    return (
        <>
            <nav className="bg-black/95 backdrop-blur-xl border-b border-gray-800 sticky top-0 z-40">
                <div className="max-w-7xl mx-auto px-4 md:px-6 py-4">
                    <div className="flex items-center justify-between gap-4">
                        <div className="flex items-center gap-3">
                            <button
                                onClick={() => setMenuOpen(true)}
                                className="lg:hidden w-10 h-10 bg-[#171717] border border-gray-700 rounded-xl flex items-center justify-center"
                            >
                                <FiMenu size={22} />
                            </button>

                            <Link to="/" className="text-xl md:text-2xl font-bold tracking-wider">
                                ShopSphere
                            </Link>
                        </div>

                        <div className="hidden lg:block relative flex-1 max-w-md">
                            <FiSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />

                            <input
                                type="text"
                                placeholder="Search products..."
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                                className="bg-[#171717] pl-10 pr-4 py-3 rounded-xl outline-none border border-gray-700 w-full focus:border-white transition"
                            />
                        </div>

                        <div className="hidden lg:flex items-center gap-6">
                            <Link to="/orders" className="hover:text-gray-300 transition">
                                My Orders
                            </Link>

                            {role === "admin" && (
                                <Link to="/admin" className="hover:text-gray-300 transition">
                                    Admin
                                </Link>
                            )}

                            <Link to="/profile" className="hover:text-gray-300 transition">
                                Profile
                            </Link>
                        </div>

                        <div className="flex items-center gap-4">
                            <div className="hidden">
                                <button
                                    onClick={toggleTheme}
                                    className="hidden sm:flex bg-[#171717] p-3 rounded-full border  border-gray-700 hover:border-white transition"
                                >
                                    {theme === "dark" ? <FiSun /> : <FiMoon />}
                                </button>
                            </div>

                            <div className="relative cursor-pointer">
                                <FiHeart
                                    size={24}
                                    className="hover:text-red-400 transition"
                                    onClick={() => setWishlistOpen(true)}
                                />

                                <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs w-5 h-5 rounded-full flex items-center justify-center font-bold">
                                    {wishlist.length}
                                </span>
                            </div>

                            <div className="relative">
                                <Link to="/cart">
                                    <FiShoppingCart size={25} className="hover:text-cyan-400 transition" />
                                </Link>

                                <span className="absolute -top-2 -right-2 bg-cyan-500 text-black text-xs w-5 h-5 rounded-full flex items-center justify-center font-bold">
                                    {cart.length}
                                </span>
                            </div>

                            <div className="relative cursor-pointer hidden sm:block">
                                <FiBell
                                    size={24}
                                    onClick={() => setNotificationOpen(true)}
                                    className="hover:text-yellow-400 transition"
                                />

                                {notifications.length > 0 && (
                                    <span className="absolute -top-2 -right-2 bg-yellow-400 text-black text-xs w-5 h-5 rounded-full flex items-center justify-center font-bold">
                                        {notifications.length}
                                    </span>
                                )}
                            </div>

                            {user ? (
                                <div className="hidden xl:flex items-center gap-3">
                                    <span className="text-sm text-gray-400 max-w-[160px] truncate">
                                        {user.email}
                                    </span>

                                    <button
                                        onClick={logout}
                                        className="bg-white text-black px-4 py-2 rounded-xl font-semibold hover:bg-gray-200 transition"
                                    >
                                        Logout
                                    </button>
                                </div>
                            ) : (
                                <Link
                                    to="/login"
                                    className="hidden sm:block bg-white text-black px-4 py-2 rounded-xl font-semibold hover:bg-gray-200 transition"
                                >
                                    Login
                                </Link>
                            )}
                        </div>
                    </div>

                    <div className="lg:hidden mt-4 relative">
                        <FiSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />

                        <input
                            type="text"
                            placeholder="Search products..."
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            className="bg-[#171717] pl-10 pr-4 py-3 rounded-xl outline-none border border-gray-700 w-full focus:border-white transition"
                        />
                    </div>
                </div>
            </nav>

            {menuOpen && (
                <div
                    className="fixed inset-0 bg-black/70 backdrop-blur-sm z-50 lg:hidden"
                    onClick={closeMenu}
                />
            )}

            <div
                className={`fixed top-0 left-0 h-screen w-80 max-w-[85%] bg-[#111111] border-r border-gray-800 z-[60] p-6 transition-transform duration-300 lg:hidden ${menuOpen ? "translate-x-0" : "-translate-x-full"
                    }`}
            >
                <div className="flex items-center justify-between mb-10">
                    <h2 className="text-2xl font-bold">ShopSphere</h2>

                    <button
                        onClick={closeMenu}
                        className="w-10 h-10 bg-black border border-gray-700 rounded-xl flex items-center justify-center"
                    >
                        <FiX size={22} />
                    </button>
                </div>

                <div className="space-y-4">
                    <Link
                        onClick={closeMenu}
                        to="/"
                        className="flex items-center gap-3 bg-black border border-gray-800 p-4 rounded-2xl"
                    >
                        <FiHome />
                        Home
                    </Link>

                    <Link
                        onClick={closeMenu}
                        to="/orders"
                        className="flex items-center gap-3 bg-black border border-gray-800 p-4 rounded-2xl"
                    >
                        <FiPackage />
                        My Orders
                    </Link>

                    <Link
                        onClick={closeMenu}
                        to="/profile"
                        className="flex items-center gap-3 bg-black border border-gray-800 p-4 rounded-2xl"
                    >
                        <FiUser />
                        Profile
                    </Link>

                    {role === "admin" && (
                        <Link
                            onClick={closeMenu}
                            to="/admin"
                            className="flex items-center gap-3 bg-black border border-gray-800 p-4 rounded-2xl"
                        >
                            <FiPackage />
                            Admin
                        </Link>
                    )}
                    <div className="hidden">
                        <button
                            onClick={toggleTheme}
                            className="hidden sm:flex bg-[#171717] p-3 rounded-full border  border-gray-700 hover:border-white transition"
                        >
                            {theme === "dark" ? <FiSun /> : <FiMoon />}
                        </button>
                    </div>

                    <button
                        onClick={() => {
                            setNotificationOpen(true);
                            closeMenu();
                        }}
                        className="w-full flex items-center gap-3 bg-black border border-gray-800 p-4 rounded-2xl"
                    >
                        <FiBell />
                        Notifications ({notifications.length})
                    </button>

                    {user ? (
                        <>
                            <div className="bg-black border border-gray-800 p-4 rounded-2xl">
                                <p className="text-gray-500 text-sm">Signed in as</p>
                                <p className="text-sm truncate mt-1">{user.email}</p>
                            </div>

                            <button
                                onClick={() => {
                                    logout();
                                    closeMenu();
                                }}
                                className="w-full bg-white text-black p-4 rounded-2xl font-bold"
                            >
                                Logout
                            </button>
                        </>
                    ) : (
                        <Link
                            onClick={closeMenu}
                            to="/login"
                            className="block text-center bg-white text-black p-4 rounded-2xl font-bold"
                        >
                            Login
                        </Link>
                    )}
                </div>
            </div>

            <WishlistDrawer open={wishlistOpen} setOpen={setWishlistOpen} />

            <NotificationDrawer
                open={notificationOpen}
                setOpen={setNotificationOpen}
            />
        </>
    );
};

export default Navbar;