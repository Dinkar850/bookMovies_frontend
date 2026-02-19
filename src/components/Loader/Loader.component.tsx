import { Box } from '@mui/material';

import logo from '@assets/images/logo.webp';

import { useStyles } from './Loader.styles';

export const Loader = () => {
    const { classes } = useStyles();

    return (
        <Box className={classes.root} role="status" aria-label="Loading">
            <Box className={classes.logoContainer}>
                <img src={logo} alt="Loading" className={classes.logo} />
            </Box>
        </Box>
    );
};
