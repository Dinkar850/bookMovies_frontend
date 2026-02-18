import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { loadCityId } from '@utils';

import { CityState } from './city.types';

const initialState: CityState = {
    selectedCityId: loadCityId(),
};

const citySlice = createSlice({
    name: 'city',
    initialState,
    reducers: {
        setCity: (state, action: PayloadAction<number>) => {
            state.selectedCityId = action.payload;
        },

        clearCity: (state) => {
            state.selectedCityId = null;
        },
    },
});

export const { setCity, clearCity } = citySlice.actions;
export const cityReducer = citySlice.reducer;
