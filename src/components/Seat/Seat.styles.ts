import { makeStyles } from 'tss-react/mui';

import { alpha } from '@mui/material';

export const useStyles = makeStyles()(
    ({ palette, typography: { pxToRem }, mixins: { flexContainer } }) => ({
        seat: {
            height: pxToRem(25),
            width: pxToRem(25),
            borderRadius: pxToRem(4),
            ...flexContainer(undefined, 'center', 'center'),
            fontSize: pxToRem(10),
        },

        active: {
            backgroundColor: palette.primary.main,
            color: palette.text.primary,

            '&:hover': {
                backgroundColor: alpha(palette.primary.light, 0.5),
                cursor: 'pointer',
            },
        },

        reserved: {
            border: 'none',
            color: alpha(palette.common.white, 0.5),
            backgroundColor: alpha(palette.primary.main, 0.4),
            pointerEvents: 'none',
            cursor: 'not-allowed',
        },

        selected: {
            border: 'none',
            backgroundColor: palette.secondary.main,
            color: palette.common.black,
            boxShadow: `0 ${pxToRem(2)} ${pxToRem(12)} ${alpha(palette.secondary.main, 0.6)}`,
        },
    }),
);
