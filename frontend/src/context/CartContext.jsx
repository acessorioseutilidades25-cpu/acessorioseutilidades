import React, { createContext, useContext, useState, useEffect } from 'react';

const CartContext = createContext();

export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
};

// Helper para gerar chave única considerando a variação de cor
const getCartItemKey = (product) => {
  return `${product.id}-${product.color || 'default'}`;
};

export const CartProvider = ({ children }) => {
  const [cart, setCart] = useState(() => {
    const savedCart = localStorage.getItem('cart');
    return savedCart ? JSON.parse(savedCart) : [];
  });

  const [isCartOpen, setIsCartOpen] = useState(false);

  useEffect(() => {
    localStorage.setItem('cart', JSON.stringify(cart));
  }, [cart]);

  const addToCart = (product, quantity = 1) => {
    const itemKey = getCartItemKey(product);
    
    setCart(prevCart => {
      const existingItem = prevCart.find(item => getCartItemKey(item) === itemKey);
      
      if (existingItem) {
        return prevCart.map(item =>
          getCartItemKey(item) === itemKey
            ? { ...item, quantity: item.quantity + quantity }
            : item
        );
      }
      
      return [...prevCart, { ...product, quantity, cartItemKey: itemKey }];
    });
  };

  const removeFromCart = (itemKey) => {
    setCart(prevCart => prevCart.filter(item => getCartItemKey(item) !== itemKey));
  };

  const updateQuantity = (itemKey, quantity) => {
    if (quantity <= 0) {
      removeFromCart(itemKey);
      return;
    }
    
    setCart(prevCart =>
      prevCart.map(item =>
        getCartItemKey(item) === itemKey ? { ...item, quantity } : item
      )
    );
  };

  const clearCart = () => {
    setCart([]);
  };

  const getCartTotal = () => {
    return cart.reduce((total, item) => total + item.price * item.quantity, 0);
  };

  const getCartCount = () => {
    return cart.reduce((count, item) => count + item.quantity, 0);
  };

  return (
    <CartContext.Provider
      value={{
        cart,
        addToCart,
        removeFromCart,
        updateQuantity,
        clearCart,
        getCartTotal,
        getCartCount,
        isCartOpen,
        setIsCartOpen,
        getCartItemKey
      }}
    >
      {children}
    </CartContext.Provider>
  );
};
