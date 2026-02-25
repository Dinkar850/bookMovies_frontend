import { Box } from '@mui/material';

import { useStyles } from './Seat.styles';
import { SeatProps } from './Seat.types';

export const Seat = (props: SeatProps) => {
    const {
        seatId,
        status,
        label,
        size,
        labelSize,
        onToggleSeat,
        ...boxProps
    } = props;

    const { classes, cx } = useStyles({ size, labelSize });

    const isInteractive = Boolean(onToggleSeat);
    const isDisabled = status === 'reserved';

    return (
        <Box
            {...boxProps}
            component={isInteractive ? 'button' : 'div'}
            type={isInteractive ? 'button' : undefined}
            disabled={isInteractive ? isDisabled : undefined}
            onClick={
                isInteractive && !isDisabled
                    ? () => onToggleSeat?.(seatId!)
                    : undefined
            }
            className={cx(
                classes.seat,
                status === 'active' && classes.active,
                status === 'reserved' && classes.reserved,
                status === 'selected' && classes.selected,
            )}
        >
            {label}
        </Box>
    );
};
