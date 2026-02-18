import type { AvatarProps as MuiAvatarProps } from '@mui/material';

/**
 * Extended prop types for custom avatar component
 */
export interface AvatarProps extends MuiAvatarProps {
    /**
     * Defines optional size of Avatar (height and width both are set to this value)
     */
    size?: number;
}
