import { makeStyles } from 'tss-react/mui';

import {
    alpha,
    inputAdornmentClasses,
    outlinedInputClasses,
} from '@mui/material';

export const useStyles = makeStyles()(
    ({ palette, typography: { pxToRem } }) => ({
        textField: {
            '& label.Mui-focused': {
                color: palette.secondary.main,
            },

            [`& .${outlinedInputClasses.notchedOutline}`]: {
                borderColor: alpha(palette.text.secondary, 0.5),
                borderRadius: pxToRem(16),
            },

            [`& .${outlinedInputClasses.root}`]: {
                borderColor: palette.secondary.main,

                '&.Mui-focused': {
                    fieldset: {
                        borderColor: palette.secondary.main,
                    },

                    svg: {
                        color: palette.secondary.main,
                    },

                    [`& .${inputAdornmentClasses.root}`]: {
                        color: palette.secondary.main,
                    },
                },
            },

            '&:hover': {
                [`& .${outlinedInputClasses.notchedOutline}`]: {
                    borderColor: palette.text.secondary,
                },

                [`& .${outlinedInputClasses.root}`]: {
                    backgroundColor: alpha(palette.background.paper, 0.3),
                },
            },
        },
    }),
);
