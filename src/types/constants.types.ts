import { BREAKPOINTS } from '@constants';

/**
 * Types for breakpoint constants
 */
export type Breakpoints = keyof typeof BREAKPOINTS;

/**
 * Types for responsive number for gaps and widths based on breakpoints
 */
export type ResponsiveNumbers = Partial<Record<Breakpoints, number>>;
