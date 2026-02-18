import { createListenerMiddleware } from '@reduxjs/toolkit';
import { clearCity, setCity } from '@slice';
import { removeCityId, saveCityId } from '@utils';

/**
 * Middleware for listening to actions related to city slice through localStorage
 */
export const cityPersistenceListener = createListenerMiddleware();

// Saves city in local storage upon dispatch of setCity action
cityPersistenceListener.startListening({
    actionCreator: setCity,
    effect: (action) => saveCityId(action.payload),
});

// Clears city from local storage upon dispatch of clearCity action
cityPersistenceListener.startListening({
    actionCreator: clearCity,
    effect: () => removeCityId(),
});
