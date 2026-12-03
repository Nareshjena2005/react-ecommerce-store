import React from 'react'
import { useDispatch, useSelector } from "react-redux";
import { ShoppingCart, Trash2, ArrowRight, Minus, Plus } from 'lucide-react';
import { 
  increaseQuantity,
  decreaseQuantity,
  removeFromCart,
} from '../../state/cartSlice';

const CartPage = () => {
  const dispatch = useDispatch();

  // Read cart items from Redux store
  const cartItems = useSelector((state) => state.cart.cartItems);

  // Calculate total price
  const totalPrice = cartItems.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  // Empty cart UI
  if (cartItems.length === 0) {
    return (
      <div className="mx-auto flex min-h-[60vh] max-w-lg flex-col items-center justify-center px-4 text-center">
        <div className="mb-6 flex h-24 w-24 items-center justify-center rounded-full bg-orange-50 text-orange-500">
          <ShoppingCart className="h-12 w-12" />
        </div>
        <h1 className="text-2xl font-extrabold text-gray-900">Your Cart is Empty!</h1>
        <p className="mt-2 mb-8 text-gray-500">Looks like you haven't added anything to your cart yet.</p>
        <button 
          onClick={() => window.history.back()} // Ya navigate('/main') use kar sakte ho
          className="rounded-full bg-gradient-to-r from-orange-500 to-amber-500 px-8 py-3 font-semibold text-white shadow-md transition hover:scale-105 hover:from-orange-600 hover:to-amber-600"
        >
          Start Shopping
        </button>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-5xl px-4 py-8">
      
      {/* Page Header */}
      <div className="mb-8 flex items-center justify-between border-b border-gray-200 pb-4">
        <div>
          <h1 className="text-2xl font-extrabold text-gray-900 sm:text-3xl">Shopping Cart</h1>
          <p className="mt-1 text-sm text-gray-500">You have {cartItems.length} items in your cart.</p>
        </div>
        <button
          className="flex items-center gap-1.5 text-sm font-semibold text-red-500 hover:text-red-600 transition"
        >
          <Trash2 className="h-4 w-4" /> Clear Cart
        </button>
      </div>

      <div className="grid gap-8 lg:grid-cols-3">
        
        {/* Cart Products List */}
        <div className="lg:col-span-2 space-y-4">
          {cartItems.map((item) => (
            <div
              key={item.id}
              className="flex flex-col sm:flex-row items-center gap-5 rounded-2xl border border-gray-200 bg-white p-4 shadow-sm transition hover:shadow-md"
            >
              {/* Product Image */}
              <div className="h-24 w-24 shrink-0 overflow-hidden rounded-xl bg-orange-50 border border-gray-100 p-2">
                <img
                  src={item.thumbnail}
                  alt={item.title}
                  className="h-full w-full object-contain mix-blend-multiply"
                />
              </div>

              {/* Product Details */}
              <div className="flex flex-1 flex-col sm:flex-row sm:items-center sm:justify-between w-full">
                <div>
                  <h2 className="line-clamp-1 text-base font-bold text-gray-800">{item.title}</h2>
                  <p className="mt-1 text-sm font-semibold text-orange-500">${item.price}</p>
                </div>

                {/* Quantity & Actions */}
                <div className="mt-4 flex items-center justify-between sm:justify-end sm:gap-6 sm:mt-0">
                  
                  {/* Quantity Selector */}
                  <div className="flex items-center rounded-full border border-gray-200 bg-gray-50 p-1">
                    <button
                      onClick={() => dispatch(decreaseQuantity(item.id))}
                      className="flex h-7 w-7 items-center justify-center rounded-full bg-white text-gray-600 shadow-sm transition hover:bg-gray-100"
                    >
                      <Minus className="h-3 w-3" />
                    </button>
                    <span className="w-8 text-center text-sm font-bold text-gray-800">{item.quantity}</span>
                    <button
                      onClick={() => dispatch(increaseQuantity(item.id))}
                      className="flex h-7 w-7 items-center justify-center rounded-full bg-white text-gray-600 shadow-sm transition hover:bg-gray-100"
                    >
                      <Plus className="h-3 w-3" />
                    </button>
                  </div>

                  {/* Remove Button */}
                  <button
                    onClick={() => dispatch(removeFromCart(item.id))}
                    className="text-xs font-semibold text-red-500 hover:text-red-700 hover:underline"
                  >
                    Remove
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Order Summary (Right Side) */}
        <div className="lg:col-span-1">
          <div className="sticky top-24 rounded-2xl border border-gray-200 bg-white p-6 shadow-sm">
            <h2 className="mb-4 text-lg font-bold text-gray-800">Order Summary</h2>
            
            <div className="space-y-3 border-b border-gray-100 pb-4 text-sm text-gray-600">
              <div className="flex justify-between">
                <span>Subtotal</span>
                <span className="font-medium text-gray-900">${totalPrice.toFixed(2)}</span>
              </div>
              <div className="flex justify-between">
                <span>Shipping</span>
                <span className="text-green-500 font-medium">Free</span>
              </div>
            </div>

            <div className="mt-4 flex justify-between mb-6">
              <span className="text-base font-bold text-gray-900">Total</span>
              <span className="text-xl font-extrabold text-orange-500">${totalPrice.toFixed(2)}</span>
            </div>

            <button className="flex w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-orange-500 to-amber-500 px-6 py-3.5 text-sm font-bold text-white shadow-md transition hover:from-orange-600 hover:to-amber-600 active:scale-95">
              Proceed to Checkout <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>

      </div>
    </div>
  );
};

export default CartPage;

