import { makeStyles } from 'tss-react/mui';

import { alpha, autocompleteClasses, modalClasses } from '@mui/material';

import { OPTIONS_PER_LIST } from './CitySelector.constants';

export const useStyles = makeStyles()(
    ({
        typography: { pxToRem },
        breakpoints,
        palette,
        spacing,
        zIndex: { modal },
        mixins: { flexContainer },
    }) => ({
        modal: {
            width: '90%',
            margin: `${pxToRem(6)} auto`,
            zIndex: modal + 1,

            [`& .${modalClasses.backdrop}`]: {
                backgroundColor: alpha(palette.common.black, 0.8),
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
            padding: spacing(4.5),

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
            zIndex: modal + 2,

            [`& .${autocompleteClasses.listbox}`]: {
                maxHeight: pxToRem(OPTIONS_PER_LIST * 61),
                overflowY: 'auto',
            },
        },
    }),
);
