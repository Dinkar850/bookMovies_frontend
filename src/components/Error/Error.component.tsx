import { Link } from 'react-router-dom';

import { Box, Button, Stack, Typography, useTheme } from '@mui/material';

import { errorConfig } from './Error.config';
import { useStyles } from './Error.styles';
import { ErrorComponentProps } from './Error.types';

/**
 * Renders component for displaying error content
 */
export const Error = ({
    statusCode,
    fullScreen = false,
}: ErrorComponentProps) => {
    const { palette } = useTheme();
    const { title, description, image, buttonConfig } = errorConfig[statusCode];

    const { classes } = useStyles({ fullScreen });

    return (
        <Box className={classes.mainContentWrapper}>
            <Stack
                className={classes.innerContentWrapper}
                spacing={8}
                alignItems="center"
                justifyContent="center"
            >
                {image && (
                    <Box className={classes.imageWrapper}>
                        <img src={image.src} alt={image.alt} />
                    </Box>
                )}

                <Stack alignItems={'center'} spacing={10}>
                    <Stack alignItems={'center'} spacing={2}>
                        <Typography align="center" variant={'h1'} lines={2}>
                            {title}
                        </Typography>

                        <Typography
                            align="center"
                            variant={'body1'}
                            color={palette.text.secondary}
                            lines={3}
                        >
                            {description}
                        </Typography>
                    </Stack>

                    {buttonConfig && (
                        <Button
                            variant="contained"
                            component={Link}
                            to={buttonConfig.path}
                        >
                            {buttonConfig.text}
                        </Button>
                    )}
                </Stack>
            </Stack>
        </Box>
    );
};
