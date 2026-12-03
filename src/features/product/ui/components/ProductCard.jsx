import React from 'react'
import { Star, Plus, Minus, ShoppingCart, Check } from 'lucide-react'
import { useDispatch, useSelector } from "react-redux";
import { addToCart } from '../../../cart/state/cartSlice';

const ProductCard = ({ product }) => {
  const {
    title,
    brand,
    price,
    discountPercentage,
    rating,
    thumbnail,
    images,
    stock,
    availabilityStatus
  } = product;

  const image = thumbnail || images?.[0];
  const dispatch = useDispatch();

  // Get cart items from Redux
  const cartItems = useSelector((state) => state.cart.cartItems);

  // Check whether product already exists in cart
  const isAdded = cartItems.some((item) => item.id === product.id);

  const handleAddToCart = () => {
    dispatch(addToCart(product));
  };

  return (
    <div className="w-full overflow-hidden rounded-xl border border-gray-100 bg-white shadow-sm transition hover:shadow-md">

      {/* Image */}
      <div className="relative flex h-56 w-full items-center justify-center bg-orange-50/50 p-4">
        <img
          src={image}
          alt={title}
          className="h-full w-full object-contain mix-blend-multiply"
        />

        <span className="absolute right-3 top-3 rounded-full bg-green-100 px-2.5 py-1 text-[10px] font-semibold text-green-700">
          {availabilityStatus}
        </span>
      </div>

      {/* Body */}
      <div className="space-y-2 p-4">

        <p className="text-xs font-bold uppercase tracking-wide text-orange-500">
          {brand}
        </p>

        <h3 className="line-clamp-1 text-sm font-bold text-gray-800">
          {title}
        </h3>

        {/* Rating */}
        <div className="flex items-center gap-1">
          <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />
          <span className="text-xs font-medium text-gray-600">
            {rating}
          </span>
        </div>

        {/* Price */}
        <div className="flex items-center gap-2 pt-1">
          <span className="text-lg font-bold text-orange-500">
            ${price}
          </span>

          {discountPercentage > 0 && (
            <span className="text-xs font-medium text-gray-400">
              -{Math.round(discountPercentage)}%
            </span>
          )}
        </div>

        {stock < 10 && (
          <p className="text-[11px] font-medium text-red-500">
            Only {stock} left!
          </p>
        )}

        {/* Add to Cart */}
        {isAdded ? (
          <div className="flex w-full items-center justify-center gap-2 rounded-full bg-green-100 px-4 py-2.5 text-sm font-semibold text-green-700">
            <Check className="h-4 w-4" />
            Added to Cart
          </div>
        ) : (
          <button
            onClick={handleAddToCart}
            type="button"
            className="flex w-full items-center justify-center gap-2 rounded-full bg-orange-500 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-orange-600"
          >
            <ShoppingCart className="h-4 w-4" />
            Add to Cart
          </button>
        )}

      </div>
    </div>
  );
};

export default ProductCard;