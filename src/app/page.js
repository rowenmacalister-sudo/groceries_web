"use client";
import { useState } from "react";
import Image from "next/image";

import { useShop } from "../context/ShopContext";

// 1. DATA PRODUK LANGSUNG DI DALAM PAGE.JS
const PRODUCTS = [
  { id: 1, name: "MacBook Air M3", price: 18499000, category: "Ultrabook", image: "/produk/MacBook Air M3.avif", desc: "Chip M3 terbaru, layar Liquid Retina 13.6 inci, baterai tahan 18 jam." },
  { id: 2, name: "ASUS ROG Zephyrus G14", price: 28999000, category: "Gaming", image: "/produk/ROG.png", desc: "Ryzen 9 dengan RTX 4060. Laptop gaming 14 inci paling powerful." },
  { id: 3, name: "Lenovo Legion Slim 5", price: 19500000, category: "Gaming", image: "/produk/legion.png", desc: "Ryzen 7 dan RTX 4050. Keseimbangan sempurna untuk kerja dan main game." },
  { id: 4, name: "HP Victus 15", price: 11200000, category: "Gaming", image: "/produk/HP.png", desc: "Laptop gaming terjangkau dengan Intel Core i5 Gen 13 dan performa GTX." },
  { id: 5, name: "Dell XPS 13 Plus", price: 25400000, category: "Ultrabook", image: "/produk/Dell.png", desc: "Desain futuristik dengan layar tanpa bingkai dan bar sentuh kapasitif." },
  { id: 6, name: "Acer Swift Go 14", price: 12499000, category: "Daily", image: "/produk/acer.png", desc: "Tipis dan ringan dengan layar OLED untuk akurasi warna yang memukau." },
  { id: 7, name: "MSI Cyborg 15", price: 13900000, category: "Gaming", image: "/produk/MSI.png", desc: "Desain elemen transparan dengan grafik Intel i7 dan RTX seri 40." },
  { id: 8, name: "Axioo Pongo 725", price: 9999000, category: "Local Gaming", image: "/produk/AXIO.png", desc: "Laptop gaming kebanggaan Indonesia dengan rasio performa-harga terbaik." },
];

export default function HomePage() {
  const { addToWishlist, placeOrder } = useShop();
  const [selected, setSelected] = useState(null);
  const [quantity, setQuantity] = useState(1);

  // Fungsi untuk format Rupiah
  const formatRupiah = (number) => {
    return new Intl.NumberFormat("id-ID", {
      style: "currency",
      currency: "IDR",
      maximumFractionDigits: 0,
    }).format(number);
  };

  return (
    <main className="min-h-screen bg-gray-50 pb-20">
      <header className="py-10 text-center">
        <h1 className="text-4xl font-extrabold text-gray-900 tracking-tight">LAPTOP CATALOG</h1>
        <p className="text-gray-500 mt-2">Find the best laptop for your needs</p>
      </header>

      {/* GRID 10 PRODUK */}
      <div className="grid grid-cols-2 md:grid-cols-5 gap-6">
        {PRODUCTS.map((product) => (
          <div 
            key={product.id} 
            onClick={() => setSelected(product)}
            className="group bg-white border border-gray-200 rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all cursor-pointer"
          >
            <div className="relative h-44 w-full">
              {/* Gambar Lokal: pastikan ada di public/produk/ */}
              
              <Image 
                src={product.image} 
                alt={product.name} 
                fill
                className="object-contain group-hover:scale-105 transition duration-300" 
              />
            </div>
            <div className="p-4">
              <span className="text-[10px] font-bold text-blue-600 uppercase tracking-widest">{product.category}</span>
              <h3 className="font-bold text-gray-800 truncate mt-1">{product.name}</h3>
              <p className="text-blue-700 font-black mt-2">{formatRupiah(product.price)}</p>
            </div>
          </div>
        ))}
      </div>

{/* MODAL DETAIL PRODUK */}
{selected && (
  <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4 z-50 text-black">
    <div className="bg-white p-6 md:p-8 rounded-3xl max-w-md w-full relative shadow-2xl">
      <button 
        onClick={() => { setSelected(null); setQuantity(1); }} 
        className="absolute top-4 right-4 text-2xl font-light"
      >✕</button>

      {/* Konten Produk */}
      <div className="relative h-56 w-full rounded-2xl overflow-hidden mb-6 border">
        <Image src={selected.image} alt={selected.name} fill className="object-contain p-4" />
      </div>

      <h2 className="text-2xl font-black">{selected.name}</h2>
      <p className="text-xl font-bold text-blue-600">{formatRupiah(selected.price)}</p>

      {/* INPUT KUANTITAS */}
      <div className="mt-6 flex items-center justify-between bg-gray-100 p-3 rounded-2xl border">
        <span className="font-bold ml-2">Jumlah:</span>
        <div className="flex items-center gap-4">
          <button 
            onClick={() => setQuantity(Math.max(1, quantity - 1))}
            className="w-10 h-10 bg-white rounded-xl shadow font-bold hover:bg-gray-50"
          >−</button>
          <span className="text-lg font-black">{quantity}</span>
          <button 
            onClick={() => setQuantity(quantity + 1)}
            className="w-10 h-10 bg-white rounded-xl shadow font-bold hover:bg-gray-50"
          >+</button>
        </div>
      </div>
      
      {/* AREA TOMBOL AKSI */}
      <div className="mt-8 flex flex-col gap-3">
        {/* TOMBOL ORDER NOW (Kembali ditambahkan) */}
        <button 
          onClick={() => { 
            // Kita kirim objek produk beserta quantity-nya
            placeOrder({ ...selected, quantity }); 
            setSelected(null); 
            setQuantity(1); 
          }} 
          className="w-full bg-black text-white py-4 rounded-xl font-bold hover:bg-gray-800 transition active:scale-95 shadow-lg"
        >
          ORDER NOW ({quantity})
        </button>

        {/* TOMBOL ADD TO WISHLIST */}
        <button 
          onClick={() => { 
            addToWishlist(selected, quantity); 
            setSelected(null); 
            setQuantity(1); 
          }} 
          className="w-full border-2 border-gray-200 text-gray-800 py-4 rounded-xl font-bold hover:bg-gray-50 transition active:scale-95"
        >
          ❤ ADD TO WISHLIST
        </button>
      </div>
    </div>
  </div>
)}

    </main>
  );
}
