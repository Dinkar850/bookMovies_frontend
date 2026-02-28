import { configureStore } from '@reduxjs/toolkit';
import { baseApi } from '@services';
import { authReducer, cityReducer, seatSelectionReducer } from '@slice';

import { cityPersistenceListener } from './middlewares';

export const store = configureStore({
    reducer: {
        auth: authReducer,
        city: cityReducer,
        seatSelection: seatSelectionReducer,
        [baseApi.reducerPath]: baseApi.reducer,
    },
    middleware: (getDefaultMiddleware) =>
        getDefaultMiddleware()
            .prepend(cityPersistenceListener.middleware)
            .concat(baseApi.middleware),
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
