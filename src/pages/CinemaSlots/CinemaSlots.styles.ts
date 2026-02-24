import { makeStyles } from 'tss-react/mui';

export const useStyles = makeStyles()(
    ({
        spacing,
        palette,
        breakpoints,
        typography: { pxToRem },
        mixins: { flexContainer },
    }) => ({
        slotsHeading: {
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

        header: {
            padding: spacing(4),
            position: 'relative',

            [breakpoints.up('xs')]: {
                padding: spacing(8, 6),
            },

            [breakpoints.up('sm')]: {
                padding: spacing(10, 6),
            },

            [breakpoints.up('md')]: {
                padding: spacing(12, 6),
            },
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

        link: {
            color: palette.text.primary,
            textDecoration: 'none',
        },

        languages: {
            maxWidth: '100%',
            whiteSpace: 'normal',
            wordBreak: 'break-word',
            textAlign: 'center',

            [breakpoints.up('xs')]: {
                textAlign: 'left',
            },
        },

        listItem: {
            padding: spacing(8, 4),
            borderBottom: `${pxToRem(1)} solid ${palette.divider}`,

            [breakpoints.up('xs')]: {
                padding: spacing(10, 8),
            },
        },

        list: {
            width: '100%',

            '& > li:not(:last-child)': {
                borderBottom: `${pxToRem(1)} solid ${palette.divider}`,
            },
        },

        icons: {
            color: palette.primary.light,
        },

        detailsContainer: {
            ...flexContainer(spacing(3), 'center'),
        },

        detail: {
            ...flexContainer(spacing(1), 'center'),
        },

        filterContainer: {
            padding: spacing(2),
            ...flexContainer(spacing(1), 'center'),

            [breakpoints.up('xs')]: {
                gap: spacing(4),
            },
        },

        slotItemsContainer: {
            ...flexContainer(spacing(4)),
            flexWrap: 'wrap',
        },
    }),
);
