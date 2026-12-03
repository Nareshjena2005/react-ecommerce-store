import { configureStore } from '@reduxjs/toolkit'
import authReducer from '../features/auth/state/authSlice'
import cartReducer from "../features/cart/state/cartSlice"
export const Store = configureStore({
  reducer:{
    auth: authReducer,
    cart:cartReducer
  }
})