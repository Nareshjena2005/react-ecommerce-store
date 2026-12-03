import { createAsyncThunk } from "@reduxjs/toolkit";
import { api } from "../config/axiosInstance";
import {  toast } from 'react-toastify';
export const loginUserAction = createAsyncThunk(
  "auth/login",
  async (credentials, thunkapi) => {
    try {
      const res = await api.post("/auth/login", credentials);
      localStorage.setItem("accessToken", res.data.accessToken);
       toast.success('🎉 Login Successful! Welcome back 👋');
      return res.data;
    } catch (error) {
      toast.error("Login failed");
      console.log("error In Login",error)
      return thunkapi.rejectWithValue("Login error");
    }
  },
);

export const hydrationUserAction = createAsyncThunk(
  "auth/hydration",
  async(_,thunkapi)=>{
   const token = localStorage.getItem('accessToken');
   try {
    const res = await api.get('auth/me',{
      headers: {
    Authorization: `Bearer ${token}`
  }
    })
   return res.data;
   } catch (error) {
    console.log('Hydration error',error);
    return thunkapi.rejectWithValue("Hydration Failed")

   }

  }
)
