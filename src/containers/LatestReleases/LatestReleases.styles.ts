import { makeStyles } from 'tss-react/mui';

export const useStyles = makeStyles()(
    ({ palette, mixins: { flexContainer }, typography: { pxToRem } }) => ({
        card: {
            overflow: 'hidden',
            transition: 'box-shadow 0.3s ease',
        },

        heading: {
            ...flexContainer(undefined, 'center', 'space-between'),
        },

        noDecoration: {
            textDecoration: 'none',
        },

        skeletonItem: {
            height: pxToRem(320),
        },

        yellowLink: {
            color: palette.secondary.main,
            textDecoration: 'none',
            transition: 'text-shadow 0.2s ease, border-bottom 0.2s ease',

            '&:hover': {
                borderBottom: `${pxToRem(1)} solid ${palette.secondary.main}`,
                textShadow: `0 0 ${pxToRem(16)} ${palette.secondary.light}`,
            },
        },
    }),
);
