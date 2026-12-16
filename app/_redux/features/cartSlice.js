import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  cart: [],
};

const cartSlice = createSlice({
  name: "cart",
  initialState,
  reducers: {
    addToCart(state, action) {
      const product = action.payload;

      const existingProduct = state.cart?.find(
        (item) => item.id === product.id,
      );

      if (existingProduct) {
        existingProduct.quantity += existingProduct ?? 1;
      } else {
        state.cart.push({
          ...product,
          quantity: product.quantity ?? 1,
        });
      }
    },
    deleteCartItem(state, action) {
      const id = action.payload;

      state.cart = state.cart.filter((item) => item.id != id);
    },
    setCart(state, action) {
      state.cart = action.payload;
    },
    increaseItem(state, action) {
      const id = action.payload;

      const item = state.cart.find((item) => item.id === id);

      if (item) {
        item.quantity += 1;
      }
    },
    decreaseItem(state, action) {
      const id = action.payload;
      const item = state.cart.find((item) => item.id === id);

      if (item) {
        item.quantity -= 1;
      }
    },
    clearCart: (state) => {
      state.cart = [];
    },
  },
});

export const {
  addToCart,
  setCart,
  deleteCartItem,
  increaseItem,
  decreaseItem,
  clearCart,
} = cartSlice.actions;
export default cartSlice.reducer;
