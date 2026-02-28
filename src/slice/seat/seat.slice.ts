import { createSlice, PayloadAction } from '@reduxjs/toolkit';

import { SeatSelectionState } from './seat.types';

const initialState: SeatSelectionState = {
    selectedSeatsBySlot: {},
};

const seatSelectionSlice = createSlice({
    name: 'seatSelection',
    initialState,
    reducers: {
        setSelectedSeats: (
            state,
            action: PayloadAction<{ slotId: number; seatIds: number[] }>,
        ) => {
            state.selectedSeatsBySlot[action.payload.slotId] =
                action.payload.seatIds;
        },

        clearSelectedSeats: (state, action: PayloadAction<number>) => {
            delete state.selectedSeatsBySlot[action.payload];
        },
    },
});

export const { setSelectedSeats, clearSelectedSeats } =
    seatSelectionSlice.actions;

export const seatSelectionReducer = seatSelectionSlice.reducer;
