"use client";
import { createContext, useContext, useState, useEffect } from 'react';
import toast from 'react-hot-toast';

const ShopContext = createContext();

export function ShopProvider({ children }) {
  const [wishlist, setWishlist] = useState([]);
  const [history, setHistory] = useState([]);

  // Fungsi Tambah Wishlist
const addToWishlist = (product, qty = 1) => {
  // Pindahkan toast ke luar setWishlist
  toast.success(`${qty} ${product.name} ditambahkan! 👌`);

  setWishlist((prev) => {
    const existingItem = prev.find(item => item.id === product.id);
    if (existingItem) {
      return prev.map(item => 
        item.id === product.id 
          ? { ...item, quantity: (item.quantity || 1) + qty } 
          : item
      );
    }
    return [...prev, { ...product, quantity: qty }];
  });
};


  const updateQuantity = (id, amount) => {
  setWishlist((prev) =>
    prev.map((item) =>
      item.id === id
        ? { ...item, quantity: Math.max(1, (item.quantity || 1) + amount) }
        : item
    )
  );
};

  // Fungsi Hapus Wishlist
  const removeFromWishlist = (id) => {
    setWishlist(wishlist.filter(item => item.id !== id));
    toast.success("Removed from Wishlist");
  };

  // Fungsi Order
const placeOrder = (product) => {
  const qtyOrdered = product.quantity || 1;

  // 1. Simpan ke History (tetap sama)
  const newOrder = {
    ...product,
    quantity: qtyOrdered,
    date: new Date().toLocaleString(),
    orderId: Math.floor(100000 + Math.random() * 900000)
  };
  setHistory([newOrder, ...history]);

  // 2. LOGIKA BARU: Kurangi jumlah di wishlist, jangan langsung hapus
  setWishlist((prev) => {
    return prev
      .map((item) => {
        if (item.id === product.id) {
          // Kurangi quantity yang ada dengan yang diorder
          const remainingQty = (item.quantity || 1) - qtyOrdered;
          return { ...item, quantity: remainingQty };
        }
        return item;
      })
      // Hapus dari list HANYA jika sisa quantity 0 atau kurang
      .filter((item) => item.quantity > 0);
  });

  // TAMBAHKAN BARIS INI UNTUK NOTIFIKASI
  toast.success(`Order ${qtyOrdered}x ${product.name} Berhasil! 🍏`, {
    duration: 3000,
    position: 'top-center',
  });
};


  return (
    <ShopContext.Provider value={{ wishlist, history, addToWishlist, removeFromWishlist, placeOrder, updateQuantity }}>
      {children}
    </ShopContext.Provider>
  );
}

export const useShop = () => useContext(ShopContext);
