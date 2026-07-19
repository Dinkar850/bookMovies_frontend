import { makeStyles } from 'tss-react/mui';

import { alpha } from '@mui/material';

import { CardProps } from './Card.types';

export const useStyles = makeStyles<CardProps>()(
    ({ palette, typography: { pxToRem } }, { applyShadow, borderRadius }) => ({
        card: {
            ...(applyShadow && {
                boxShadow: `0 ${pxToRem(1)} ${pxToRem(16)} ${alpha(palette.primary.light, 0.3)}`,
            }),

            ...(borderRadius && {
                borderRadius,
            }),
        },
    }),
);
