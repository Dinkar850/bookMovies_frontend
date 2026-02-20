import type { AvatarProps as MuiAvatarProps } from '@mui/material';

/**
 * Extended prop types for custom avatar component
 */
export interface AvatarProps extends MuiAvatarProps {
    /**
     * Defines optional size of Avatar (height and width both are set to this value)
     */
    size?: number;

    /**
     * Color of outer ring
     */
    outerRingColor?: string;

    /**
     * Color of inner ring
     */
    innerRingColor?: string;

    /**
     * Outer ring thickness in px
     */
    outerRingWidth?: number;

    /**
     * Inner ring thickness in px
     */
    innerRingWidth?: number;

    /**
     * Custom background color
     */
    backgroundColor?: string;

    /**
     * Custom text color
     */
    textColor?: string;
}
