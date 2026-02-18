import { makeStyles } from 'tss-react/mui';

import { alpha, popoverClasses } from '@mui/material';

export const useStyles = makeStyles()(
    ({
        typography: { pxToRem },
        mixins: { flexContainer },
        palette,
        spacing,
    }) => ({
        avatarName: {
            ...flexContainer(spacing(8), 'center', 'flex-start'),
        },

        infoRow: {
            ...flexContainer(spacing(3), 'center', 'flex-start'),
            minWidth: 0,

            '&:hover': {
                svg: {
                    color: palette.secondary.main,
                },
            },
        },

        popoverContainer: {
            flexDirection: 'column',
        },

        popover: {
            [`& .${popoverClasses.paper}`]: {
                width: pxToRem(355),
                borderRadius: pxToRem(20),
                overflow: 'visible',
                backgroundColor: alpha(palette.background.dark, 0.9),
                backgroundImage: `linear-gradient(
            to top,
            ${alpha(palette.secondary.main, 0.08)} 0%,
            ${alpha(palette.primary.light, 0.06)} 20%,
            transparent 45%
        )`,
            },
        },

        infoText: {
            flex: '1 1 auto',
            minWidth: 0,
            color: palette.text.secondary,
        },

        divider: {
            opacity: 0.5,
        },

        infoIcon: {
            display: 'flex',
            color: palette.primary.light,
            padding: spacing(1.5),
            borderRadius: pxToRem(5),
            backgroundColor: palette.primary.main,
            flex: '0 0 auto',
            minWidth: 0,

            svg: {
                fontSize: pxToRem(16),
            },
        },

        popoverButtons: {
            justifyContent: 'flex-start',
            gap: pxToRem(10),
            width: '100%',
            padding: spacing(2.5, 4.5),
            borderRadius: pxToRem(12),
            color: palette.common.white,

            svg: {
                color: palette.secondary.main,
            },

            '&:hover': {
                backgroundColor: palette.primary.main,
            },
        },

        logoutButton: {
            color: palette.error.main,

            svg: {
                color: palette.error.main,
            },

            '&:hover': {
                backgroundColor: alpha(palette.error.main, 0.15),
                color: palette.error.light,

                svg: {
                    color: palette.error.light,
                },
            },
        },

        memeberChip: {
            padding: spacing(1),
            backgroundColor: alpha(palette.secondary.dark, 0.3),
            color: palette.secondary.main,
            border: `${pxToRem(1)}, solid, ${palette.secondary.main}`,
            height: pxToRem(20),
            width: pxToRem(75),

            span: {
                fontSize: pxToRem(10),
            },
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
    }),
);
