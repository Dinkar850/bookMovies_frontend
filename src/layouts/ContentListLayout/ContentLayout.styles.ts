import { makeStyles } from 'tss-react/mui';

import { alpha, drawerClasses } from '@mui/material';

import { HEADER_HEIGHT } from '@constants';

export const useStyles = makeStyles()(
    ({ spacing, palette, breakpoints, typography: { pxToRem } }) => ({
        outerContainer: {
            minHeight: `calc(120dvh - ${pxToRem(HEADER_HEIGHT)})`,
            display: 'flex',
            flexDirection: 'column',
        },

        toolbar: {
            backgroundColor: 'transparent',
            position: 'relative',
            padding: spacing(0, 2),
            borderTop: `${pxToRem(2)} solid ${alpha(palette.primary.light, 0.25)}`,
            borderBottom: `${pxToRem(2)} solid ${alpha(palette.primary.light, 0.25)}`,
            boxShadow: ` -${pxToRem(4)} 0 ${pxToRem(40)} ${alpha(palette.primary.light, 0.2)}`,

            [breakpoints.up('sm')]: {
                padding: spacing(0, 6),
            },
        },

        heading: {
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

        closeIcon: {
            position: 'absolute',
            top: pxToRem(6),
            left: pxToRem(6),
        },

        drawer: {
            width: pxToRem(300),
            flexShrink: 0,
            position: 'relative',

            [`& .${drawerClasses.paper}`]: {
                borderRight: `${pxToRem(1)} solid ${alpha(palette.primary.light, 0.25)}`,
                boxShadow: ` ${pxToRem(8)} 0 ${pxToRem(40)} ${alpha(palette.primary.light, 0.2)}`,
                backgroundColor: alpha(palette.background.dark, 0.7),
                backdropFilter: `blur(16px)`,
                width: pxToRem(300),
            },

            [breakpoints.up('xs')]: {
                width: pxToRem(400),

                [`& .${drawerClasses.paper}`]: {
                    width: pxToRem(400),
                },
            },

            [breakpoints.up('sm')]: {
                [`& .${drawerClasses.paper}`]: {
                    position: 'static',
                    backgroundColor: 'transparent',
                },
            },
        },
    }),
);
