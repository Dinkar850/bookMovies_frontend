import { makeStyles } from 'tss-react/mui';

import { alpha } from '@mui/material/styles';

import { GlassCardProps } from './GlassCard.types';

export const useStyles = makeStyles<GlassCardProps>()(
    (
        { palette, typography: { pxToRem } },
        { blurIntensity, borderRadius, applyShadow, applyBorder },
    ) => ({
        glassCard: {
            display: 'flex',
            borderRadius: pxToRem(borderRadius ?? 20),
            backdropFilter: `blur(${blurIntensity ?? 16}px)`,

            border: applyBorder
                ? `${pxToRem(1)} solid ${alpha(palette.primary.light, 0.25)}`
                : 'none',

            boxShadow: applyShadow
                ? `0 ${pxToRem(1)} ${pxToRem(80)} ${alpha(palette.primary.light, 0.25)}`
                : 'none',
        },
    }),
);
