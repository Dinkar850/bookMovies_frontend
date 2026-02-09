import { Link } from 'react-router-dom';

import {
    Button as MuiButton,
    Stack as MuiStack,
    Typography as MuiTypography,
    useTheme,
} from '@mui/material';

import { errorConfig } from './Error.config';
import {
    ImageWrapper,
    InnerContentWrapper,
    MainContentWrapper,
} from './Error.styles';
import { ErrorComponentProps } from './Error.types';

/**
 * Renders component for displaying error content
 */
export const Error = ({
    statusCode,
    fullScreen = false,
}: ErrorComponentProps) => {
    const { palette } = useTheme();
    const { title, description, image, buttonText, path } =
        errorConfig[statusCode];

    return (
        <MainContentWrapper fullScreen={fullScreen}>
            <InnerContentWrapper>
                {image && (
                    <ImageWrapper>
                        <img src={image.src} alt={image.alt} />
                    </ImageWrapper>
                )}

                <MuiStack alignItems={'center'} spacing={10}>
                    <MuiStack alignItems={'center'} spacing={2}>
                        {title && (
                            <MuiTypography
                                align="center"
                                variant={'h1'}
                                lines={2}
                            >
                                {title}
                            </MuiTypography>
                        )}

                        {description && (
                            <MuiTypography
                                align="center"
                                variant={'body1'}
                                color={palette.text.secondary}
                                lines={3}
                            >
                                {description}
                            </MuiTypography>
                        )}
                    </MuiStack>

                    {buttonText && path && (
                        <MuiButton
                            variant="contained"
                            component={Link}
                            to={path}
                        >
                            {buttonText}
                        </MuiButton>
                    )}
                </MuiStack>
            </InnerContentWrapper>
        </MainContentWrapper>
    );
};
