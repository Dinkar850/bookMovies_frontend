import { makeStyles } from 'tss-react/mui';

import { outlinedInputClasses } from '@mui/material';

export const useStyles = makeStyles()(
    ({ typography: { pxToRem }, shadows }) => ({
        autocomplete: {
            width: '100%',
            borderRadius: pxToRem(16),
        },

        autocompleteTextfield: {
            boxShadow: shadows[3],
            width: '100%',

            [`& .${outlinedInputClasses.root}`]: {
                borderRadius: pxToRem(16),
                height: pxToRem(64),
                width: '100%',
            },
        },
    }),
);
