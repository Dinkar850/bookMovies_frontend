import { BookingList } from '@types';

export interface BookingItemProps {
    /**
     * Individual booking
     */
    booking: BookingList;

    /**
     * Handler for cancel button in booked bookings
     */
    onCancel: () => void;
}
