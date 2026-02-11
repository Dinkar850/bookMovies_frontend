import { Toolbar as MuiToolbar } from '@mui/material';

import { useStyles } from './Footer.styles';

export const Footer = () => {
    const { classes } = useStyles();

    return <MuiToolbar className={classes.toolbar}>Footer</MuiToolbar>;
};
