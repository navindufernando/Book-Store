import { createSlice } from '@reduxjs/toolkit';

const loadWishlist = () => {
  try {
    return JSON.parse(localStorage.getItem('bookstore-wishlist') || '[]');
  } catch {
    return [];
  }
};

const persistWishlist = (items) => {
  localStorage.setItem('bookstore-wishlist', JSON.stringify(items));
};

const wishlistSlice = createSlice({
  name: 'wishlist',
  initialState: { items: loadWishlist() },
  reducers: {
    toggleWishlist: (state, action) => {
      const exists = state.items.some((item) => item._id === action.payload._id);
      state.items = exists
        ? state.items.filter((item) => item._id !== action.payload._id)
        : [...state.items, action.payload];
      persistWishlist(state.items);
    },
    clearWishlist: (state) => {
      state.items = [];
      persistWishlist(state.items);
    },
  },
});

export const { toggleWishlist, clearWishlist } = wishlistSlice.actions;
export default wishlistSlice.reducer;
