import React, { createContext, useState } from 'react';
import { Alert } from 'react-native';

export const CartContext = createContext();

export const CartProvider = ({ children }) => {
  const [cartItems, setCartItems] = useState([]);

  const addToCart = (product, quantityToAdd = 1) => {
    // Cek apakah barang sudah ada di keranjang
    const existingItem = cartItems.find(item => item.id === product.id);
    
    if (existingItem) {
      // Jika ada, tambahkan kuantitas sesuai yang diinput
      setCartItems(cartItems.map(item => 
        item.id === product.id ? { ...item, quantity: item.quantity + quantityToAdd } : item
      ));
      Alert.alert('Berhasil', `${quantityToAdd} barang ditambahkan ke keranjang.`);
    } else {
      // Jika belum ada, masukkan barang baru dengan kuantitas yang diinput
      setCartItems([...cartItems, { ...product, quantity: quantityToAdd }]);
      Alert.alert('Berhasil', `${quantityToAdd} barang dimasukkan ke keranjang!`);
    }
  };

  const removeFromCart = (productId) => {
    setCartItems(cartItems.filter(item => item.id !== productId));
  };

  const clearCart = () => {
    setCartItems([]);
  };

  const getTotalPrice = () => {
    return cartItems.reduce((total, item) => total + (item.price * item.quantity), 0);
  };

  return (
    <CartContext.Provider value={{ cartItems, addToCart, removeFromCart, clearCart, getTotalPrice }}>
      {children}
    </CartContext.Provider>
  );
};
