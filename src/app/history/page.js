"use client";
import { useShop } from "../../context/ShopContext";

export default function HistoryPage() {
  const { history } = useShop();

  const formatRupiah = (number) => {
    return new Intl.NumberFormat("id-ID", {
      style: "currency",
      currency: "IDR",
      maximumFractionDigits: 0,
    }).format(number);
  };

  if (history.length === 0) {
    return <div className="text-center py-20 text-gray-400 text-xl font-bold">Transaction history is empty 📦</div>;
  }

  return (
    <div className="max-w-3xl mx-auto pb-20 px-4">
      <h1 className="text-3xl font-black mb-10 text-gray-900 border-b pb-4 uppercase tracking-tight">Order History</h1>
      <div className="space-y-6">
        {history.map((order, index) => (
          <div key={index} className="bg-white p-6 rounded-2xl shadow-sm border-l-8 border-green-500 flex flex-col md:flex-row justify-between items-start md:items-center gap-4 hover:shadow-md transition">
            <div>
              <p className="text-[10px] text-gray-400 font-mono tracking-tighter uppercase mb-1">Order ID: #{order.orderId}</p>
              <h3 className="font-bold text-xl text-gray-800">{order.name}</h3>
              <p className="text-xs text-gray-400 font-medium italic mt-1">
                Purchased on {order.date}
              </p>
              {/* Tampilkan kuantitas di bawah nama */}
              <p className="text-sm text-gray-500 font-semibold bg-gray-50 inline-block px-2 py-1 rounded-lg mt-2">
                Qty: {order.quantity || 1} x {formatRupiah(order.price)}
              </p>
            </div>
            <div className="text-left md:text-right w-full md:w-auto border-t md:border-none pt-4 md:pt-0">
              {/* Total Harga Pesanan (Price * Quantity) */}
              <p className="text-2xl font-black text-blue-700">
                {formatRupiah(order.price * (order.quantity || 1))}
              </p>
              <span className="text-[10px] bg-green-100 text-green-700 px-3 py-1 rounded-full font-bold mt-2 inline-block uppercase tracking-wider">
                SUCCESSFUL
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
