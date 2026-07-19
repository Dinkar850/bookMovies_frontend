import { makeStyles } from 'tss-react/mui';

export const useStyles = makeStyles()(
    ({
        spacing,
        palette,
        typography: { pxToRem },
        mixins: { flexContainer },
    }) => ({
        slotContainer: {
            padding: spacing(1.5),
            borderRadius: pxToRem(8),
            border: `${pxToRem(2)} solid ${palette.secondary.main}`,
            width: pxToRem(136),
        },

        detailsContainer: {
            ...flexContainer(undefined, undefined, 'space-between'),
            width: '100%',
        },

        language: {
            maxWidth: pxToRem(80),
        },
    }),
);
