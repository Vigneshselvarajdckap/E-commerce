import { createContext, useContext, useEffect, useRef, useState } from "react";
import { doc, getDoc, setDoc } from "firebase/firestore";
import { db } from "../firebase";
import { useAuth } from "./AuthContext";

type WishlistItem = {
  id: string;
  name: string;
  price: number;
  image: string;
  category?: string;
  badge?: string;
  images?: string[];
  stock?: number;
};

type WishlistContextType = {
  wishlist: WishlistItem[];
  addToWishlist: (product: WishlistItem) => void;
  removeFromWishlist: (id: string) => void;
  clearWishlist: () => void;
};

const WishlistContext = createContext<WishlistContextType | null>(null);

export const WishlistProvider = ({ children }: any) => {
  const { user, authLoading } = useAuth();

  const [wishlist, setWishlist] = useState<WishlistItem[]>([]);
  const [wishlistLoaded, setWishlistLoaded] = useState(false);

  const skipSaveRef = useRef(false);

  useEffect(() => {
    const fetchWishlist = async () => {
      if (authLoading) return;

      skipSaveRef.current = true;
      setWishlistLoaded(false);

      if (!user) {
        setWishlist([]);
        localStorage.removeItem("wishlist");
        setWishlistLoaded(false);
        return;
      }

      try {
        const wishlistRef = doc(db, "wishlists", user.uid);
        const wishlistSnap = await getDoc(wishlistRef);

        if (wishlistSnap.exists()) {
          const items = wishlistSnap.data().items || [];
          setWishlist(items);
          localStorage.setItem("wishlist", JSON.stringify(items));
        } else {
          setWishlist([]);
        }

        setWishlistLoaded(true);
      } catch (error) {
        console.error("Error fetching wishlist:", error);
      } finally {
        skipSaveRef.current = false;
      }
    };

    fetchWishlist();
  }, [user, authLoading]);

  useEffect(() => {
    const saveWishlist = async () => {
      if (!user || !wishlistLoaded || skipSaveRef.current) return;

      localStorage.setItem("wishlist", JSON.stringify(wishlist));

      await setDoc(doc(db, "wishlists", user.uid), {
        userId: user.uid,
        items: wishlist,
        updatedAt: new Date(),
      });
    };

    saveWishlist();
  }, [wishlist, user, wishlistLoaded]);

  const addToWishlist = (product: WishlistItem) => {
    setWishlist((prev) => {
      const exists = prev.some((item) => item.id === product.id);

      if (exists) return prev;

      return [...prev, product];
    });
  };

  const removeFromWishlist = (id: string) => {
    setWishlist((prev) => prev.filter((item) => item.id !== id));
  };

  const clearWishlist = () => {
    setWishlist([]);
  };

  return (
    <WishlistContext.Provider
      value={{
        wishlist,
        addToWishlist,
        removeFromWishlist,
        clearWishlist,
      }}
    >
      {children}
    </WishlistContext.Provider>
  );
};

export const useWishlist = () => useContext(WishlistContext)!;