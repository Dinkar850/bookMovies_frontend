import { AppBar as MuiAppBar, Toolbar as MuiToolbar } from '@mui/material';

import { useStyles } from './Header.styles';

export const Header = () => {
    const { classes } = useStyles();

    return (
        <MuiAppBar className={classes.appBar} position="static">
            <MuiToolbar>Header</MuiToolbar>
        </MuiAppBar>
    );
};
