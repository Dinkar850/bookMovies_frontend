import { makeStyles } from 'tss-react/mui';

import {
    alpha,
    autocompleteClasses,
    outlinedInputClasses,
} from '@mui/material';

export const useStyles = makeStyles()(
    ({ typography: { pxToRem }, shadows, palette }) => ({
        autocompleteTextfield: {
            boxShadow: shadows[3],
            width: '100%',

            [`& .${outlinedInputClasses.root}`]: {
                borderRadius: pxToRem(16),
                height: pxToRem(64),
                width: '100%',
            },
        },

        autocompletePopper: {
            [`& .${autocompleteClasses.paper}`]: {
                borderRadius: pxToRem(20),
                overflow: 'visible',

                backgroundColor: alpha(palette.background.dark, 0.9),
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
                overflowY: 'auto',
                borderRadius: pxToRem(20),
                boxShadow: `0 ${pxToRem(1)} ${pxToRem(40)} ${alpha(palette.primary.light, 0.3)}`,
            },
        },

        autocompleteRoot: {
            width: '100%',
            borderRadius: pxToRem(16),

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
