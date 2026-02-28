import { makeStyles } from 'tss-react/mui';

export const useStyles = makeStyles()(
    ({ palette, mixins: { flexContainer }, spacing, breakpoints }) => ({
        iconsWrapper: {
            ...flexContainer(spacing(5), 'center', 'center'),
        },

        contentWrapper: {
            ...flexContainer(spacing(5), 'flex-start', undefined, 'column'),
            padding: spacing(10),
            backgroundColor: palette.background.paper,
            width: '100%',

            [breakpoints.up('sm')]: {
                ...flexContainer(undefined, 'center', 'space-between'),
            },
        },
    }),
);
