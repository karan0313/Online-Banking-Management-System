import { createSlice } from '@reduxjs/toolkit';

const authSlice = createSlice({
    name: 'auth',
    initialState: {
        token: localStorage.getItem('token') || null,
        user: JSON.parse(localStorage.getItem('user')) || null,
        isAuthenticated: !!localStorage.getItem('token')
    },
    reducers: {
        loginSuccess: (state, action) => {
            state.token           = action.payload.token;
            state.user            = action.payload;
            state.isAuthenticated = true;
            localStorage.setItem('token', action.payload.token);
            localStorage.setItem('user', JSON.stringify(action.payload));
        },
        logout: (state) => {
            state.token           = null;
            state.user            = null;
            state.isAuthenticated = false;
            localStorage.removeItem('token');
            localStorage.removeItem('user');
        }
    }
});

export const { loginSuccess, logout } = authSlice.actions;
export default authSlice.reducer;