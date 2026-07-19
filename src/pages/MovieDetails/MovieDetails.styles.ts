import { makeStyles } from 'tss-react/mui';

import { alpha } from '@mui/material';

export const useStyles = makeStyles<{ img?: string | null }>()(
    (
        {
            spacing,
            palette,
            breakpoints,
            mixins: { flexContainer },
            typography: { pxToRem },
        },
        { img },
    ) => ({
        imageContainer: {
            height: pxToRem(450),
            maxWidth: pxToRem(300),
            borderRadius: pxToRem(20),
            overflow: 'hidden',
            boxShadow: `0 ${pxToRem(4)} ${pxToRem(52)} ${alpha(
                palette.primary.light,
                0.4,
            )}`,

            img: {
                width: '100%',
                height: '100%',
                objectFit: 'cover',
                transition: 'transform 0.5s ease',
            },

            '&:hover img': {
                transform: 'scale(1.03)',
            },
        },

        detailsContainer: {
            ...flexContainer(spacing(3), 'center'),
        },

        detail: {
            ...flexContainer(spacing(1), 'center'),
        },

        movieBanner: {
            ...flexContainer(spacing(4), 'center', undefined, 'column'),
            position: 'relative',
            padding: spacing(16, 10),
            boxShadow: `0 ${pxToRem(4)} ${pxToRem(52)} ${alpha(
                palette.primary.light,
                0.4,
            )}`,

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
                flexDirection: 'row',
                alignItems: 'center',
                gap: spacing(16),
            },

            [breakpoints.up('sm')]: {
                gap: spacing(20),
                padding: spacing(30, 32),
            },
        },

        mainContentContainer: {
            flex: 1,

            alignItems: 'center',

            [breakpoints.up('xs')]: {
                alignItems: 'flex-start',
            },
        },

        textContainer: {
            alignItems: 'center',
            maxWidth: '100%',

            [breakpoints.up('xs')]: {
                alignItems: 'flex-start',
            },
        },

        movieTitle: {
            maxWidth: '100%',
            textAlign: 'center',

            [breakpoints.up('xs')]: {
                textAlign: 'left',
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

        chipContainer: {
            ...flexContainer(spacing(2.5), undefined, 'center'),
            flexWrap: 'wrap',
            maxWidth: '100%',

            [breakpoints.up('xs')]: {
                justifyContent: 'flex-start',
            },
        },

        descriptionContainer: {
            padding: spacing(4, 10),
            paddingBottom: spacing(8),

            [breakpoints.up('xs')]: {
                padding: spacing(6, 12),
                paddingBottom: spacing(12),
            },

            [breakpoints.up('sm')]: {
                padding: spacing(10, 32),
                paddingBottom: spacing(20),
            },
        },

        dot: {
            width: pxToRem(6),
            height: pxToRem(6),
            borderRadius: '50%',
            backgroundColor: palette.secondary.main,
        },

        icons: {
            color: palette.primary.light,
        },
    }),
);
