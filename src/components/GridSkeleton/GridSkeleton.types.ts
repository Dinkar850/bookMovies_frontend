import { ResponsiveNumbers } from '@types';

/**
 * Props for GridSkeleton component
 */
export interface GridSkeletonProps {
    /** Number of skeleton items to render */
    items: number;

    /** Responsive item widths (same shape as Grid component) */
    widths: ResponsiveNumbers;

    /** Grid gap */
    gap?: number;

    /** Minimum width for grid item */
    minWidth: number;

    /** Responsive gaps */
    gaps?: ResponsiveNumbers;

    /** Height of the main skeleton block */
    itemHeight?: number;
}
