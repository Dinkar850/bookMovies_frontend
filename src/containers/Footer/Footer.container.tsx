import { Toolbar } from '@mui/material';

import { useStyles } from './Footer.styles';

export const Footer = () => {
    const { classes } = useStyles();

    return <Toolbar className={classes.toolbar}>Footer</Toolbar>;
};
