import { Link } from 'react-router-dom';

import { Box, IconButton as MuiIconButton } from '@mui/material';

import { IconButtonProps } from './IconButton.types';

/**
 * Component that wraps MUI's IconButton component, acts as a link when `asLink` prop is passed. Requires a `to` prop if `asLink` is true
 */
export const IconButton = ({
    children,
    asLink,
    label,
    to,
    onClick,
    iconColor,
    ...props
}: IconButtonProps) => (
    <Box color={iconColor}>
        {asLink ? (
            <MuiIconButton
                component={Link}
                to={to}
                aria-label={label}
                color="inherit"
                {...props}
            >
                {children}
            </MuiIconButton>
        ) : (
            <MuiIconButton
                onClick={onClick}
                aria-label={label}
                color="inherit"
                {...props}
            >
                {children}
            </MuiIconButton>
        )}
    </Box>
);
