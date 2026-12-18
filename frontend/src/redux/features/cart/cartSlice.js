import { createSlice } from '@reduxjs/toolkit';
import Swal from 'sweetalert2';

const loadCart = () => {
  try {
    return JSON.parse(localStorage.getItem('bookstore-cart') || '[]');
  } catch {
    return [];
  }
};

const initialState = {
  cartItems: loadCart(),
};

const persistCart = (items) => {
  localStorage.setItem('bookstore-cart', JSON.stringify(items));
};

const cartSlice = createSlice({
  name: 'cart',
  initialState,
  reducers: {
    addToCart: (state, action) => {
      const existingItem = state.cartItems.find((item) => item._id === action.payload._id);
      if (!existingItem) {
        state.cartItems.push({ ...action.payload, quantity: 1 });
        persistCart(state.cartItems);
        Swal.fire({
          position: 'top-end',
          icon: 'success',
          title: 'Product Added to the Cart',
          showConfirmButton: false,
          timer: 1500,
        });
      } else {
        Swal.fire({
          title: 'Already Added to the Cart',
          text: "You won't be able to revert this!",
          icon: 'warning',
          showCancelButton: true,
          confirmButtonColor: '#3085d6',
          cancelButtonColor: '#d33',
          confirmButtonText: 'OK!',
        });
      }
    },
    removeFromCart: (state, action) => {
      state.cartItems = state.cartItems.filter((item) => item._id !== action.payload._id);
      persistCart(state.cartItems);
    },
    clearCart: (state) => {
      state.cartItems = [];
      persistCart(state.cartItems);
    },
    increaseQuantity: (state, action) => {
      const item = state.cartItems.find((cartItem) => cartItem._id === action.payload);
      if (item) item.quantity = (item.quantity || 1) + 1;
      persistCart(state.cartItems);
    },
    decreaseQuantity: (state, action) => {
      const item = state.cartItems.find((cartItem) => cartItem._id === action.payload);
      if (item && item.quantity > 1) item.quantity -= 1;
      persistCart(state.cartItems);
    },
  },
});

export const { addToCart, removeFromCart, clearCart, increaseQuantity, decreaseQuantity } = cartSlice.actions;
export default cartSlice.reducer;