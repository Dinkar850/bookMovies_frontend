import { Link } from 'react-router-dom';

import { Box, Button, Stack, Typography, useTheme } from '@mui/material';

import { errorConfig } from './Error.config';
import { useStyles } from './Error.styles';
import { ErrorComponentProps } from './Error.types';

export const Error = (props: ErrorComponentProps) => {
    const { palette } = useTheme();
    const { statusCode, variant } = props;
    const { page, inline } = errorConfig[statusCode];

    const { classes } = useStyles({
        fullScreen: props.fullScreen,

        ...(props.variant === 'inline' && {
            positionCenter: props.positionCenter,
            opacity: props.opacity,
        }),
    });

    if (variant === 'page') {
        const content = { ...page, ...props.customContent };
        const buttonConfig = content.buttonConfig;

        return (
            <Box className={classes.pagePrimaryWrapper}>
                <Stack
                    className={classes.pageSecondaryWrapper}
                    spacing={8}
                    alignItems="center"
                    justifyContent="center"
                >
                    {content.image && (
                        <Box className={classes.pageImageWrapper}>
                            <img
                                src={content.image.src}
                                alt={content.image.alt}
                            />
                        </Box>
                    )}

                    <Stack alignItems="center" spacing={10}>
                        <Stack alignItems="center" spacing={2}>
                            <Typography align="center" variant="h1" lines={2}>
                                {content.title}
                            </Typography>

                            <Typography
                                align="center"
                                variant="body1"
                                color={palette.text.secondary}
                                lines={3}
                            >
                                {content.description}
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
    }

    const content = { ...inline, ...props.customContent };
    const buttonConfig = content.buttonConfig;

    return (
        <Stack className={classes.inlinePrimaryWrapper}>
            {content.media}
            <Stack className={classes.inlineSecondaryWrapper} spacing={2}>
                <Stack spacing={1}>
                    <Typography
                        variant="h2"
                        align="center"
                        color={palette.text.secondary}
                    >
                        {content.title}
                    </Typography>
                    <Typography variant="body1" align="center">
                        {content.description}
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
    );
};
