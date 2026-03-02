import { createSlice, PayloadAction } from '@reduxjs/toolkit';

import { AuthState } from './auth.types';

const initialState: AuthState = { accessToken: null, isAuthenticated: false };

const authSlice = createSlice({
    name: 'auth',
    initialState,
    reducers: {
        setToken: (state, action: PayloadAction<string>) => {
            state.accessToken = action.payload;
            state.isAuthenticated = true;
        },
        clearToken: (state) => {
            state.accessToken = null;
            state.isAuthenticated = false;
        },
        setAuthenticated: (state, action: PayloadAction<boolean>) => {
            state.isAuthenticated = action.payload;
        },
    },
});

export const { setToken, clearToken, setAuthenticated } = authSlice.actions;
export const authReducer = authSlice.reducer;
