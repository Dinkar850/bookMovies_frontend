import { Box } from '@mui/material';

import { useStyles } from './GlassCard.styles';
import { GlassCardProps } from './GlassCard.types';

/**
 * A reusable glassmorphism wrapper around MUI's Box component
 */
export const GlassCard = (props: GlassCardProps) => {
    const {
        className,
        blurIntensity,
        borderRadius,
        applyBorder,
        applyShadow,
        ...boxProps
    } = props;
    const { classes, cx } = useStyles({
        blurIntensity,
        borderRadius,
        applyBorder,
        applyShadow,
    });

    return <Box {...boxProps} className={cx(classes.glassCard, className)} />;
};
