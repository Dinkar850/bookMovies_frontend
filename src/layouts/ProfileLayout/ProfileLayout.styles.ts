import { makeStyles } from 'tss-react/mui';

import { alpha } from '@mui/material';

export const useStyles = makeStyles()(
    ({
        typography: { pxToRem },
        mixins: { flexContainer },
        palette,
        spacing,
        breakpoints,
    }) => ({
        links: {
            ...flexContainer(spacing(4), 'center'),
            textDecoration: 'none',
            padding: spacing(4),
            color: palette.text.primary,
            borderRadius: pxToRem(10),
            boxShadow: `0 ${pxToRem(4)} ${pxToRem(12)} ${alpha(palette.primary.light, 0.2)}`,
            border: `${pxToRem(1)} solid ${alpha(palette.primary.light, 0.3)}`,
        },

        activeLink: {
            backgroundColor: alpha(palette.primary.main, 0.4),
        },

        header: {
            ...flexContainer(spacing(4), 'center'),
            padding: spacing(4, 1),
        },

        drawerContainer: {
            padding: spacing(4),
            paddingTop: spacing(16),

            [breakpoints.up('sm')]: {
                paddingTop: spacing(4),
            },
        },

        welcomeTextContainer: {
            ...flexContainer(spacing(2), 'center'),
        },
    }),
);
