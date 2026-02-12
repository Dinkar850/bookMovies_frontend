import { makeStyles } from 'tss-react/mui';

import { alpha } from '@mui/material/styles';

import { GlassCardProps } from './GlassCard.types';

export const useStyles = makeStyles<GlassCardProps>()(
    (
        { spacing, palette, typography: { pxToRem } },
        { blurIntensity, borderRadius, applyShadow, applyBorder, padding },
    ) => ({
        glassCard: {
            display: 'flex',
            borderRadius: borderRadius ? pxToRem(borderRadius) : pxToRem(20),
            padding: padding ? spacing(padding) : 0,

            backdropFilter: blurIntensity
                ? `blur(${blurIntensity}px)`
                : `blur(14px)`,

            ...(applyBorder && {
                border: `${pxToRem(1)} solid ${alpha(palette.primary.light, 0.25)}`,
            }),

            ...(applyShadow && {
                boxShadow: `0 ${pxToRem(1)} ${pxToRem(80)} ${alpha(palette.primary.light, 0.25)}`,
            }),
        },
    }),
);
