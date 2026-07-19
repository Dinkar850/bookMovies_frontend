import { Box, Typography } from '@mui/material';

import { IconButton } from '@components';
import { TODAY } from '@constants';

import { footerConfig } from './Footer.config';
import { useStyles } from './Footer.styles';

export const Footer = () => {
    const { classes } = useStyles();

    return (
        <Box className={classes.contentWrapper}>
            <Typography
                variant="body1"
                color="textSecondary"
                lines={2}
                sx={{ width: '90%', minWidth: 0 }}
            >
                © {new Date(TODAY).getFullYear()} BookMovies, LLC. All rights
                reserved.
            </Typography>
            <Box className={classes.iconsWrapper}>
                {footerConfig.map((footerIcon, index) => {
                    const { path, icon, label } = footerIcon;

                    return (
                        <IconButton
                            asLink={true}
                            label={label}
                            key={index}
                            to={path}
                            color="secondary"
                        >
                            {icon}
                        </IconButton>
                    );
                })}
            </Box>
        </Box>
    );
};
