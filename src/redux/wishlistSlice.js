import { createSlice } from "@reduxjs/toolkit";

const initialState = {
    items: JSON.parse(localStorage.getItem('wishlistItems')) || [],
}

const wishlistSlice = createSlice({
    name: "wishlist",
    initialState,
    reducers: {
        addToWishlist: (state, action) => {
            const product = action.payload;
            const existingItem = state.items.some((item) => item.id === product.id);

            if (!existingItem) {
                state.items.push(product);
                localStorage.setItem('wishlistItems', JSON.stringify(state.items));
            }
        },

        removeFromWishlist: (state, action) => {
            state.items = state.items.filter((item) => item.id !== action.payload);
            localStorage.setItem('wishlistItems', JSON.stringify(state.items));
        },
    },
});

export const { addToWishlist, removeFromWishlist } = wishlistSlice.actions;
export default wishlistSlice.reducer;