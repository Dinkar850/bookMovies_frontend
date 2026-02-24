import { makeStyles } from 'tss-react/mui';

import { alpha } from '@mui/material';

export const useStyles = makeStyles()(
    ({ palette, spacing, typography: { pxToRem } }) => ({
        datePicker: {
            /* Focused border — THIS is what you want */
            '& .MuiPickersOutlinedInput-root.Mui-focused .MuiPickersOutlinedInput-notchedOutline':
                {
                    borderColor: palette.primary.light,
                },

            /* Input text */
            '& .MuiPickersInputBase-input': {
                padding: spacing(2, 3),
                fontSize: pxToRem(14),
            },

            /* Input border */
            '& .MuiPickersOutlinedInput-notchedOutline': {
                borderColor: alpha(palette.primary.light, 0.4),
            },

            /* Inout hovered outline border */
            '&:hover .MuiPickersOutlinedInput-notchedOutline': {
                borderColor: palette.primary.light,
            },

            /* Inout focused outline border */
            '& .Mui-focused .MuiPickersOutlinedInput-notchedOutline': {
                borderColor: palette.primary.light,
                borderWidth: pxToRem(2),
            },

            /* Calendar icon */
            '& .MuiInputAdornment-root .MuiIconButton-root': {
                color: palette.secondary.main,
            },

            /* Calendar icon size */
            '& .MuiInputAdornment-root .MuiSvgIcon-root': {
                fontSize: pxToRem(20),
            },

            /* Calendar typography */
            '& .MuiPickersDay-root': {
                fontSize: pxToRem(12),
            },

            /* Calendar header label typography */
            '& .MuiPickersCalendarHeader-label': {
                fontSize: pxToRem(12),
            },
        },
    }),
);
