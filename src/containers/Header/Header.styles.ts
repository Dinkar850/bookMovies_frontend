import { makeStyles } from 'tss-react/mui';

import { alpha } from '@mui/material';

import { HEADER_HEIGHT } from '@constants';

export const useStyles = makeStyles()(
    ({
        palette,
        breakpoints,
        spacing,
        typography: { pxToRem },
        mixins: { flexContainer },
    }) => ({
        appBar: {
            background: `linear-gradient(
                        90deg,
                        ${alpha(palette.background.dark, 0.92)} 0%,
                        ${alpha(palette.primary.main, 0.2)} 48%,
                        ${alpha(palette.primary.main, 0.2)} 52%,
                        ${alpha(palette.background.dark, 0.92)} 100%
                    )`,

            borderBottom: `${pxToRem(2)} solid ${alpha(palette.primary.light, 0.2)}`,
            boxShadow: `0 ${pxToRem(2)} ${pxToRem(100)} ${alpha(palette.primary.light, 0.35)}`,
            padding: spacing(0, 2),

            [breakpoints.up('xs')]: {
                padding: spacing(0, 3),
            },
        },

        toolbar: {
            height: pxToRem(HEADER_HEIGHT),
        },

        mainContainer: {
            ...flexContainer(undefined, 'center', 'space-between'),
            width: '100%',
        },

        innerContainer: {
            ...flexContainer(undefined, 'center'),

            [breakpoints.up('xs')]: {
                gap: spacing(6),
            },
        },

        locationContainer: {
            ...flexContainer(spacing(3), 'center'),
        },

        locationSelector: {
            padding: spacing(2),

            '&:hover': {
                backgroundColor: alpha(palette.primary.main, 0.5),

                svg: {
                    color: palette.common.white,
                },
            },
        },

        locationText: {
            display: 'none',

            [breakpoints.up('xs')]: {
                ...flexContainer(spacing(1), 'flex-start', 'center', 'column'),
            },
        },

        locationIcon: {
            padding: spacing(2),
            backgroundColor: palette.primary.main,
            borderRadius: '50%',
            display: 'flex',
        },

        avatarOuterRing: {
            borderRadius: '50%',
            background: palette.secondary.main,
            padding: spacing(0.5),

            '&:hover': {
                boxShadow: `0 0 ${pxToRem(24)} ${alpha(palette.secondary.light, 0.5)}`,
            },
        },

        avatarGlow: {
            boxShadow: `0 0 ${pxToRem(24)} ${alpha(palette.secondary.light, 0.5)}`,
        },

        avatarInnerRing: {
            borderRadius: '50%',
            background: palette.background.paper,
            padding: spacing(0.75),
        },

        loginButton: {
            padding: spacing(2, 5),
            borderRadius: pxToRem(30),
        },
    }),
);
