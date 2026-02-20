import { Dispatch, SetStateAction } from 'react';

/**
 * Types of props for CitySelector container
 */
export interface CitySelectorProps {
    /**
     * State controlling open and closing state for this container
     */
    openCityModal: boolean;

    /**
     * Setter for the `openCityModal` state
     */
    setOpenCityModal: Dispatch<SetStateAction<boolean>>;

    /**
     * Selected city object's ID
     */
    selectedCityId: number | null;
}
