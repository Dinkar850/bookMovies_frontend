import { makeStyles } from 'tss-react/mui';

import { alpha } from '@mui/material';

import loginBg from '@assets/images/movie-roll-bg.webp';

export const useStyles = makeStyles()(
    ({ palette, spacing, breakpoints, typography: { pxToRem } }) => ({
        outerContainer: {
            position: 'relative',
            minHeight: `calc(100dvh - ${pxToRem(64)})`,
            width: '100%',
            display: 'flex',
            padding: spacing(2, 0),
            alignItems: 'flex-start',

            '&::before': {
                content: '""',
                backgroundImage: `url(${loginBg})`,
                zIndex: -1,
                position: 'fixed',
                inset: 0,
                backgroundSize: 'cover',
                opacity: 0.05,
            },

            [breakpoints.up('xs')]: {
                padding: spacing(10),
            },
        },

        innerContainer: {
            margin: 'auto',
            width: '100%',
            overflow: 'hidden',
            flexDirection: 'column',
            display: 'flex',

            [breakpoints.up('xs')]: {
                width: '80%',
            },

            [breakpoints.up('sm')]: {
                width: '80%',
                flexDirection: 'row',
                gap: 0,
            },
        },

        imageWrapper: {
            position: 'relative',
            overflow: 'hidden',
            width: '100%',
            flex: 1,

            // Underline below image wrapper
            background: `linear-gradient(
                        to right,
                        ${palette.background.dark},
                        ${palette.primary.light},
                        ${palette.background.dark}
                    )`,

            backgroundRepeat: 'no-repeat',
            backgroundSize: `100% ${pxToRem(3)}`,
            backgroundPosition: 'bottom',

            '&::before': {
                content: '""',
                position: 'absolute',
                inset: 0,
                backgroundImage: `linear-gradient(to bottom, ${alpha(palette.background.dark, 0.7)}, ${alpha(palette.background.dark, 0.8)}, transparent), url(${loginBg})`,
                backgroundSize: 'cover',
                opacity: 0.2,
                zIndex: -1,
                transition: 'transform 0.4s ease',
            },

            '&:hover': {
                '&::before': {
                    transform: 'scale(1.05)',
                },
            },

            [breakpoints.up('sm')]: {
                width: '45%',
                background: 'none',

                '&::before': {
                    opacity: 0.4,
                },
            },
        },

        mainTextContainer: {
            width: '100%',
            padding: spacing(8),
            paddingBottom: spacing(12),

            [breakpoints.up('sm')]: {
                padding: spacing(8),
            },
        },

        formWrapper: {
            flex: 1,
            padding: spacing(10, 5),

            [breakpoints.up('sm')]: {
                padding: spacing(36, 15),
            },

            [breakpoints.up('sm')]: {
                padding: spacing(36, 15),
            },
        },

        highlight: {
            color: palette.text.primary,
        },

        link: {
            textDecoration: 'none',
            color: palette.secondary.main,
            transition: 'all ease 0.3s',
            borderBottom: '1px solid transparent',

            '&:hover': {
                borderColor: palette.secondary.main,
                fontWeight: 800,
            },
        },
    }),
);
