import { Chip as MuiChip } from '@mui/material';

import { useStyles } from './Chip.styles';
import { ChipProps } from './Chip.types';

export const Chip = (props: ChipProps) => {
    const {
        textColor,
        backgroundColor,
        fontSize,
        applyBorder,
        height,
        paddingHorizontal,
        className,
        ...chipProps
    } = props;
    const { classes, cx } = useStyles({
        textColor,
        backgroundColor,
        fontSize,
        applyBorder,
        paddingHorizontal,
        height,
    });

    return <MuiChip className={cx(classes.chip, className)} {...chipProps} />;
};
