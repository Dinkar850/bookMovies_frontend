import { ReactNode } from 'react';

import { CardMediaProps, CardProps as MuiCardProps } from '@mui/material';

/**
 * Types for props of custom Card component
 */
export interface CardProps extends MuiCardProps {
    /**
     * Content inside card
     */
    cardContent?: ReactNode;

    /**
     * Card media inside class, may also contain custom classes for styling this component
     */
    cardMedia?: CardMediaProps;

    /**
     * Whether or not to apply light glow shadow on the component
     * @default false
     */
    applyShadow?: boolean;

    /**
     * Optional border radius for the card
     */
    borderRadius?: number;
}
