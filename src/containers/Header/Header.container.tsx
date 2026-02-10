import { AppBar as MuiAppBar, Toolbar as MuiToolbar } from '@mui/material';

import { useHeaderStyles } from './Header.styles';

export const Header = () => {
    const { classes } = useHeaderStyles();

    return (
        <MuiAppBar className={classes.appBar} position="static">
            <MuiToolbar>Header</MuiToolbar>
        </MuiAppBar>
    );
};
