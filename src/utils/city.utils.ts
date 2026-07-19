import { CITY_ID_KEY } from '../slice/city/city.constants';

/**
 * Loads city id from local storage
 *
 * @returns City id
 */
export const loadCityId = (): number | null => {
    const value = localStorage.getItem(CITY_ID_KEY);

    if (value === null || value.trim() === '') {
        return null;
    }

    const parsed = Number(value);

    // Returns null if parsed id is not a number
    return Number.isNaN(parsed) ? null : parsed;
};

/**
 * Sets city id to local storage
 *
 * @param cityId City id
 */
export const saveCityId = (cityId: number) => {
    localStorage.setItem(CITY_ID_KEY, cityId.toString());
};

/**
 * Removes city id from local storage
 */
export const removeCityId = () => {
    localStorage.removeItem(CITY_ID_KEY);
};
