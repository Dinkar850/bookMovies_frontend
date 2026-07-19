import { makeStyles } from 'tss-react/mui';

export const useStyles = makeStyles()(
    ({
        spacing,
        palette,
        typography: { pxToRem },
        mixins: { flexContainer },
    }) => ({
        mainContainer: {
            width: '100%',
            margin: 'auto',
            padding: spacing(6),
            paddingTop: spacing(10),
            maxWidth: pxToRem(800),
        },

        snackbar: {
            backgroundColor: palette.success.light,
            color: palette.success.contrastText,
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

        infoText: {
            flex: '1 1 auto',
            minWidth: 0,
        },

        avatar: {
            fontSize: pxToRem(100),
        },

        infoIcon: {
            display: 'flex',
            color: palette.primary.light,
            padding: spacing(1.5),
            borderRadius: pxToRem(5),
            backgroundColor: palette.background.paper,
            flex: '0 0 auto',
            minWidth: 0,

            svg: {
                fontSize: pxToRem(24),
            },
        },
    }),
);
