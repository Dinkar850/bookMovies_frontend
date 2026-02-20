import { COLORS } from './colors';

/**
 * Scaling factor used to convert design units to spacing values.
 * @constant
 */
export const SCALING_FACTOR = 4;

/**
 * Base font size used in the HTML document for rem scaling.
 * @constant
 */
export const HTML_FONT_SIZE = 16;

/**
 * Height of header, to be used for computing overall page height
 * @constant
 */
export const HEADER_HEIGHT = 75;

/**
 * Defined font sizes as per design
 * @constant
 */
export const FONT_SIZES = {
    xxs: 12,
    xs: 14,
    sm: 16,
    md: 20,
    lg: 28,
    xl: 36,
    xxl: 48,
} as const;

/**
 * Responsive design breakpoints.
 * Used for applying styles based on screen sizes.
 * @constant
 */
export const BREAKPOINTS = {
    xxs: 0,
    xs: 768,
    sm: 1024,
    md: 1280,
    lg: 1440,
    xl: 1920,
} as const;

/**
 * Defined border radius as per design
 * @constant
 */
export const BORDER_RADIUS = {
    sm: 12,
    md: 16,
    lg: 24,
    xl: 32,
} as const;

/**
 * Defined spacing constants as per design
 * @constant
 */
export const SPACING = {
    xs: 12,
    sm: 16,
    md: 24,
    lg: 32,
    xl: 48,
} as const;

/**
 * Scrollbar styles
 * @constant
 */
export const SCROLLBAR = {
    WIDTH: 5,
    HEIGHT: 3,
    BORDER_RADIUS: 4,
    COLOR: COLORS.INDIGO[400],
} as const;
