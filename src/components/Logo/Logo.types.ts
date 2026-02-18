import { ComponentProps } from 'react';

/**
 * Props for Logo component
 */
export interface LogoProps extends ComponentProps<'img'> {
    /** Optional height of the logo container (in pixels) */
    height?: number;

    /** Optional width of the logo container (in pixels) */
    width?: number;
}
