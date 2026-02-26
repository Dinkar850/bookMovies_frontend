import { useState } from 'react';

import { useDispatch, useSelector } from 'react-redux';
import { useLocation, useNavigate, useParams } from 'react-router-dom';

import { AccessTime, LocationOn } from '@mui/icons-material';
import {
    Alert,
    Box,
    Button,
    Snackbar,
    Stack,
    Typography,
    useMediaQuery,
} from '@mui/material';

import {
    ConfirmDialog,
    Error as ErrorComponent,
    Loader,
    Seat,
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
import { clearSelectedSeats, setSelectedSeats } from '@slice';
import { RootState } from '@store';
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

    const navigate = useNavigate();
    const location = useLocation();
    const dispatch = useDispatch();

    const selectedSeatIds = useSelector((state: RootState) =>
        slotId ? (state.seatSelection.selectedSeatsBySlot[slotId] ?? []) : [],
    );

    const [openErrorSnackbar, setOpenErrorSnackbar] = useState(false);

    const { isAuthenticated, isAuthLoading } = useAuth();
    const [createBooking, { isLoading: isBookingLoading }] =
        useCreateBookingMutation();

    const handleConfirmBooking = async () => {
        if (!slotId || selectedSeatIds.length === 0) return;

        try {
            await createBooking({
                slotId,
                seatIds: selectedSeatIds,
            }).unwrap();

            setOpenConfirmDialog(false);
            dispatch(clearSelectedSeats(slotId));
            void navigate(`/${ROUTES.USER}/${ROUTES.BOOKINGS}`);
        } catch (error) {
            console.error(BOOKING_ERROR_MESSAGES.BOOKING_FAILED, error);
            setOpenErrorSnackbar(true);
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
        setOpenConfirmDialog(true);
    };

    const {
        data: slot,
        isLoading: isSlotLoading,
        error: slotError,
    } = useGetSlotDetailsQuery(slotId!, {
        skip: !slotId,
    });

    const toggleSeat = (seatId: number) => {
        if (!slotId) return;

        let updatedSeats: number[];

        if (selectedSeatIds.includes(seatId)) {
            updatedSeats = selectedSeatIds.filter((sId) => sId !== seatId);
        } else {
            if (selectedSeatIds.length >= MAX_SEATS) return;
            updatedSeats = [...selectedSeatIds, seatId];
        }

        dispatch(
            setSelectedSeats({
                slotId,
                seatIds: updatedSeats,
            }),
        );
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
                        <Seat status="active" />
                        <Typography>: Available</Typography>
                    </Box>
                    <Box className={classes.detail}>
                        <Seat status="reserved" />
                        <Typography>: Booked</Typography>
                    </Box>
                    <Box className={classes.detail}>
                        <Seat status="selected" />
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
                                seatsBeforeCorridor={SEATS_BEFORE_GAP}
                                corridorGap={20}
                                seats={slot.seats}
                                selectedSeatIds={selectedSeatIds}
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
                                    No seats Selected
                                </Typography>
                            ) : (
                                <Typography
                                    variant="button"
                                    color="secondary.main"
                                >
                                    {selectedSeatLabels.join(', ')}
                                </Typography>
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
                onClose={() => setOpenConfirmDialog(false)}
                title="Confirm Booking"
                subtitle={`Do you wish to confirm booking for ${selectedSeatIds.length} seat(s)?`}
                dialogActions={
                    <>
                        <Button
                            onClick={() => setOpenConfirmDialog(false)}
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
        </ContentLayout>
    );
};
