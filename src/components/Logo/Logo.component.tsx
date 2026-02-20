import { Box } from '@mui/material';

import { LogoProps } from './Logo.types';

/**
 * Logo component renders the logo's image inside a Box with optional dimensions.
 */
export const Logo = ({ height, width, alt, ...props }: LogoProps) => (
    <Box height={height} width={width}>
        <img alt={alt} {...props} />
    </Box>
);
