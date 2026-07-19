import { createSlice, PayloadAction } from '@reduxjs/toolkit';

import { AuthState } from './auth.types';

const initialState: AuthState = { accessToken: null };

const authSlice = createSlice({
    name: 'auth',
    initialState,
    reducers: {
        setToken: (state, action: PayloadAction<string>) => {
            state.accessToken = action.payload;
        },
        clearToken: (state) => {
            state.accessToken = null;
        },
    },
});

export const { setToken, clearToken } = authSlice.actions;
export const authReducer = authSlice.reducer;
