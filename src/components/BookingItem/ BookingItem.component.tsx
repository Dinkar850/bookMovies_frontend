import {
    AccessTime,
    CalendarMonth,
    Chair,
    LanguageRounded,
    LocationOn,
} from '@mui/icons-material';
import { Box, Button, Stack, Typography, useMediaQuery } from '@mui/material';

import placeholder from '@assets/images/placeholder.webp';
import { Chip, GlassCard } from '@components';
import { BOOKING_STATUS, FONT_SIZES } from '@constants';
import {
    capitalizeFirstLetter,
    dateFormatter,
    durationFormatter,
    EXPANDED_FORMATTER_OPTIONS,
    generateSeatRowLabel,
    numberFormatter,
} from '@utils';

import { useStyles } from './BookingItem.styles';
import { BookingItemProps } from './BookingItem.types';

export const BookingItem = (props: BookingItemProps) => {
    const { booking, onCancel } = props;

    const {
        classes,
        theme: { breakpoints, palette },
    } = useStyles();
    const isTab = useMediaQuery(breakpoints.up('xs'));

    return (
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
                        <span className={classes.yellow}>#{booking.id}</span>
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
                        fontSize={isTab ? FONT_SIZES.sm : FONT_SIZES.xxs}
                    />
                </Box>

                <Box className={classes.detail}>
                    <CalendarMonth color="secondary" />
                    <Typography variant="subtitle1">Booked on:</Typography>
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
                                    booking.slot.movie.coverImage ?? placeholder
                                }
                                alt={booking.slot.movie.name}
                            />
                        </Box>
                    )}

                    <Stack spacing={2}>
                        <Typography variant="h3" lines={2}>
                            {booking.slot.movie.name}
                        </Typography>

                        <Box className={classes.slotDetailsContainer}>
                            <Box className={classes.detail}>
                                <AccessTime color="secondary" />
                                <Typography>
                                    {durationFormatter(
                                        booking.slot.movie.duration,
                                    )}
                                </Typography>
                            </Box>

                            <Box className={classes.dot} />

                            <Box className={classes.detail}>
                                <CalendarMonth color="secondary" />
                                <Typography>
                                    {dateFormatter(booking.slot.schedule)}
                                </Typography>
                            </Box>
                        </Box>

                        <Box className={classes.detail}>
                            <LanguageRounded color="secondary" />
                            <Typography>
                                {capitalizeFirstLetter(booking.slot.language)}
                            </Typography>
                        </Box>

                        <Box className={classes.detail}>
                            <LocationOn color="secondary" />
                            <Typography lines={3}>
                                {booking.slot.cinema.name},{' '}
                                {booking.slot.cinema.address},{' '}
                                {booking.slot.cinema.city}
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
                                isTab ? EXPANDED_FORMATTER_OPTIONS : undefined,
                            )}
                        </span>
                    </Typography>

                    {booking.status !== 'C' && (
                        <Button
                            variant="contained"
                            className={classes.cancelButton}
                            onClick={onCancel}
                        >
                            Cancel
                        </Button>
                    )}
                </Box>
            </Stack>
        </GlassCard>
    );
};
