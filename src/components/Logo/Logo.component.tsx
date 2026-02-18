import { Box } from '@mui/material';

import { LogoProps } from './Logo.types';

/**
 * Logo component renders the logo's image inside a Box with optional dimensions.
 */
export const Logo = ({ height, width, src, alt, ...props }: LogoProps) => (
    <Box height={height} width={width}>
        <img src={src} alt={alt} {...props} />
    </Box>
);
