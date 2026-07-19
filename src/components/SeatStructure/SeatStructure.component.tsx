import { Box, Stack, useTheme } from '@mui/material';

import { Seat } from '@components';
import { generateSeatRowLabel } from '@utils';

import { useStyles } from './SeatStructure.styles';
import { SeatStructureProps } from './SeatStructure.types';

export const SeatStructure = ({
    seats,
    selectedSeatIds,
    seatsBeforeCorridor,
    corridorGap,
    seatsGap = 1,
    showSeatLabels,
    showRowLabels,
    onToggleSeat,
}: SeatStructureProps) => {
    const {
        typography: { pxToRem },
    } = useTheme();

    const { classes } = useStyles();

    // Group seats by row
    const seatsByRow = seats.reduce<Record<number, typeof seats>>(
        (acc, seat) => {
            acc[seat.seatRow] = acc[seat.seatRow] || [];
            acc[seat.seatRow].push(seat);
            acc[seat.seatRow].sort((a, b) => a.seatNumber - b.seatNumber);

            return acc;
        },
        {},
    );

    return (
        <Stack spacing={seatsGap} alignItems="center">
            {Object.entries(seatsByRow)
                .sort(([a], [b]) => Number(a) - Number(b))
                .map(([rowNumber, rowSeats]) => (
                    <Stack
                        key={rowNumber}
                        direction="row"
                        spacing={seatsGap}
                        alignItems="center"
                    >
                        {showRowLabels && (
                            <Box className={classes.rowLabel}>
                                {generateSeatRowLabel(Number(rowNumber))}
                            </Box>
                        )}

                        <Stack direction="row" spacing={seatsGap}>
                            {rowSeats.map((seat, index) => {
                                const isGap =
                                    seatsBeforeCorridor &&
                                    (index + 1) % seatsBeforeCorridor === 0 &&
                                    index !== rowSeats.length - 1;

                                const isSelected =
                                    selectedSeatIds?.includes(seat.id) ?? false;

                                let uiStatus:
                                    | 'active'
                                    | 'reserved'
                                    | 'selected';

                                if (seat.status === 'A') {
                                    uiStatus = isSelected
                                        ? 'selected'
                                        : 'active';
                                } else {
                                    uiStatus = 'reserved';
                                }

                                return (
                                    <Seat
                                        key={seat.id}
                                        seatId={seat.id}
                                        status={uiStatus}
                                        label={
                                            showSeatLabels
                                                ? seat.seatNumber
                                                : undefined
                                        }
                                        onToggleSeat={
                                            uiStatus === 'active' ||
                                            uiStatus === 'selected'
                                                ? onToggleSeat
                                                : undefined
                                        }
                                        sx={{
                                            mr: isGap
                                                ? pxToRem(corridorGap)
                                                : 0,
                                        }}
                                    />
                                );
                            })}
                        </Stack>
                    </Stack>
                ))}
        </Stack>
    );
};
