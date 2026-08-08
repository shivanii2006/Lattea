import React, { createContext, useContext, useState, useEffect } from 'react';

const CartContext = createContext();

export const useCart = () => useContext(CartContext);

export const CartProvider = ({ children }) => {
  const [cartItems, setCartItems] = useState([]);
  const [isCartOpen, setIsCartOpen] = useState(false);

  // Load cart from localStorage initially if it exists
  useEffect(() => {
    const savedCart = localStorage.getItem('lattea_cart');
    if (savedCart) {
      try {
        setCartItems(JSON.parse(savedCart));
      } catch (e) {
        console.error("Error loading cart from storage", e);
      }
    }
  }, []);

  // Save cart to localStorage on modifications
  const saveCart = (items) => {
    setCartItems(items);
    localStorage.setItem('lattea_cart', JSON.stringify(items));
  };

  const addToCart = (product) => {
    const existingIndex = cartItems.findIndex(item => item._id === product._id);
    if (existingIndex > -1) {
      const newItems = [...cartItems];
      newItems[existingIndex].quantity += 1;
      saveCart(newItems);
    } else {
      saveCart([...cartItems, { ...product, quantity: 1 }]);
    }
    // Open cart drawer when item is added for a premium interactive feel
    setIsCartOpen(true);
  };

  const removeFromCart = (productId) => {
    const newItems = cartItems.filter(item => item._id !== productId);
    saveCart(newItems);
  };

  const updateQuantity = (productId, delta) => {
    const newItems = cartItems.map(item => {
      if (item._id === productId) {
        const newQty = item.quantity + delta;
        return newQty > 0 ? { ...item, quantity: newQty } : null;
      }
      return item;
    }).filter(Boolean);
    saveCart(newItems);
  };

  const clearCart = () => {
    saveCart([]);
  };

  const cartCount = cartItems.reduce((acc, item) => acc + item.quantity, 0);
  const cartTotal = cartItems.reduce((acc, item) => acc + (item.price * item.quantity), 0);

  return (
    <CartContext.Provider value={{
      cartItems,
      isCartOpen,
      setIsCartOpen,
      addToCart,
      removeFromCart,
      updateQuantity,
      clearCart,
      cartCount,
      cartTotal
    }}>
      {children}
    </CartContext.Provider>
  );
};
