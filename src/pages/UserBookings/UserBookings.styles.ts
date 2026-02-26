import { makeStyles } from 'tss-react/mui';

import { alpha } from '@mui/material';

export const useStyles = makeStyles()(
    ({
        palette,
        spacing,
        breakpoints,
        typography: { pxToRem },
        mixins: { flexContainer },
    }) => ({
        toolbar: {
            backgroundColor: palette.background.paper,
        },

        mainContainer: {
            padding: spacing(4),

            [breakpoints.up('xs')]: {
                padding: spacing(12),
            },

            [breakpoints.up('md')]: {
                padding: spacing(12, 20),
            },
        },

        bookingCardFooter: {
            ...flexContainer(undefined, 'center', 'space-between'),
        },

        slotDetailsContainer: {
            ...flexContainer(spacing(3), 'center'),
        },

        dot: {
            width: pxToRem(6),
            height: pxToRem(6),
            borderRadius: '50%',
            backgroundColor: palette.primary.light,
        },

        cancelButton: {
            backgroundColor: palette.error.dark,
            color: palette.common.white,

            [breakpoints.up('xs')]: {
                padding: spacing(4, 8),
            },

            '&:hover': {
                backgroundColor: palette.error.main,
            },
        },

        bookingContainer: {
            width: '100%',
            padding: spacing(6),
        },

        imageContainer: {
            height: pxToRem(180),
            maxWidth: pxToRem(120),
            borderRadius: pxToRem(20),
            overflow: 'hidden',
            boxShadow: `0 ${pxToRem(4)} ${pxToRem(20)} ${alpha(
                palette.primary.light,
                0.4,
            )}`,

            img: {
                transition: 'transform 0.5s ease',
            },

            '&:hover img': {
                transform: 'scale(1.03)',
            },
        },

        detailsContainer: {
            ...flexContainer(spacing(6), 'center'),

            [breakpoints.up('md')]: {
                gap: spacing(12),
            },
        },

        detail: {
            ...flexContainer(spacing(1), 'center'),
        },

        icons: {
            color: palette.primary.light,
        },

        bookingCardHeader: {
            ...flexContainer(undefined, 'center', 'space-between'),
            width: '100%',
        },

        yellow: {
            color: palette.secondary.main,
        },
    }),
);
