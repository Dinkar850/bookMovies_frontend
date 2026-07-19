import { makeStyles } from 'tss-react/mui';

import { alpha } from '@mui/material';

import { HEADER_HEIGHT } from '@constants';

export const useStyles = makeStyles()(
    ({
        spacing,
        palette,
        breakpoints,
        mixins: { flexContainer },
        typography: { pxToRem },
    }) => ({
        mainContainer: {
            gap: spacing(24),

            [breakpoints.up('sm')]: {
                gap: spacing(36),
            },
        },

        outerContainer: {
            height: `calc(100dvh - ${pxToRem(HEADER_HEIGHT)})`,
            boxShadow: `0 ${pxToRem(4)} ${pxToRem(52)} ${alpha(palette.primary.light, 0.4)}`,
        },

        innerContainer: {
            margin: 'auto',
            gap: spacing(6),
            position: 'relative',
            overflow: 'hidden',
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            transition: 'background-image 1.2s ease-in-out',
            height: '100%',
            width: '100%',

            // Background images
            '&::before': {
                content: '""',
                position: 'fixed',
                inset: 0,
                backgroundSize: 'cover',
                backgroundPosition: 'center',
                transition: 'opacity 1.2s ease-in-out',
                backgroundAttachment: 'fixed',
                opacity: 0.1,
                zIndex: -1,
            },

            // Overlay
            '&::after': {
                content: '""',
                position: 'absolute',
                inset: 0,
                zIndex: 1,

                background: `linear-gradient(
                180deg,
                ${alpha(palette.common.black, 0.8)},
                ${alpha(palette.background.dark, 0.9)},
                ${alpha(palette.common.black, 0.8)}
                )`,
            },

            // All content
            '& > *': {
                position: 'relative',
                zIndex: 2,
            },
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

        blueGradient: {
            background: `linear-gradient(
                90deg,
                ${palette.primary.light},
                ${palette.primary.dark}
            )`,

            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            backgroundClip: 'text',
        },

        buttonsContainer: {
            ...flexContainer(spacing(4), 'center', 'center'),
            borderTop: `${pxToRem(1)} solid ${palette.grey[500]}`,
            paddingTop: spacing(8),

            [breakpoints.up('xs')]: {
                gap: spacing(5),
            },

            [breakpoints.up('md')]: {
                gap: spacing(6),
            },
        },

        buttons: {
            padding: spacing(2, 4),

            [breakpoints.up('xs')]: {
                padding: spacing(3, 6),
                gap: spacing(5),
            },

            [breakpoints.up('md')]: {
                gap: spacing(6),
            },
        },

        cinemasButton: {
            '&:hover': {
                boxShadow: `0 ${pxToRem(1)} ${pxToRem(40)} ${alpha(palette.primary.light, 0.2)}`,
            },
        },

        statsContainer: {
            ...flexContainer(spacing(4), 'center', 'center'),

            [breakpoints.up('sm')]: {
                gap: spacing(8),
            },
        },
    }),
);
