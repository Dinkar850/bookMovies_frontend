import { useEffect, useState } from 'react';

import { useSearchParams } from 'react-router-dom';

import {
    AccessTime,
    CalendarMonth,
    Chair,
    LanguageRounded,
    LocationOn,
} from '@mui/icons-material';
import {
    Box,
    Button,
    CircularProgress,
    Stack,
    Toolbar,
    Typography,
    useMediaQuery,
} from '@mui/material';

import placeholder from '@assets/images/placeholder.webp';
import {
    Chip,
    ConfirmDialog,
    Error as ErrorComponent,
    Filter,
    GlassCard,
    Loader,
    SelectedFilters,
} from '@components';
import {
    BOOKING_ERROR_MESSAGES,
    BOOKING_STATUS,
    FONT_SIZES,
    SERVER_ERROR_MESSAGES,
    STATUS_CODES,
} from '@constants';
import { useIntersectionObserver } from '@hooks';
import { useCancelBookingMutation, useGetBookingsQuery } from '@services';
import { BookingList } from '@types';
import {
    capitalizeFirstLetter,
    dateFormatter,
    durationFormatter,
    EXPANDED_FORMATTER_OPTIONS,
    filtersDeserializer,
    filtersSeriazlier,
    generateSeatRowLabel,
    numberFormatter,
} from '@utils';

import { bookingsFilterConfig } from './UserBookings.config';
import { useStyles } from './UserBookings.styles';

export const UserBookings = () => {
    const {
        classes,
        theme: { palette, breakpoints },
    } = useStyles();

    const isTab = useMediaQuery(breakpoints.up('xs'));

    const [openConfirmDialog, setOpenConfirmDialog] = useState(false);
    const [bookings, setBookings] = useState<BookingList[]>([]);
    const [cursor, setCursor] = useState<string | null>(null);
    const [observerEnabled, setObserverEnabled] = useState(false);

    const [searchParams, setSearchParams] = useSearchParams();
    const stringSearchParams = searchParams.toString();

    const [bookingToCancel, setBookingToCancel] = useState<BookingList | null>(
        null,
    );

    const [
        cancelBooking,
        { isLoading: isCancelling, isError: isCancellationError, reset },
    ] = useCancelBookingMutation();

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
    }, [data, cursor]);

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
        reset();
        setBookingToCancel(booking);
        setOpenConfirmDialog(true);
    };

    /**
     * Closes confirm dialog and resets all states
     */
    const handleCloseConfirmDialog = () => {
        reset();
        setBookingToCancel(null);
        setOpenConfirmDialog(false);
    };

    /**
     * Handles cancellation of booking, invalidation of slot of that ID
     */
    const handleCancelBooking = () => {
        if (!bookingToCancel) return;

        void cancelBooking({
            bookingId: bookingToCancel.id,
            slotId: bookingToCancel.slot.id,
        });

        handleCloseConfirmDialog();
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
                            <GlassCard
                                key={booking.id}
                                applyBorder
                                applyShadow
                                className={classes.bookingContainer}
                            >
                                <Stack sx={{ width: '100%' }} spacing={6}>
                                    <Box className={classes.bookingCardHeader}>
                                        <Typography variant="h2">
                                            Booking{' '}
                                            <span className={classes.yellow}>
                                                #{booking.id}
                                            </span>
                                        </Typography>

                                        <Chip
                                            label={capitalizeFirstLetter(
                                                booking.status === 'B'
                                                    ? BOOKING_STATUS.BOOKED
                                                    : BOOKING_STATUS.CANCELLED,
                                            )}
                                            textColor={
                                                booking.status === 'C'
                                                    ? palette.error.main
                                                    : palette.success.main
                                            }
                                            backgroundColor={
                                                booking.status === 'C'
                                                    ? palette.error.dark
                                                    : palette.success.dark
                                            }
                                            applyBorder
                                            fontSize={
                                                isTab
                                                    ? FONT_SIZES.sm
                                                    : FONT_SIZES.xxs
                                            }
                                        />
                                    </Box>

                                    <Box className={classes.detail}>
                                        <CalendarMonth color="secondary" />
                                        <Typography variant="subtitle1">
                                            Booked on:
                                        </Typography>
                                        <Typography
                                            color={palette.secondary.main}
                                            variant="subtitle1"
                                        >
                                            {dateFormatter(booking.createdAt)}
                                        </Typography>
                                    </Box>

                                    <Box className={classes.detailsContainer}>
                                        {isTab && (
                                            <Box
                                                className={
                                                    classes.imageContainer
                                                }
                                            >
                                                <img
                                                    src={
                                                        booking.slot.movie
                                                            .coverImage ??
                                                        placeholder
                                                    }
                                                    alt={
                                                        booking.slot.movie.name
                                                    }
                                                />
                                            </Box>
                                        )}

                                        <Stack spacing={2}>
                                            <Typography variant="h3" lines={2}>
                                                {booking.slot.movie.name}
                                            </Typography>

                                            <Box
                                                className={
                                                    classes.slotDetailsContainer
                                                }
                                            >
                                                <Box className={classes.detail}>
                                                    <AccessTime color="secondary" />
                                                    <Typography>
                                                        {durationFormatter(
                                                            booking.slot.movie
                                                                .duration,
                                                        )}
                                                    </Typography>
                                                </Box>

                                                <Box className={classes.dot} />

                                                <Box className={classes.detail}>
                                                    <CalendarMonth color="secondary" />
                                                    <Typography>
                                                        {dateFormatter(
                                                            booking.slot
                                                                .schedule,
                                                        )}
                                                    </Typography>
                                                </Box>
                                            </Box>

                                            <Box className={classes.detail}>
                                                <LanguageRounded color="secondary" />
                                                <Typography>
                                                    {capitalizeFirstLetter(
                                                        booking.slot.language,
                                                    )}
                                                </Typography>
                                            </Box>

                                            <Box className={classes.detail}>
                                                <LocationOn color="secondary" />
                                                <Typography lines={3}>
                                                    {booking.slot.cinema.name},{' '}
                                                    {
                                                        booking.slot.cinema
                                                            .address
                                                    }
                                                    , {booking.slot.cinema.city}
                                                </Typography>
                                            </Box>

                                            <Box className={classes.detail}>
                                                <Chair color="secondary" />
                                                <Typography variant="button">
                                                    {booking.seats
                                                        .map(
                                                            (seat) =>
                                                                `${generateSeatRowLabel(
                                                                    seat.seatRow,
                                                                )}${seat.seatNumber}`,
                                                        )
                                                        .join(', ')}
                                                </Typography>
                                            </Box>
                                        </Stack>
                                    </Box>

                                    <Box className={classes.bookingCardFooter}>
                                        <Typography variant="h3">
                                            Price:{' '}
                                            <span className={classes.yellow}>
                                                {numberFormatter(
                                                    booking.totalPrice,
                                                    true,
                                                    isTab
                                                        ? EXPANDED_FORMATTER_OPTIONS
                                                        : undefined,
                                                )}
                                            </span>
                                        </Typography>

                                        {booking.status !== 'C' && (
                                            <Button
                                                variant="contained"
                                                className={classes.cancelButton}
                                                onClick={() =>
                                                    handleOpenConfirmDialog(
                                                        booking,
                                                    )
                                                }
                                            >
                                                Cancel
                                            </Button>
                                        )}
                                    </Box>
                                </Stack>
                            </GlassCard>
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
                        {isCancellationError && (
                            <Typography
                                color="error"
                                sx={{ mr: 'auto', pl: 2 }}
                            >
                                {BOOKING_ERROR_MESSAGES.CANCELLATION_FAILED}
                            </Typography>
                        )}

                        <Button
                            onClick={handleCloseConfirmDialog}
                            disabled={isCancelling}
                        >
                            No
                        </Button>

                        <Button
                            variant="contained"
                            color="secondary"
                            onClick={handleCancelBooking}
                            disabled={isCancelling}
                        >
                            Yes
                        </Button>
                    </>
                }
            />
        </Stack>
    );
};
