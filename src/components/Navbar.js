"use client";
import Link from "next/link";
import { useShop } from "../context/ShopContext";


import { ShoppingBasket, Heart, History } from "lucide-react";

export default function Navbar() {
  const { wishlist } = useShop();
  return (
    <nav className="bg-green-600 text-white p-4 sticky top-0 z-50 shadow-md">
      <div className="container mx-auto flex justify-between items-center">
        <Link href="/" className="text-xl font-bold flex items-center gap-2">
          <ShoppingBasket /> GROCERY SHOP
        </Link>
        <div className="flex gap-6 items-center">
          <Link href="/" className="hover:underline">Catalog</Link>
          <Link href="/wishlist" className="relative flex items-center gap-1 hover:underline">
            <Heart size={20} /> Wishlist
            {wishlist.length > 0 && (
              <span className="absolute -top-2 -right-3 bg-red-500 text-white text-[10px] w-5 h-5 rounded-full flex items-center justify-center font-bold">
                {wishlist.length}
              </span>
            )}
          </Link>
          <Link href="/history" className="flex items-center gap-1 hover:underline">
            <History size={20} /> History
          </Link>
        </div>
      </div>
    </nav>
  );
}
