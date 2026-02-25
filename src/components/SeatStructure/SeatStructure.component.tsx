import { Box, Stack, useTheme } from '@mui/material';

import { Seat } from '@components';
import { generateSeatRowLabel } from '@utils';

import { buildSeatRowMap } from './SeatStructure.helpers';
import { useStyles } from './SeatStructure.styles';
import { SeatStructureProps } from './SeatStructure.types';

export const SeatStructure = (props: SeatStructureProps) => {
    const {
        seats,
        activeSeats,
        selectedSeatIds,
        bookedSeats,
        seatsBeforeGap,
        corridorGap,
        seatsGap = 1,
        showSeatLabels,
        showRowLabels,
        onToggleSeat,
    } = props;
    const seatRowMap = buildSeatRowMap({
        seats,
        activeSeats,
        selectedSeatIds,
        bookedSeats,
    });
    const {
        typography: { pxToRem },
    } = useTheme();

    const { classes } = useStyles();

    return (
        <Stack spacing={seatsGap} alignItems="center">
            {Array.from(seatRowMap.entries())
                .sort(([rowA], [rowB]) => rowA - rowB)
                .map(([rowNumber, rowSeats]) => (
                    <Stack
                        key={rowNumber}
                        direction="row"
                        spacing={seatsGap}
                        alignItems="center"
                    >
                        {showRowLabels && (
                            <Box className={classes.rowLabel}>
                                {generateSeatRowLabel(rowNumber)}
                            </Box>
                        )}

                        <Stack direction="row" spacing={seatsGap}>
                            {rowSeats.map((seat, index) => {
                                const isGap =
                                    (index + 1) % seatsBeforeGap === 0 &&
                                    index !== rowSeats.length - 1;

                                return (
                                    <Seat
                                        key={seat.id}
                                        seatId={seat.id}
                                        status={seat.status}
                                        label={
                                            showSeatLabels
                                                ? seat.seatNumber
                                                : undefined
                                        }
                                        onToggleSeat={
                                            seat.status === 'active' ||
                                            seat.status === 'selected'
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
