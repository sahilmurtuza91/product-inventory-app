import { createSlice } from '@reduxjs/toolkit';

const initialState = {
    items: JSON.parse(localStorage.getItem('cartItems')) || [],
};

const cartSlice = createSlice({
    name: 'cart',
    initialState,
    reducers: {
        addToCart: (state, action) => {
            const product = action.payload;
            const existingItem = state.items.find((item) => item.id === product.id);

            if (existingItem) {
                existingItem.quantity = existingItem.quantity + 1;
            } else {
                state.items.push({
                    id: product.id,
                    title: product.title,
                    price: product.price,
                    quantity: 1,
                })
            }
            localStorage.setItem('cartItems', JSON.stringify(state.items));
        },

        removeFromCart:(state, action)=>{
            state.items = state.items.filter((item)=> item.id !== action.payload)

            localStorage.setItem('cartItems', JSON.stringify(state.items))
        },

        increaseQuantity: (state, action)=>{
            const item = state.items.find((item)=> item.id === action.payload);
            if(item){
                item.quantity +=1;
            }
            localStorage.setItem('cartItems', JSON.stringify(state.items))
        },

        decreseQuantity: (state, action)=>{
            const item = state.items.find((item)=> item.id === action.payload);
            if(item && item.quantity > 1){
                item.quantity -=1;
            }
            localStorage.setItem('cartItems', JSON.stringify(state.items))
        },
        clearCart: (state) => {
            state.items = [];
            localStorage.removeItem('cartItems');
        },
    },
});

export const { addToCart, removeFromCart, increaseQuantity, decreseQuantity ,clearCart } = cartSlice.actions;
export default cartSlice.reducer;