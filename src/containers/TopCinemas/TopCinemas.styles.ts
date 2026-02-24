import { makeStyles } from 'tss-react/mui';

import { alpha } from '@mui/material';

import cinemaSeats from '@assets/images/cinema-seats.webp';

export const useStyles = makeStyles()(
    ({
        palette,
        spacing,
        mixins: { flexContainer },
        typography: { pxToRem },
    }) => ({
        mainContainer: {
            paddingTop: spacing(11),
            paddingBottom: spacing(18),
            position: 'relative',
            boxShadow: `0 -${pxToRem(4)} ${pxToRem(52)} ${alpha(palette.primary.light, 0.4)}`,

            '&::before': {
                content: '""',
                position: 'absolute',
                inset: 0,
                backgroundImage: `linear-gradient(to bottom, ${alpha(palette.background.dark, 0.1)}, ${alpha(palette.background.dark, 0.15)}, transparent), url(${cinemaSeats})`,
                backgroundSize: 'cover',
                opacity: 0.2,
                zIndex: -1,
                transition: 'transform 0.4s ease',
            },
        },

        skeletonItem: {
            height: pxToRem(200),
        },

        card: {
            backdropFilter: `blur(8px)`,
        },

        heading: {
            ...flexContainer(undefined, 'center', 'space-between'),
        },

        noDecoration: {
            textDecoration: 'none',
        },

        yellowLink: {
            color: palette.secondary.main,

            '&:hover': {
                borderBottom: `${pxToRem(1)} solid ${palette.secondary.main}`,
                textShadow: `0 0 ${pxToRem(16)} ${palette.secondary.light}`,
            },
        },
    }),
);
