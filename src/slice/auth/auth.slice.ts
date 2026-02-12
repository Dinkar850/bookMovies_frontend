import { createSlice, PayloadAction } from '@reduxjs/toolkit';

import { AuthState } from './auth.types';

const initialState: AuthState = {};

const authSlice = createSlice({
    name: 'auth',
    initialState,
    reducers: {
        setToken: (state, action: PayloadAction<string>) => {
            state.accessToken = action.payload;
        },
    },
});

export const { setToken } = authSlice.actions;
export const authReducer = authSlice.reducer;
