import { BoxProps } from '@mui/material';

/**
 * Props for GlassCard component
 *
 */
export interface GlassCardProps extends BoxProps {
    /**
     * Backdrop blur intensity in pixels
     * @default 14
     */
    blurIntensity?: number;

    /**
     * Border radius in pixels
     * @default 20
     */
    borderRadius?: number;

    /**
     * Whether to apply soft glow shadow
     * @default true
     */
    applyShadow?: boolean;

    /**
     * Whether to apply subtle border
     * @default true
     */
    applyBorder?: boolean;

    /**
     * Inner spacing of the card
     * Accepts number (theme spacing)
     * @default 0
     */
    padding?: number;
}
