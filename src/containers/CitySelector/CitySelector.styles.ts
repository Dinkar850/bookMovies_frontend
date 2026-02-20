import { makeStyles } from 'tss-react/mui';

import {
    alpha,
    autocompleteClasses,
    modalClasses,
    outlinedInputClasses,
} from '@mui/material';

import { OPTIONS_PER_LIST } from './CitySelector.constants';

export const useStyles = makeStyles()(
    ({
        typography: { pxToRem },
        breakpoints,
        palette,
        spacing,
        mixins: { flexContainer },
    }) => ({
        modal: {
            width: '90%',
            margin: `${pxToRem(6)} auto`,

            [`& .${modalClasses.backdrop}`]: {
                backgroundColor: alpha(palette.common.black, 0.65),
            },

            [breakpoints.up('xs')]: {
                width: '60%',
            },

            [breakpoints.up('lg')]: {
                width: '40%',
            },
        },

        optionItem: {
            borderBottom: `${pxToRem(1)} solid ${alpha(palette.divider, 0.5)}`,
            cursor: 'pointer',
            padding: spacing(4),

            svg: {
                color: palette.secondary.main,
            },

            '&:last-of-type': {
                borderBottom: 'none',
                borderBottomLeftRadius: pxToRem(20),
                borderBottomRightRadius: pxToRem(20),
            },

            '&:first-of-type': {
                borderTopLeftRadius: pxToRem(20),
                borderTopRightRadius: pxToRem(20),
            },

            '&:hover': {
                backgroundColor: alpha(palette.primary.main, 0.6),

                svg: {
                    color: palette.primary.light,
                },
            },
        },

        optionContent: {
            ...flexContainer(spacing(3), 'center'),
            pointerEvents: 'none',
        },

        autocompletePopper: {
            [`& .${autocompleteClasses.paper}`]: {
                borderRadius: pxToRem(20),
                overflow: 'visible',

                backgroundColor: alpha(palette.background.dark, 0.7),
                backdropFilter: `blur(14px)`,
                border: `${pxToRem(1)} solid ${alpha(palette.primary.light, 0.25)}`,

                backgroundImage: `linear-gradient(
                            to top,
                            ${alpha(palette.background.paper, 0.08)} 0%,
                            ${alpha(palette.primary.light, 0.06)} 20%,
                            transparent 45%
                        )`,
            },

            [`& .${autocompleteClasses.listbox}`]: {
                padding: 0,
                maxHeight: pxToRem(OPTIONS_PER_LIST * 61),
                overflow: 'visible',
                borderRadius: pxToRem(20),
                boxShadow: `0 ${pxToRem(1)} ${pxToRem(40)} ${alpha(palette.primary.light, 0.3)}`,
            },
        },

        autocompleteRoot: {
            width: '100%',

            [`& .${outlinedInputClasses.root}`]: {
                boxShadow: 'none',
                borderRadius: pxToRem(16),

                [`& .${outlinedInputClasses.notchedOutline}`]: {
                    borderColor: palette.primary.light,
                },

                '& svg': {
                    color: palette.primary.light,
                },

                '&:hover': {
                    [`& .${outlinedInputClasses.notchedOutline}`]: {
                        borderColor: palette.secondary.main,
                    },

                    '& svg': {
                        color: palette.secondary.main,
                    },
                },

                [`&.${outlinedInputClasses.focused}`]: {
                    [`& .${outlinedInputClasses.notchedOutline}`]: {
                        borderColor: palette.secondary.main,
                    },

                    '& svg': {
                        color: palette.secondary.main,
                    },
                },
            },
        },
    }),
);
