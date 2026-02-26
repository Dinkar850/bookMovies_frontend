import { useState } from 'react';

import {
    AccessTime,
    CalendarMonth,
    Chair,
    LanguageRounded,
    LocationOn,
} from '@mui/icons-material';
import { Box, Button, Stack, Typography, useMediaQuery } from '@mui/material';

import placeholder from '@assets/images/placeholder.webp';
import {
    Chip,
    ConfirmDialog,
    Error as ErrorComponent,
    GlassCard,
    Loader,
} from '@components';
import {
    BOOKING_ERROR_MESSAGES,
    BOOKING_STATUS,
    FONT_SIZES,
    SERVER_ERROR_MESSAGES,
    STATUS_CODES,
} from '@constants';
import { useCancelBookingMutation, useGetBookingsQuery } from '@services';
import { BookingList } from '@types';
import {
    capitalizeFirstLetter,
    dateFormatter,
    durationFormatter,
    EXPANDED_FORMATTER_OPTIONS,
    generateSeatRowLabel,
    numberFormatter,
} from '@utils';

import { useStyles } from './UserBookings.styles';

export const UserBookings = () => {
    const {
        classes,
        theme: { palette, breakpoints },
    } = useStyles();

    const isTab = useMediaQuery(breakpoints.up('xs'));
    const [openConfirmDialog, setOpenConfirmDialog] = useState(false);

    const [bookingToCancel, setBookingToCancel] = useState<BookingList | null>(
        null,
    );
    const { data: bookings, isFetching, isError } = useGetBookingsQuery();
    const [
        cancelBooking,
        { isLoading: isCancelling, isError: isCancellationError, reset },
    ] = useCancelBookingMutation();

    const isServerError = isError && !isFetching;
    const isEmpty =
        !isFetching && bookings !== undefined && bookings.length === 0;

    /**
     * Cancels booking
     *
     * @param booking Booking to be cancelled
     */
    const handleCancelBooking = () => {
        if (bookingToCancel)
            void cancelBooking({
                bookingId: bookingToCancel.id,
                slotId: bookingToCancel.slot.id,
            });
        handleCloseConfirmDialog();
    };

    /**
     * Opens cancel confirm dialog
     */
    const handleOpenConfirmDialog = (booking: BookingList) => {
        reset();
        setOpenConfirmDialog(true);
        setBookingToCancel(booking);
    };

    if (isFetching || isCancelling) {
        return <Loader />;
    }

    const handleCloseConfirmDialog = () => {
        reset();
        setOpenConfirmDialog(false);
        setBookingToCancel(null);
    };

    return (
        <Stack>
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
                    bookings!.map((booking) => (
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
                                        label={
                                            booking.status === 'B'
                                                ? capitalizeFirstLetter(
                                                      BOOKING_STATUS.BOOKED,
                                                  )
                                                : capitalizeFirstLetter(
                                                      BOOKING_STATUS.CANCELLED,
                                                  )
                                        }
                                        textColor={
                                            booking.status === 'C'
                                                ? palette.error.main
                                                : palette.success.light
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
                                    <Typography
                                        color={palette.text.primary}
                                        variant="subtitle1"
                                    >
                                        Created on:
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
                                        <Box className={classes.imageContainer}>
                                            <img
                                                src={
                                                    booking.slot.movie
                                                        .coverImage ??
                                                    placeholder
                                                }
                                                alt={booking.slot.movie.name}
                                            />
                                        </Box>
                                    )}

                                    <Stack spacing={2}>
                                        <Typography
                                            variant="h3"
                                            color={palette.primary.light}
                                            lines={2}
                                        >
                                            {booking.slot.movie.name}
                                        </Typography>
                                        <Box
                                            className={
                                                classes.slotDetailsContainer
                                            }
                                        >
                                            <Box className={classes.detail}>
                                                <AccessTime color="secondary" />
                                                <Typography
                                                    color={palette.text.primary}
                                                >
                                                    {durationFormatter(
                                                        booking.slot.movie
                                                            .duration,
                                                    )}
                                                </Typography>
                                            </Box>
                                            <Box className={classes.dot} />
                                            <Box className={classes.detail}>
                                                <CalendarMonth color="secondary" />
                                                <Typography
                                                    color={palette.text.primary}
                                                >
                                                    {dateFormatter(
                                                        booking.slot.schedule,
                                                    )}
                                                </Typography>
                                            </Box>
                                        </Box>

                                        <Box className={classes.detail}>
                                            <LanguageRounded color="secondary" />
                                            <Typography
                                                color={palette.text.primary}
                                                lines={1}
                                            >
                                                {capitalizeFirstLetter(
                                                    booking.slot.language,
                                                )}
                                            </Typography>
                                        </Box>

                                        <Box className={classes.detail}>
                                            <LocationOn color="secondary" />
                                            <Typography
                                                color={palette.text.primary}
                                                lines={3}
                                            >
                                                {booking.slot.cinema.name},{' '}
                                                {booking.slot.cinema.address},{' '}
                                                {booking.slot.cinema.city}
                                            </Typography>
                                        </Box>

                                        <Box className={classes.detail}>
                                            <Chair color="secondary" />
                                            <Typography
                                                color={palette.text.primary}
                                                variant="button"
                                                lines={2}
                                            >
                                                {booking.seats
                                                    .map(
                                                        (seat) =>
                                                            `${generateSeatRowLabel(seat.seatRow)}${seat.seatNumber}`,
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
                                        <>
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
                                        </>
                                    )}
                                </Box>
                            </Stack>
                        </GlassCard>
                    ))
                )}
            </Stack>
            <ConfirmDialog
                open={openConfirmDialog}
                onClose={handleCloseConfirmDialog}
                title="Cancel Booking"
                subtitle={`Are you sure you wish to cancel this booking. The action is irreversible.`}
                dialogActions={
                    <>
                        {isCancellationError && (
                            <Typography
                                color="error"
                                sx={{
                                    mr: 'auto',
                                    pl: 2,
                                }}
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
