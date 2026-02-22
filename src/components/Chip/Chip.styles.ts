import { makeStyles } from 'tss-react/mui';

import { alpha } from '@mui/material';

import { ChipProps } from './Chip.types';

export const useStyles = makeStyles<ChipProps>()(
    (
        { palette, typography: { pxToRem } },
        {
            backgroundColor,
            textColor,
            height,
            applyBorder,
            fontSize,
            paddingHorizontal,
        },
    ) => ({
        chip: {
            ...(backgroundColor && {
                backgroundColor: alpha(backgroundColor, 0.2),
            }),

            ...(textColor && {
                color: textColor,
            }),

            ...(height && {
                height: pxToRem(height),
            }),

            border: applyBorder
                ? `${pxToRem(1)} solid ${textColor ?? palette.text.primary}`
                : 'none',

            ...(fontSize && {
                span: {
                    fontSize: pxToRem(fontSize),
                    fontWeight: 700,
                    paddingInline: pxToRem(paddingHorizontal ?? 12),
                },
            }),
        },
    }),
);
