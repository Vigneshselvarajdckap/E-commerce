import { createContext, useContext, useEffect, useRef, useState } from "react";
import { doc, getDoc, setDoc } from "firebase/firestore";
import { db } from "../firebase";
import { useAuth } from "./AuthContext";

type CartItem = {
  id: string;
  name: string;
  price: number;
  image: string;
  quantity?: number;
};

type CartContextType = {
  cart: CartItem[];
  addToCart: (product: CartItem) => void;
  removeFromCart: (id: string) => void;
  increaseQty: (id: string) => void;
  decreaseQty: (id: string) => void;
  clearCart: () => void;
};

const CartContext = createContext<CartContextType | null>(null);

export const CartProvider = ({ children }: any) => {
  const { user, authLoading } = useAuth();

  const [cart, setCart] = useState<CartItem[]>([]);
  const [cartLoaded, setCartLoaded] = useState(false);

  const skipSaveRef = useRef(false);

  useEffect(() => {
    const fetchCart = async () => {
      if (authLoading) return;

      skipSaveRef.current = true;
      setCartLoaded(false);

      if (!user) {
        setCart([]);
        localStorage.removeItem("cart");
        setCartLoaded(false);
        return;
      }

      try {
        const cartRef = doc(db, "carts", user.uid);
        const cartSnap = await getDoc(cartRef);

        if (cartSnap.exists()) {
          const items = cartSnap.data().items || [];
          setCart(items);
          localStorage.setItem("cart", JSON.stringify(items));
        } else {
          setCart([]);
        }

        setCartLoaded(true);
      } catch (error) {
        console.error("Error fetching cart:", error);
      } finally {
        skipSaveRef.current = false;
      }
    };

    fetchCart();
  }, [user, authLoading]);

  useEffect(() => {
    const saveCart = async () => {
      if (!user || !cartLoaded || skipSaveRef.current) return;

      localStorage.setItem("cart", JSON.stringify(cart));

      await setDoc(doc(db, "carts", user.uid), {
        userId: user.uid,
        items: cart,
        updatedAt: new Date(),
      });
    };

    saveCart();
  }, [cart, user, cartLoaded]);

  const addToCart = (product: CartItem) => {
    setCart((prev) => {
      const existing = prev.find((item) => item.id === product.id);

      if (existing) {
        return prev.map((item) =>
          item.id === product.id
            ? { ...item, quantity: (item.quantity || 1) + 1 }
            : item
        );
      }

      return [...prev, { ...product, quantity: 1 }];
    });
  };

  const removeFromCart = (id: string) => {
    setCart((prev) => prev.filter((item) => item.id !== id));
  };

  const increaseQty = (id: string) => {
    setCart((prev) =>
      prev.map((item) =>
        item.id === id
          ? { ...item, quantity: (item.quantity || 1) + 1 }
          : item
      )
    );
  };

  const decreaseQty = (id: string) => {
    setCart((prev) =>
      prev.map((item) =>
        item.id === id
          ? { ...item, quantity: Math.max((item.quantity || 1) - 1, 1) }
          : item
      )
    );
  };

  const clearCart = () => {
    setCart([]);
  };

  return (
    <CartContext.Provider
      value={{
        cart,
        addToCart,
        removeFromCart,
        increaseQty,
        decreaseQty,
        clearCart,
      }}
    >
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => useContext(CartContext)!;