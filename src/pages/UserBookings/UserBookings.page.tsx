import { useEffect, useState } from 'react';

import { useSearchParams } from 'react-router-dom';

import {
    Alert,
    Box,
    Button,
    CircularProgress,
    Snackbar,
    Stack,
    Toolbar,
} from '@mui/material';

import {
    BookingItem,
    ConfirmDialog,
    Error as ErrorComponent,
    Filter,
    Loader,
    SelectedFilters,
} from '@components';
import {
    BOOKING_ERROR_MESSAGES,
    SERVER_ERROR_MESSAGES,
    STATUS_CODES,
} from '@constants';
import { useIntersectionObserver } from '@hooks';
import { useCancelBookingMutation, useGetBookingsQuery } from '@services';
import { BookingList } from '@types';
import { filtersDeserializer, filtersSeriazlier } from '@utils';

import { bookingsFilterConfig } from './UserBookings.config';
import { useStyles } from './UserBookings.styles';

export const UserBookings = () => {
    const { classes } = useStyles();
    const [openConfirmDialog, setOpenConfirmDialog] = useState(false);
    const [openErrorSnackbar, setOpenErrorSnackbar] = useState(false);
    const [bookings, setBookings] = useState<BookingList[]>([]);
    const [cursor, setCursor] = useState<string | null>(null);
    const [observerEnabled, setObserverEnabled] = useState(false);
    const [searchParams, setSearchParams] = useSearchParams();
    const stringSearchParams = searchParams.toString();

    const [bookingToCancel, setBookingToCancel] = useState<BookingList | null>(
        null,
    );

    const [cancelBooking, { isLoading: isCancelling }] =
        useCancelBookingMutation();

    const filterSections = bookingsFilterConfig;

    const selectedFilters: SelectedFilters = filtersSeriazlier(
        searchParams,
        filterSections,
    );

    const { data, isFetching, isLoading, isError } = useGetBookingsQuery({
        cursor,
        ...selectedFilters,
    });

    const isServerError = isError && !isFetching;
    const isEmpty =
        // !isLoading &&
        !isFetching && data !== undefined && data.bookings.length === 0;

    /* Reset on search param change */
    useEffect(() => {
        setCursor(null);
        setBookings([]);
    }, [stringSearchParams]);

    /* Append / replace bookings */
    useEffect(() => {
        if (!data) return;

        setBookings((prev) =>
            cursor === null ? data.bookings : [...prev, ...data.bookings],
        );
    }, [data]);

    useEffect(() => {
        if (!data) return;

        // enable observer only if first page has data
        if (data.bookings.length > 0) {
            setObserverEnabled(true);
        }

        // disable observer if no next page
        if (!data.nextCursor) {
            setObserverEnabled(false);
        }
    }, [data]);

    /* Intersection observer */
    const observerRef = useIntersectionObserver({
        enabled: observerEnabled,
        onIntersect: () => {
            if (!data?.nextCursor || isFetching) return;

            setCursor((prev) => {
                if (prev === data.nextCursor) return prev;

                return data.nextCursor;
            });
        },
    });

    /**
     * Opens confirm dialog and sets bookings to be cancelled
     *
     * @param booking Booking list
     */
    const handleOpenConfirmDialog = (booking: BookingList) => {
        setBookingToCancel(booking);
        setOpenConfirmDialog(true);
    };

    /**
     * Closes confirm dialog and resets all states
     */
    const handleCloseConfirmDialog = () => {
        setBookingToCancel(null);
        setOpenConfirmDialog(false);
    };

    /**
     * Handles cancellation of booking, invalidation of slot of that ID
     */
    const handleCancelBooking = async () => {
        if (!bookingToCancel) return;

        try {
            await cancelBooking({
                bookingId: bookingToCancel.id,
                slotId: bookingToCancel.slot.id,
            }).unwrap();

            setCursor(null);
            setBookings([]);
            handleCloseConfirmDialog();
        } catch (error) {
            console.error(BOOKING_ERROR_MESSAGES.BOOKING_FAILED, error);
            setOpenErrorSnackbar(true);
        }
    };

    if (isLoading || isCancelling) {
        return <Loader />;
    }

    return (
        <Stack>
            <Toolbar className={classes.toolbar}>
                <Filter
                    sx={{ p: 4, flexDirection: 'row' }}
                    sections={filterSections}
                    selected={selectedFilters}
                    orientation="horizontal"
                    onFilterChange={(next) => {
                        setSearchParams(
                            filtersDeserializer(next, filterSections),
                        );
                    }}
                />
            </Toolbar>
            <Stack className={classes.mainContainer} spacing={6}>
                {isServerError ? (
                    <ErrorComponent
                        variant="inline"
                        statusCode={STATUS_CODES.INTERNAL_SERVER_ERROR}
                        customContent={{
                            title: SERVER_ERROR_MESSAGES.SOMETHING_WENT_WRONG,
                        }}
                    />
                ) : isEmpty ? (
                    <ErrorComponent
                        variant="inline"
                        statusCode={STATUS_CODES.NOT_FOUND}
                        opacity={0.6}
                        customContent={{
                            title: BOOKING_ERROR_MESSAGES.NO_BOOKINGS_FOUND,
                            description:
                                BOOKING_ERROR_MESSAGES.NO_BOOKINGS_DESCRIPTION,
                        }}
                    />
                ) : (
                    <>
                        {bookings.map((booking) => (
                            <BookingItem
                                key={booking.id}
                                booking={booking}
                                onCancel={() =>
                                    void handleOpenConfirmDialog(booking)
                                }
                            />
                        ))}

                        {observerEnabled && (
                            <Box ref={observerRef} sx={{ height: 1 }} />
                        )}

                        {isFetching && bookings.length > 0 && (
                            <CircularProgress
                                color="secondary"
                                sx={{ margin: '0 auto', display: 'flex' }}
                            />
                        )}
                    </>
                )}
            </Stack>

            <ConfirmDialog
                open={openConfirmDialog}
                onClose={handleCloseConfirmDialog}
                title="Cancel Booking"
                subtitle="Are you sure you wish to cancel this booking. The action is irreversible."
                dialogActions={
                    <>
                        <Button
                            onClick={handleCloseConfirmDialog}
                            disabled={isCancelling}
                        >
                            No
                        </Button>

                        <Button
                            variant="contained"
                            color="secondary"
                            onClick={() => void handleCancelBooking()}
                            disabled={isCancelling}
                        >
                            Yes
                        </Button>
                    </>
                }
            />
            <Snackbar
                open={openErrorSnackbar}
                autoHideDuration={4000}
                onClose={() => setOpenErrorSnackbar(false)}
                anchorOrigin={{ vertical: 'top', horizontal: 'center' }}
            >
                <Alert
                    onClose={() => setOpenErrorSnackbar(false)}
                    severity="error"
                    variant="filled"
                >
                    {BOOKING_ERROR_MESSAGES.BOOKING_FAILED}
                </Alert>
            </Snackbar>
        </Stack>
    );
};
