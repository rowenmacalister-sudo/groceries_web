"use client";
import { useShop } from "../../context/ShopContext";
import Image from "next/image";

export default function WishlistPage() {
  const { wishlist, removeFromWishlist, placeOrder } = useShop();

  const formatRupiah = (number) => {
    return new Intl.NumberFormat("id-ID", {
      style: "currency",
      currency: "IDR",
      maximumFractionDigits: 0,
    }).format(number);
  };

  if (wishlist.length === 0) {
    return <div className="text-center py-20 text-gray-400 text-xl font-bold">Your wishlist is empty ❤️</div>;
  }

  return (
    <div className="max-w-4xl mx-auto pb-20 px-4">
      <h1 className="text-3xl font-black mb-10 text-gray-900">MY WISHLIST</h1>
      <div className="grid gap-6">
        {wishlist.map((item) => (
          <div key={item.id} className="bg-white p-5 rounded-3xl shadow-sm border flex flex-col md:flex-row items-center gap-6 hover:shadow-lg transition">
            <div className="relative w-full md:w-40 h-32 flex-shrink-0">
              <Image src={item.image} alt={item.name} fill className="object-cover rounded-2xl" />
            </div>
            
            <div className="flex-1 text-center md:text-left">
              <h2 className="text-xl font-bold text-gray-800">{item.name}</h2>
              {/* Hanya menampilkan info jumlah */}
              <p className="text-sm text-gray-500 font-medium italic">
                Quantity: {item.quantity || 1} x {formatRupiah(item.price)}
              </p>
              <p className="text-blue-600 font-black text-lg">
                Total: {formatRupiah(item.price * (item.quantity || 1))}
              </p>
            </div>


            <div className="flex gap-3 w-full md:w-auto">
              <button onClick={() => placeOrder(item)} className="flex-1 bg-black text-white px-6 py-3 rounded-xl font-bold hover:bg-gray-800 transition">Order</button>
              <button onClick={() => removeFromWishlist(item.id)} className="flex-1 border-2 border-red-100 text-red-500 px-6 py-3 rounded-xl font-bold hover:bg-red-50 transition">Delete</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
