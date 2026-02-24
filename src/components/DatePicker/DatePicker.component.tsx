import { Dayjs } from 'dayjs';

import {
    DatePicker as MuiDatePicker,
    DatePickerProps,
} from '@mui/x-date-pickers';

import { useStyles } from './DatePicker.styles';

/**
 * A themed date picker wrapper on MUI's DatePicker component
 */
export const DatePicker = (props: DatePickerProps<Dayjs>) => {
    const { classes } = useStyles();

    return (
        <MuiDatePicker
            className={classes.datePicker}
            slotProps={{
                textField: {
                    fullWidth: true,
                },

                field: {
                    clearable: true,
                },

                popper: {
                    placement: 'bottom-start',

                    sx: {
                        '& .MuiPickersArrowSwitcher-button': {
                            color: (theme) => theme.palette.secondary.main,
                        },

                        '& .MuiPickersCalendarHeader-switchViewButton': {
                            color: (theme) => theme.palette.secondary.main,
                        },
                    },
                },

                dialog: {
                    sx: {
                        '& .MuiPickersArrowSwitcher-button': {
                            color: (theme) => theme.palette.secondary.main,
                        },

                        '& .MuiPickersCalendarHeader-switchViewButton': {
                            color: (theme) => theme.palette.secondary.main,
                        },
                    },
                },
            }}
            {...props}
        />
    );
};
