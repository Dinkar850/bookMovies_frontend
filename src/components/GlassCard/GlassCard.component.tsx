import { Box } from '@mui/material';

import { useStyles } from './GlassCard.styles';
import { GlassCardProps } from './GlassCard.types';

/**
 * A reusable glassmorphism wrapper
 */
export const GlassCard = ({
    blurIntensity,
    borderRadius,
    applyShadow = true,
    applyBorder = true,
    padding,
    className,
    ...boxProps
}: GlassCardProps) => {
    const { classes, cx } = useStyles({
        blurIntensity,
        borderRadius,
        applyShadow,
        applyBorder,
        padding,
    });

    return <Box {...boxProps} className={cx(classes.glassCard, className)} />;
};
