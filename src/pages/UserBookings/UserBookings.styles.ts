import { makeStyles } from 'tss-react/mui';

export const useStyles = makeStyles()(({ palette, spacing, breakpoints }) => ({
    toolbar: {
        backgroundColor: palette.background.paper,
    },

    mainContainer: {
        padding: spacing(4),

        [breakpoints.up('xs')]: {
            padding: spacing(12),
        },

        [breakpoints.up('md')]: {
            padding: spacing(12, 20),
        },
    },
}));
