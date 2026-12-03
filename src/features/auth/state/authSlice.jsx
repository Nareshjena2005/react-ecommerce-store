import { createSlice } from "@reduxjs/toolkit";
import { loginUserAction } from "./authaction";
import { hydrationUserAction } from "./authaction";
const authSlice = createSlice({
  name: "auth",
  initialState: {
    user: null,
    isAuthenticated: false,
    isLoading: false,
  },
  reducers: {
    // addUser : (state,action)=>{
    //   state.user = action.payload;
    //   state.isAuthenticated = true;
    //   state.isLoading = false;
    // },
    removeUser: (state) => {
      state.user = null;
      state.isAuthenticated = false;
      state.isLoading = false;
    },
  },
  extraReducers: (builder) => {
    // LoginUserAction
    builder
      .addCase(loginUserAction.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(loginUserAction.fulfilled, (state, action) => {
        state.user = action.payload;
        state.isAuthenticated = true;
        state.isLoading = false;
      })
      .addCase(loginUserAction.rejected, (state) => {
        state.isLoading = false;
      })
      //  HydrationUserAction
      .addCase(hydrationUserAction.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(hydrationUserAction.fulfilled, (state, action) => {
        state.user = action.payload;
        state.isAuthenticated = true;
        state.isLoading = false;
      })
      .addCase(hydrationUserAction.rejected, (state) => {
        state.isLoading = false;
      });
  },
});
export const { addUser, removeUser } = authSlice.actions;
export default authSlice.reducer;
