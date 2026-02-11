import { AppBar, Toolbar } from '@mui/material';

import { useStyles } from './Header.styles';

export const Header = () => {
    const { classes } = useStyles();

    return (
        <AppBar className={classes.appBar} position="static">
            <Toolbar>Header</Toolbar>
        </AppBar>
    );
};
