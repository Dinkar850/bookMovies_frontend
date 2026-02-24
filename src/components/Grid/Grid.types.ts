import { ReactNode } from 'react';

import { ResponsiveNumbers } from '@types';

/**
 * Types for props of custom Grid component
 */
export interface GridProps {
    /**
     * Child nodes inside the responsive grid component
     */
    children: ReactNode;

    /**
     * Base width without any breakpoint
     */
    minWidth: number;

    /**
     * Base gap without any breakpoint
     */
    gap?: number;

    /**
     * An object of related widths per breakpoint
     */
    widths?: ResponsiveNumbers;

    /**
     * An object of related gaps per breakpoint
     */
    gaps?: ResponsiveNumbers;

    /**
     * Custom styles for this component passed using className from parent
     */
    className?: string;
}
