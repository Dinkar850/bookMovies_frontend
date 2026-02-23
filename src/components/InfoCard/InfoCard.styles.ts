import { makeStyles } from 'tss-react/mui';

import { alpha, cardContentClasses } from '@mui/material';

export const useStyles = makeStyles()(
    ({
        palette,
        breakpoints,
        spacing,
        mixins: { flexContainer },
        typography: { pxToRem },
    }) => ({
        card: {
            border: `${pxToRem(1)} solid ${alpha(palette.primary.light, 0.25)}`,
            width: '100%',
            height: '100%',
            ...flexContainer(undefined, undefined, undefined, 'column'),

            [`& .${cardContentClasses.root}`]: {
                flex: 1,
            },

            backgroundColor: alpha(palette.background.paper, 0.1),

            '&:hover': {
                boxShadow: `0 ${pxToRem(1)} ${pxToRem(48)} ${alpha(palette.primary.light, 0.4)}`,
            },
        },

        chipsContainer: {
            ...flexContainer(spacing(2)),
            flexWrap: 'wrap',
        },

        cardMedia: {
            height: pxToRem(240),
            transition: 'all 0.5s ease',

            [breakpoints.up('sm')]: {
                height: pxToRem(300),
            },

            [breakpoints.up('md')]: {
                height: pxToRem(320),
            },

            '&:hover': {
                transform: 'scale(1.03)',
            },
        },
    }),
);
