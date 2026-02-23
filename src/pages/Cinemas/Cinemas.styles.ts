import { makeStyles } from 'tss-react/mui';

import { alpha, autocompleteClasses } from '@mui/material';

import { HEADER_HEIGHT } from '@constants';

import { CINEMA_OPTIONS_PER_LIST } from './Cinemas.constants';

export const useStyles = makeStyles()(
    ({ spacing, palette, breakpoints, typography: { pxToRem } }) => ({
        outerContainer: {
            minHeight: `calc(100dvh - ${pxToRem(HEADER_HEIGHT)})`,
            display: 'flex',
            flexDirection: 'column',
        },

        toolbar: {
            backgroundColor: 'transparent',
            position: 'relative',
            padding: spacing(1, 2),
            borderTop: `${pxToRem(2)} solid ${alpha(palette.primary.light, 0.25)}`,
            borderBottom: `${pxToRem(2)} solid ${alpha(palette.primary.light, 0.25)}`,
            boxShadow: ` -${pxToRem(4)} 0 ${pxToRem(40)} ${alpha(palette.primary.light, 0.2)}`,

            [breakpoints.up('sm')]: {
                padding: spacing(1, 6),
            },
        },

        autocompleteRoot: {
            padding: spacing(2),
            flex: 1,
            width: '100%',
            textAlign: 'center',
        },

        autocompletePopper: {
            [`& .${autocompleteClasses.listbox}`]: {
                maxHeight: pxToRem(CINEMA_OPTIONS_PER_LIST * 61),
                overflowY: 'auto',
            },
        },

        cinemaHeading: {
            padding: spacing(4),
            paddingBottom: spacing(6),
            paddingLeft: spacing(6),

            [breakpoints.up('xs')]: {
                padding: spacing(8, 6),
            },

            [breakpoints.up('md')]: {
                padding: spacing(10, 6),
            },
        },

        skeletonItem: {
            height: pxToRem(200),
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

        card: {
            overflow: 'hidden',
            transition: 'box-shadow 0.3s ease',
        },

        textField: {
            margin: '0 auto',
            borderColor: 'white',
        },

        cardsContainer: {
            flex: 1,
            padding: spacing(5),

            [breakpoints.up('xs')]: {
                padding: spacing(8),
            },

            [breakpoints.up('sm')]: {
                padding: spacing(12),
            },

            [breakpoints.up('md')]: {
                padding: spacing(16),
            },
        },

        noDecoration: {
            textDecoration: 'none',
        },

        optionItem: {
            borderBottom: `${pxToRem(1)} solid ${alpha(palette.divider, 0.5)}`,
            cursor: 'pointer',
            padding: spacing(4.5),

            '&:last-of-type': {
                borderBottom: 'none',
                borderBottomLeftRadius: pxToRem(20),
                borderBottomRightRadius: pxToRem(20),
            },

            '&:first-of-type': {
                borderTopLeftRadius: pxToRem(20),
                borderTopRightRadius: pxToRem(20),
            },

            '&:hover': {
                backgroundColor: alpha(palette.primary.main, 0.6),
            },
        },
    }),
);
