import React from 'react'
import { useDispatch, useSelector } from "react-redux";
import { 
    increaseQuantity,
  decreaseQuantity,
  removeFromCart,
} from '../../state/cartSlice';
const CartPage = () => {
  const dispatch = useDispatch();

  // Read cart items from Redux store
  const cartItems = useSelector(
    (state) => state.cart.cartItems
  );

  // Calculate total price
  const totalPrice = cartItems.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  // Empty cart UI
  if (cartItems.length === 0) {
    return (
      <div className="p-10 text-center">
        <h1 className="text-2xl font-bold">
          Your Cart is Empty!
        </h1>
        <p className="mt-2 text-gray-500">
          Add some products to your cart.
        </p>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-5xl p-6">
      <div className="mb-6 flex items-center justify-between">
        <h1 className="text-2xl font-bold">
          Shopping Cart
        </h1>

        <button
          onClick={() => dispatch(clearCart())}
          className="text-sm text-red-500"
        >
          Clear Cart
        </button>
      </div>

      {/* Cart Products */}
      <div className="space-y-4">
        {cartItems.map((item) => (
          <div
            key={item.id}
            className="flex items-center gap-5 rounded-lg border p-4"
          >
            <img
              src={item.thumbnail}
              alt={item.title}
              className="h-24 w-24 object-contain"
            />

            <div className="flex-1">
              <h2 className="font-semibold">
                {item.title}
              </h2>

              <p className="mt-1 text-gray-600">
                ${item.price}
              </p>

              {/* Quantity Controls */}
              <div className="mt-3 flex items-center gap-3">
                <button
                  onClick={() =>
                    dispatch(decreaseQuantity(item.id))
                  }
                  className="rounded border px-3 py-1"
                >
                  -
                </button>

                <span>{item.quantity}</span>
                <button
                  onClick={() =>
                    dispatch(increaseQuantity(item.id))
                  }
                  className="rounded border px-3 py-1"
                >
                  +
                </button>

                <button
                  onClick={() =>
                    dispatch(removeFromCart(item.id))
                  }
                  className="ml-3 text-red-500"
                >
                  Remove
                </button>
              </div>
            </div>

            {/* Product Subtotal */}
            <p className="font-bold">
              ${(item.price * item.quantity).toFixed(2)}
            </p>
          </div>
        ))}
      </div>

      {/* Cart Total */}
      <div className="mt-8 text-right">
        <h2 className="text-xl font-bold">
          Total: ${totalPrice.toFixed(2)}
        </h2>

        <button className="mt-4 rounded-lg bg-yellow-400 px-6 py-3 font-semibold">
          Proceed to Checkout
        </button>
      </div>
    </div>
  );
};

export default CartPage;


