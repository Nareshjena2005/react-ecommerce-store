import React from 'react'
import { Package, Truck, CheckCircle, Clock, ChevronRight, RotateCcw, MapPin } from 'lucide-react'

const OrderPage = () => {
  // Fake Data for UI purpose
  const fakeOrders = [
    {
      id: "ORD-7392",
      date: "Oct 24, 2026",
      status: "Delivered",
      total: 149.97,
      items: [
        { id: 1, name: "Essence Mascara Lash Princess", qty: 1, price: 9.99, image: "https://cdn.dummyjson.com/product-images/beauty/essence-mascara-lash-princess/thumbnail.webp" },
        { id: 2, name: "Red Lipstick", qty: 2, price: 12.99, image: "https://cdn.dummyjson.com/product-images/beauty/red-lipstick/thumbnail.webp" },
      ],
    },
    {
      id: "ORD-8104",
      date: "Nov 02, 2026",
      status: "Processing",
      total: 89.99,
      items: [
        { id: 3, name: "Eyeshadow Palette with Mirror", qty: 1, price: 19.99, image: "https://cdn.dummyjson.com/product-images/beauty/eyeshadow-palette-with-mirror/thumbnail.webp" },
      ],
    }
  ];

  return (
    <div className="mx-auto max-w-4xl px-4 py-8">
      
      {/* Page Header */}
      <div className="mb-8">
        <h1 className="text-2xl font-extrabold text-gray-900 sm:text-3xl">My Orders</h1>
        <p className="mt-2 text-sm text-gray-500">Check the status of your recent orders and manage returns.</p>
      </div>

      <div className="space-y-6">
        {fakeOrders.map((order) => (
          <div key={order.id} className="overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm transition hover:shadow-md">
            
            {/* Order Header */}
            <div className="flex flex-col gap-4 border-b border-gray-100 bg-gray-50/50 p-5 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex items-center gap-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-orange-100 text-orange-500">
                  <Package className="h-6 w-6" />
                </div>
                <div>
                  <p className="text-sm font-bold text-gray-800">{order.id}</p>
                  <p className="text-xs text-gray-500 flex items-center gap-1 mt-0.5">
                    <Clock className="h-3 w-3" /> Placed on {order.date}
                  </p>
                </div>
              </div>

              {/* Status Badge */}
              <div>
                {order.status === "Delivered" ? (
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-green-100 px-3 py-1 text-xs font-semibold text-green-700">
                    <CheckCircle className="h-3.5 w-3.5" /> Delivered
                  </span>
                ) : (
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-100 px-3 py-1 text-xs font-semibold text-amber-700">
                    <Truck className="h-3.5 w-3.5" /> Processing
                  </span>
                )}
              </div>
            </div>

            {/* Order Body (Items) */}
            <div className="divide-y divide-gray-100">
              {order.items.map((item) => (
                <div key={item.id} className="flex items-center gap-4 p-5">
                  <div className="h-16 w-16 shrink-0 overflow-hidden rounded-xl bg-orange-50 border border-gray-100">
                    <img src={item.image} alt={item.name} className="h-full w-full object-contain mix-blend-multiply" />
                  </div>
                  <div className="flex-1">
                    <h3 className="line-clamp-1 text-sm font-bold text-gray-800">{item.name}</h3>
                    <p className="mt-1 text-xs text-gray-500">Qty: {item.qty}</p>
                  </div>
                  <div className="text-sm font-semibold text-gray-900">
                    ${item.price}
                  </div>
                </div>
              ))}
            </div>

            {/* Order Footer */}
            <div className="flex flex-col gap-4 border-t border-gray-100 p-5 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <p className="text-xs text-gray-500">Total Amount</p>
                <p className="text-lg font-extrabold text-orange-500">${order.total.toFixed(2)}</p>
              </div>

              <div className="flex flex-wrap gap-3">
                <button className="flex items-center gap-2 rounded-full border border-gray-200 bg-white px-4 py-2 text-xs font-semibold text-gray-700 transition hover:bg-gray-50">
                  <RotateCcw className="h-4 w-4" /> Buy Again
                </button>
                <button className="flex items-center gap-2 rounded-full bg-orange-500 px-4 py-2 text-xs font-semibold text-white transition hover:bg-orange-600">
                  <MapPin className="h-4 w-4" /> Track Order
                </button>
              </div>
            </div>

          </div>
        ))}
      </div>

      {/* Load More / Pagination fake UI */}
      <div className="mt-10 flex justify-center">
        <button className="flex items-center gap-2 text-sm font-semibold text-orange-500 hover:text-orange-600">
          View Older Orders <ChevronRight className="h-4 w-4" />
        </button>
      </div>

    </div>
  )
}

export default OrderPage