import { ChipProps as MuiChipProps } from '@mui/material';

/**
 * Types for props of Chip component
 */
export interface ChipProps extends MuiChipProps {
    /**
     * Backgroun color of the chip
     */
    backgroundColor?: string;

    /**
     * Text color of the chip
     */
    textColor?: string;

    /**
     * Whether to apply a border on the chip (`1px` width with color same as `textColor`, if not provided sets to primary text color)
     * @default false
     */
    applyBorder?: boolean;

    /**
     * Height of the chip in px
     */
    height?: number;

    /**
     * Size of text inside the chip
     */
    fontSize?: number;

    /**
     * Custom horizontal padding on chip in px
     */
    paddingHorizontal?: number;
}
