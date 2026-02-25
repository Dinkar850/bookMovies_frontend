import { makeStyles } from 'tss-react/mui';

import { alpha } from '@mui/material';

export const useStyles = makeStyles<{ img?: string | null }>()(
    (
        {
            spacing,
            palette,
            breakpoints,
            typography: { pxToRem },
            mixins: { flexContainer },
        },
        { img },
    ) => ({
        header: {
            padding: spacing(4),
            position: 'relative',

            ...(img && {
                '&::before': {
                    content: '""',
                    position: 'absolute',
                    inset: 0,
                    backgroundImage: `
                        linear-gradient(
                            to right,
                            ${alpha(palette.background.dark, 0.95)} 0%,
                            ${alpha(palette.background.dark, 0.75)} 40%,
                            ${alpha(palette.background.dark, 0.25)} 65%,
                            transparent 100%
                        ),
                        url(${img})
                    `,
                    backgroundSize: 'cover',
                    opacity: 0.2,
                    zIndex: -1,
                },
            }),

            [breakpoints.up('xs')]: {
                padding: spacing(8, 6),
            },

            [breakpoints.up('sm')]: {
                padding: spacing(10, 6),
            },

            [breakpoints.up('md')]: {
                padding: spacing(12, 6),
            },
        },

        seatsInfoContainer: {
            ...flexContainer(spacing(3), 'center', 'center'),
            padding: spacing(4),
            width: '100%',
            backgroundColor: palette.background.dark,
        },

        seatLimitText: {
            padding: spacing(20),
            paddingBottom: spacing(6),
            fontSize: pxToRem(15),
            fontWeight: 700,
        },

        yellowGradient: {
            background: `linear-gradient(
                90deg,
                ${palette.secondary.light},
                ${palette.secondary.dark}
            )`,

            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            backgroundClip: 'text',
        },

        toolbar: {
            justifyContent: 'center',
        },

        icons: {
            color: palette.primary.light,
        },

        detailsContainer: {
            ...flexContainer(spacing(3), 'center'),
        },

        detail: {
            ...flexContainer(spacing(1), 'center'),
        },

        seat: {
            height: pxToRem(25),
            width: pxToRem(25),
            borderRadius: pxToRem(4),
            ...flexContainer(undefined, 'center', 'center'),
            fontSize: pxToRem(10),
        },

        seatLimit: {
            color: palette.secondary.main,
        },

        screen: {
            width: pxToRem(500),
            height: pxToRem(10),
            backgroundColor: palette.secondary.main,
            boxShadow: `0 ${pxToRem(16)} ${pxToRem(32)} ${alpha(palette.secondary.main, 0.6)}`,
        },

        seatsContainer: {
            minWidth: 'max-content',
            minHeight: 'max-content',
        },

        seatLayoutContainer: {
            width: '100%',
            height: '100%',
            overflow: 'auto',
            padding: spacing(20),
            paddingTop: 0,
        },

        seatLegend: {
            height: pxToRem(20),
            width: pxToRem(20),
            borderRadius: pxToRem(4),
        },

        active: {
            backgroundColor: palette.primary.main,

            '&:hover': {
                backgroundColor: alpha(palette.primary.light, 0.5),
            },
        },

        reserved: {
            border: 'none',
            color: alpha(palette.common.white, 0.5),
            backgroundColor: alpha(palette.primary.main, 0.5),
            pointerEvents: 'none',
            cursor: 'not-allowed',
        },

        selected: {
            border: 'none',
            backgroundColor: palette.secondary.main,
            color: palette.common.black,
            boxShadow: `0 ${pxToRem(2)} ${pxToRem(12)} ${alpha(palette.secondary.main, 0.6)}`,
        },

        bookTicketButton: {
            padding: spacing(3, 6),

            '&:disabled': {
                color: alpha(palette.common.black, 0.5),
            },

            [breakpoints.up('xs')]: {
                padding: spacing(6, 15),
            },

            [breakpoints.up('sm')]: {
                padding: spacing(6, 20),
            },
        },

        priceContainer: {
            ...flexContainer(spacing(3), 'center'),
        },

        bookingFooterContent: {
            padding: spacing(1.5, 1),
            width: '100%',
            ...flexContainer(undefined, 'center', 'space-between'),

            [breakpoints.up('xs')]: {
                padding: spacing(4, 10),
            },

            [breakpoints.up('sm')]: {
                padding: spacing(4, 20),
            },
        },

        seatFooter: {
            ...flexContainer(spacing(1)),
            flexWrap: 'wrap',
        },

        bookingFooter: {
            width: '100%',
            padding: spacing(4),
            backgroundColor: palette.common.black,
        },
    }),
);
