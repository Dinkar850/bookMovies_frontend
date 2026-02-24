import { makeStyles } from 'tss-react/mui';

import { alpha } from '@mui/material';

export const useStyles = makeStyles()(
    ({ palette, spacing, typography: { pxToRem } }) => ({
        datePicker: {
            /* Outlined input root */
            '& .MuiOutlinedInput-root': {
                '& fieldset': {
                    borderColor: alpha(palette.primary.light, 0.4),
                },

                '&:hover fieldset': {
                    borderColor: palette.primary.light,
                },

                '&.Mui-focused fieldset': {
                    borderColor: palette.primary.light,
                    borderWidth: pxToRem(2),
                },
            },

            /* Input text */
            '& .MuiOutlinedInput-input': {
                padding: spacing(3, 4),
                fontSize: pxToRem(14),
            },

            /* Calendar icon button */
            '& .MuiInputAdornment-root .MuiIconButton-root': {
                color: palette.secondary.main,
            },

            /* Calendar icon size */
            '& .MuiInputAdornment-root .MuiSvgIcon-root': {
                fontSize: pxToRem(20),

                color: palette.secondary.main,

                '&:hover': {
                    color: palette.secondary.main,
                },

                '&.Mui-disabled': {
                    color: palette.secondary.main,
                },
            },

            /* Calendar day typography */
            '& .MuiPickersDay-root': {
                fontSize: pxToRem(12),
            },

            /* Calendar header label typography */
            '& .MuiPickersCalendarHeader-label': {
                fontSize: pxToRem(12),
            },

            /* Disabled text color */
            '& .Mui-disabled': {
                color: palette.text.disabled,
            },
        },
    }),
);
