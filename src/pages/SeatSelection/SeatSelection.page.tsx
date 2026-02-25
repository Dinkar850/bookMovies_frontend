import { useState } from 'react';

import { useLocation, useNavigate, useParams } from 'react-router-dom';

import { AccessTime, LocationOn } from '@mui/icons-material';
import { Box, Button, Stack, Typography, useMediaQuery } from '@mui/material';

import {
    ConfirmDialog,
    Error as ErrorComponent,
    Loader,
    SeatStructure,
    SlotItem,
} from '@components';
import {
    BOOKING_ERROR_MESSAGES,
    ROUTES,
    SERVER_ERROR_MESSAGES,
    STATUS_CODES,
} from '@constants';
import { useAuth } from '@hooks';
import { ContentLayout } from '@layouts';
import {
    useCreateBookingMutation,
    useGetCinemaByIdQuery,
    useGetMovieBySlugQuery,
    useGetSlotDetailsQuery,
} from '@services';
import {
    durationFormatter,
    EXPANDED_FORMATTER_OPTIONS,
    generateSeatRowLabel,
    numberFormatter,
} from '@utils';

import { MAX_SEATS, SEATS_BEFORE_GAP } from './SeatSelection.constants';
import { useStyles } from './SeatSelection.styles';

export const SeatSelection = () => {
    const { id } = useParams<{ id: string }>();
    const slotId = id ? Number(id) : undefined;
    const [openConfirmDialog, setOpenConfirmDialog] = useState(false);
    const [selectedSeatIds, setSelectedSeatIds] = useState<number[]>([]);
    const navigate = useNavigate();
    const location = useLocation();

    const { isAuthenticated, isAuthLoading } = useAuth();
    const [createBooking, { isLoading: isBookingLoading, isError, reset }] =
        useCreateBookingMutation();

    const handleConfirmBooking = async () => {
        if (!slotId || selectedSeatIds.length === 0) return;

        try {
            await createBooking({
                slotId,
                seatIds: selectedSeatIds,
            }).unwrap();

            setOpenConfirmDialog(false);
            void navigate(`/${ROUTES.PROFILE}`);
        } catch (error) {
            console.error(BOOKING_ERROR_MESSAGES.BOOKING_FAILED, error);
        }
    };

    const handleBookClick = () => {
        if (isAuthLoading) return;

        if (!isAuthenticated) {
            void navigate(`/${ROUTES.LOGIN}`, {
                state: {
                    from: location.pathname,
                },
            });

            return;
        }
        reset();
        setOpenConfirmDialog(true);
    };

    const handleCloseConfirmDialog = () => {
        reset();
        setOpenConfirmDialog(false);
    };

    const {
        data: slot,
        isLoading: isSlotLoading,
        error: slotError,
    } = useGetSlotDetailsQuery(slotId!, {
        skip: !slotId,
    });

    const toggleSeat = (seatId: number) => {
        setSelectedSeatIds((prev) => {
            if (prev.includes(seatId)) {
                return prev.filter(
                    (selectedSeatId) => selectedSeatId !== seatId,
                );
            }

            if (prev.length >= MAX_SEATS) {
                return prev;
            }

            return [...prev, seatId];
        });
    };

    const movieSlug = slot?.movie.slug;
    const cinemaId = slot?.cinema.id;

    const { data: movie, isLoading: isMovieLoading } = useGetMovieBySlugQuery(
        movieSlug as string,
        {
            skip: !slot?.movie.slug,
        },
    );

    const { data: cinema, isLoading: isCinemaLoading } = useGetCinemaByIdQuery(
        cinemaId as number,
        {
            skip: !slot?.cinema.id,
        },
    );

    const {
        classes,
        cx,
        theme: { palette, breakpoints },
    } = useStyles({ img: movie?.coverImage });

    const isTab = useMediaQuery(breakpoints.up('xs'));

    if (
        slotError &&
        'status' in slotError &&
        slotError.status === STATUS_CODES.NOT_FOUND
    ) {
        return (
            <ErrorComponent
                variant="page"
                statusCode={STATUS_CODES.NOT_FOUND}
            />
        );
    }

    if (isSlotLoading || isMovieLoading || isCinemaLoading) {
        return <Loader />;
    }

    if (!slot || !movie || !cinema) {
        throw new Error(SERVER_ERROR_MESSAGES.SOMETHING_WENT_WRONG);
    }

    const selectedSeatLabels = selectedSeatIds
        .map((seatId) => {
            const seat = slot.seats.find((s) => s.id === seatId);
            if (!seat) return null;

            return `${generateSeatRowLabel(seat.seatRow)}${seat.seatNumber}`;
        })
        .filter(Boolean);

    return (
        <ContentLayout
            header={
                <Stack className={classes.header} spacing={6}>
                    <Typography
                        variant="h1"
                        lines={2}
                        className={classes.yellowGradient}
                    >
                        {movie.name}
                    </Typography>
                    <Stack spacing={2}>
                        <Box className={classes.detail}>
                            <AccessTime className={classes.icons} />
                            <Typography color={palette.text.primary}>
                                {durationFormatter(movie.duration)}
                            </Typography>
                        </Box>
                        <Box className={classes.detail}>
                            <LocationOn className={classes.icons} />
                            <Typography color={palette.text.primary} lines={2}>
                                {cinema.name}, {cinema.address},{' '}
                                {cinema.city.name}
                            </Typography>
                        </Box>
                    </Stack>
                    <SlotItem
                        time={slot.schedule}
                        price={slot.price}
                        language={slot.language}
                    />
                </Stack>
            }
            toolbar={
                <Box className={classes.detailsContainer}>
                    <Box className={classes.detail}>
                        <Box
                            className={cx(classes.seatLegend, classes.active)}
                        />
                        <Typography>: Available</Typography>
                    </Box>
                    <Box className={classes.detail}>
                        <Box
                            className={cx(classes.seatLegend, classes.reserved)}
                        />
                        <Typography>: Booked</Typography>
                    </Box>
                    <Box className={classes.detail}>
                        <Box
                            className={cx(classes.seatLegend, classes.selected)}
                        />
                        <Typography>: Selected</Typography>
                    </Box>
                </Box>
            }
            toolbarClassName={classes.toolbar}
        >
            <Stack sx={{ width: '100%' }}>
                <Stack alignItems="center">
                    <Typography className={classes.seatLimitText}>
                        Seat Limit:{' '}
                        <span className={classes.seatLimit}>{MAX_SEATS}</span>
                    </Typography>
                </Stack>
                <Stack className={classes.seatLayoutContainer}>
                    <Stack
                        alignItems="center"
                        justifyContent="center"
                        className={classes.seatsContainer}
                    >
                        <Stack spacing={20} alignItems="center">
                            <Box className={classes.screen} />
                            <SeatStructure
                                seatRows={cinema.rows}
                                seatsPerRow={cinema.seatsPerRow}
                                seatsBeforeGap={SEATS_BEFORE_GAP}
                                corridorGap={20}
                                seats={slot.seats}
                                activeSeats={slot.activeSeats}
                                selectedSeatIds={selectedSeatIds}
                                bookedSeats={slot.bookedSeats}
                                onToggleSeat={toggleSeat}
                                showSeatLabels={true}
                                showRowLabels={true}
                            />
                        </Stack>
                    </Stack>
                </Stack>
                <Stack>
                    <Box className={classes.seatsInfoContainer}>
                        <Typography variant="h3">Seats: </Typography>
                        <Stack className={classes.seatFooter}>
                            {selectedSeatLabels.length === 0 ? (
                                <Typography
                                    variant="button"
                                    color={palette.secondary.main}
                                >
                                    None Selected
                                </Typography>
                            ) : (
                                selectedSeatLabels.map((label, index) => (
                                    <Typography
                                        key={label}
                                        variant="button"
                                        color="secondary.main"
                                    >
                                        {label}
                                        {index !==
                                            selectedSeatLabels.length - 1 &&
                                            ','}
                                    </Typography>
                                ))
                            )}
                        </Stack>
                    </Box>
                    <Stack justifyContent="center" alignItems="center">
                        <Stack className={classes.bookingFooterContent}>
                            <Stack className={classes.priceContainer}>
                                <Typography variant="h2">
                                    Total Price:{' '}
                                </Typography>
                                <Typography
                                    variant="h3"
                                    color={palette.secondary.main}
                                >
                                    {numberFormatter(
                                        selectedSeatIds.length * slot.price,
                                        true,
                                        isTab
                                            ? EXPANDED_FORMATTER_OPTIONS
                                            : undefined,
                                    )}
                                </Typography>
                            </Stack>
                            <Button
                                variant="glow"
                                className={classes.bookTicketButton}
                                disabled={
                                    selectedSeatIds.length === 0 ||
                                    isBookingLoading
                                }
                                onClick={handleBookClick}
                            >
                                Book Tickets
                            </Button>
                        </Stack>
                    </Stack>
                </Stack>
            </Stack>
            <ConfirmDialog
                open={openConfirmDialog}
                onClose={handleCloseConfirmDialog}
                title="Confirm Booking"
                subtitle={`Do you wish to confirm booking for ${selectedSeatIds.length} seat(s)?`}
                dialogActions={
                    <>
                        {isError && (
                            <Typography
                                color="error"
                                sx={{ mr: 'auto', pl: 2 }}
                            >
                                {BOOKING_ERROR_MESSAGES.BOOKING_FAILED}
                            </Typography>
                        )}

                        <Button
                            onClick={handleCloseConfirmDialog}
                            disabled={isBookingLoading}
                        >
                            No
                        </Button>

                        <Button
                            variant="contained"
                            color="secondary"
                            onClick={() => void handleConfirmBooking()}
                            disabled={isBookingLoading}
                        >
                            Yes
                        </Button>
                    </>
                }
            />
        </ContentLayout>
    );
};
