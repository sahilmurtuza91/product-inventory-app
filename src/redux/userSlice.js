import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  user: JSON.parse(localStorage.getItem("loggedInUser")) || null,
  token: localStorage.getItem('authenticationToken') || null,
  isAuthenticated: !!localStorage.getItem('authenticationToken'),
};

const userSlice = createSlice({
  name: 'user',
  initialState,
  reducers: {
    loginUser: (state, action) => {
      state.user = action.payload;
      state.token = action.payload.accessToken;
      state.isAuthenticated = true;

      localStorage.setItem("loggedInUser", JSON.stringify(action.payload));
      localStorage.setItem('authenticationToken', action.payload.accessToken);
    },

    updateUserDetails: (state, action)=>{
      state.user = { ...state.user, ...action.payload};
      localStorage.setItem("loggedInUser", JSON.stringify(state.user));
    },

    logoutUser: (state) => {
      state.user = null;
      state.token = null;
      state.isAuthenticated = false;
      
      localStorage.removeItem("loggedInUser");
      localStorage.removeItem('authenticationToken');
    },
  },
});

export const { loginUser, updateUserDetails, logoutUser } = userSlice.actions;
export default userSlice.reducer;