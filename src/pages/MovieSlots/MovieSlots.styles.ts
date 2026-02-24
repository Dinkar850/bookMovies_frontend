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

        link: {
            color: palette.text.primary,
            textDecoration: 'none',
        },

        listItem: {
            padding: spacing(8, 4),

            [breakpoints.up('xs')]: {
                padding: spacing(10, 8),
            },
        },

        list: {
            width: '100%',

            '& > li:not(:last-child)': {
                borderBottom: `${pxToRem(1)} solid ${palette.divider}`,
            },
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

        chipContainer: {
            ...flexContainer(spacing(2.5), undefined, 'center'),
            flexWrap: 'wrap',
            maxWidth: '100%',

            [breakpoints.up('xs')]: {
                justifyContent: 'flex-start',
            },
        },

        languages: {
            maxWidth: '100%',
            whiteSpace: 'normal',
            wordBreak: 'break-word',
            textAlign: 'center',

            [breakpoints.up('xs')]: {
                textAlign: 'left',
            },
        },

        dot: {
            width: pxToRem(6),
            height: pxToRem(6),
            borderRadius: '50%',
            backgroundColor: palette.secondary.main,
        },

        filterContainer: {
            padding: spacing(2),
            ...flexContainer(spacing(1), 'center'),

            [breakpoints.up('xs')]: {
                gap: spacing(4),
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

        slotItemsContainer: {
            ...flexContainer(spacing(4)),
            flexWrap: 'wrap',
        },
    }),
);
