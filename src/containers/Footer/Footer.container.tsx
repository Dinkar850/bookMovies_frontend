import { Box, Typography } from '@mui/material';

import { IconButton } from '@components';
import { TODAY } from '@constants';
import { dateFormatter } from '@utils';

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
                © {dateFormatter(TODAY).slice(7)} BookMovies, LLC. All rights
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
                        >
                            {icon}
                        </IconButton>
                    );
                })}
            </Box>
        </Box>
    );
};
