import { Link } from 'react-router-dom';

import {
    Box as MuiBox,
    Button as MuiButton,
    Stack as MuiStack,
    Typography as MuiTypography,
    useTheme,
} from '@mui/material';

import { errorConfig } from './Error.config';
import { useErrorStyles } from './Error.styles';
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

    const { classes } = useErrorStyles({ fullScreen });

    return (
        <MuiBox className={classes.mainContentWrapper}>
            <MuiStack
                className={classes.innerContentWrapper}
                spacing={8}
                alignItems="center"
                justifyContent="center"
            >
                {image && (
                    <MuiBox className={classes.imageWrapper}>
                        <img src={image.src} alt={image.alt} />
                    </MuiBox>
                )}

                <MuiStack alignItems={'center'} spacing={10}>
                    <MuiStack alignItems={'center'} spacing={2}>
                        <MuiTypography align="center" variant={'h1'} lines={2}>
                            {title}
                        </MuiTypography>

                        <MuiTypography
                            align="center"
                            variant={'body1'}
                            color={palette.text.secondary}
                            lines={3}
                        >
                            {description}
                        </MuiTypography>
                    </MuiStack>

                    {buttonConfig && (
                        <MuiButton
                            variant="contained"
                            component={Link}
                            to={buttonConfig.path}
                        >
                            {buttonConfig.text}
                        </MuiButton>
                    )}
                </MuiStack>
            </MuiStack>
        </MuiBox>
    );
};
