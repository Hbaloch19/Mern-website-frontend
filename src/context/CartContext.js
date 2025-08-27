import { createContext, useContext, useState, useEffect } from "react";
import api from "../services/api"; // 👈 backend se connect karne ke liye

const CartContext = createContext();

export function CartProvider({ children }) {
  const [cartItems, setCartItems] = useState([]);

  // 🟢 Backend se cart load karo jab app start ho
  useEffect(() => {
    const fetchCart = async () => {
      try {
        const { data } = await api.get("/cart");
        setCartItems(data);
      } catch (error) {
        console.error("Error loading cart:", error.message);
      }
    };
    fetchCart();
  }, []);

  // 🟢 Add to Cart (backend call)
  const addToCart = async (product) => {
    try {
      const { data } = await api.post("/cart", product);
      setCartItems(data);
    } catch (error) {
      console.error("Error adding to cart:", error.message);
    }
  };

  // 🟢 Remove from Cart (backend call)
  const removeFromCart = async (id) => {
    try {
      const { data } = await api.delete(`/cart/${id}`);
      setCartItems(data);
    } catch (error) {
      console.error("Error removing from cart:", error.message);
    }
  };

  return (
    <CartContext.Provider value={{ cartItems, addToCart, removeFromCart }}>
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  return useContext(CartContext);
}
