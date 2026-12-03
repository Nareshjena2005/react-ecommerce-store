import React from 'react'
import {
  Home,
  Info,
  ShoppingBag,
  ShoppingCart,
  Package,
  LogOut,
} from 'lucide-react'
import { NavLink } from 'react-router-dom'
import { useDispatch } from 'react-redux'
import { removeUser } from '../../../features/auth/state/authSlice';

const Navbar = () => {
  let dispatch = useDispatch();
  return (
    <nav className="sticky top-0 z-50 bg-gradient-to-r from-orange-500 to-amber-500 shadow-lg">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3">

        {/* Logo (first) */}
        <div className="flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-full bg-white shadow-md">
            <span className="text-xl">👟</span>
          </div>
          <div className="leading-tight">
            <h1 className="text-xl font-extrabold tracking-wide text-white">
              Jaggi Footwear
            </h1>
            <p className="text-[10px] uppercase tracking-[0.2em] text-orange-100">
              Step in Style
            </p>
          </div>
        </div>

        {/* Nav links */}
        <div className="hidden items-center gap-1 md:flex">
          <NavLink
            to={"/main"}
            end
            className={({ isActive }) =>
              `flex cursor-pointer items-center gap-2 rounded-full px-4 py-2 text-sm font-medium ${isActive ? 'bg-white/15 text-white' : 'text-white/90 hover:bg-white/15 hover:text-white'
              }`}
          >
            <Home className="h-4 w-4" />
            Home
          </NavLink>
          <NavLink
            to={"/main/product"}
            className={({ isActive }) =>
              `flex cursor-pointer items-center gap-2 rounded-full px-4 py-2 text-sm font-medium ${isActive ? 'bg-white/15 text-white' : 'text-white/90 hover:bg-white/15 hover:text-white'
              }`}
          >
            <ShoppingBag className="h-4 w-4" />
            Shop
          </NavLink>
          <NavLink
            to={"/main/about"}
            className={({ isActive }) =>
              `flex cursor-pointer items-center gap-2 rounded-full px-4 py-2 text-sm font-medium ${isActive ? 'bg-white/15 text-white' : 'text-white/90 hover:bg-white/15 hover:text-white'
              }`}
          >
            <Info className="h-4 w-4" />
            About
          </NavLink>
        </div>

        {/* Right side: Cart, Orders, Logout */}
        <div className="flex items-center gap-2">

          {/* Cart */}
          <NavLink
            to={"/main/cart"}
            className={({ isActive }) =>
              `relative rounded-full p-2.5 ${isActive ? 'bg-white/25 text-white' : 'bg-white/15 text-white hover:bg-white/25'
              }`}
          >
            <ShoppingCart className="h-5 w-5" />
          </NavLink>

          {/* Orders (box icon) */}
          <NavLink
            to={"/main/order"}
            className={({ isActive }) =>
              `flex items-center gap-2 rounded-full px-3 py-2.5 ${isActive ? 'bg-white/25 text-white' : 'bg-white/15 text-white hover:bg-white/25'
              }`}
          >
            <Package className="h-5 w-5" />
            <span className="hidden text-sm font-medium sm:inline">Orders</span>
          </NavLink>

          {/* Logout (last) */}
          <button
            onClick={() => dispatch(removeUser())}
            className="flex items-center gap-2 rounded-full bg-white px-4 py-2 text-sm font-semibold text-orange-500 shadow hover:bg-orange-50">
            <LogOut className="h-4 w-4" />
            <span className="hidden sm:inline">Logout</span>
          </button>
        </div>
      </div>
    </nav>
  )
}

export default Navbar