const WHITE = '#FFFF';
const GREEN = { 100: '#b1eeafff', 200: '#35da2fff', 800: '#165403ff' } as const;
const BLUE = { 100: '#64a8f0ff', 800: '#1E429F' } as const;
const RED = { 100: '#f07d7dff', 200: '#ff6464ff', 800: '#9B1C1C' } as const;

const INDIGO = {
    100: '#e6edf2',
    200: '#c2d3de',
    300: '#8faec0',
    400: '#567f98',
    500: '#13436bff',
    600: '#07263b',
    700: '#001b30',
    800: '#001524',
    900: '#000f18',
} as const;

const LIGHT_BLUE = {
    100: '#e6f2f8',
    200: '#cce5f1',
    300: '#99cbe3',
    400: '#66b0d5',
    500: '#3991c4',
    600: '#0469a8',
    700: '#06578d',
    800: '#00365a',
    900: '#002845',
} as const;

const YELLOW = {
    100: '#fef2c2',
    200: '#feefb3',
    300: '#fde68a',
    400: '#fcd34d',
    500: '#fdc22cff',
    600: '#f5a214',
    700: '#d97706',
    800: '#b45309',
} as const;

const GRAY = {
    50: '#fafafa',
    100: '#f5f5f5',
    200: '#e5e5e5',
    300: '#d4d4d4',
    400: '#a3a3a3',
    500: '#737373',
    600: '#525252',
    700: '#404040',
    800: '#262626',
    900: '#171717',
} as const;

/**
 * Centralized color palette used throughout the application.
 * Includes theme colors, text colors, and UI-specific colors.
 * @constant
 */
export const COLORS = {
    INDIGO,
    LIGHT_BLUE,
    YELLOW,
    GRAY,
    WHITE,

    DIVIDER: INDIGO[400],

    PRIMARY: {
        MAIN: INDIGO[500],
        DARK: LIGHT_BLUE[600],
        LIGHT: LIGHT_BLUE[400],
        CONTRAST: WHITE,
    },

    SECONDARY: {
        MAIN: YELLOW[500],
        LIGHT: YELLOW[400],
        DARK: YELLOW[600],
        CONTRAST: GRAY[900],
    },

    TEXT: {
        PRIMARY: LIGHT_BLUE[100],
        SECONDARY: INDIGO[300],
        DISABLED: INDIGO[400],
    },

    BACKGROUND: {
        PRIMARY: INDIGO[800],
        PAPER: INDIGO[600],
        DARK: INDIGO[900],
    },

    SUCCESS: {
        MAIN: GREEN[200],
        TEXT: GREEN[800],
        LIGHT: GREEN[100],
    },

    ERROR: {
        MAIN: RED[200],
        TEXT: RED[800],
        LIGHT: RED[100],
    },

    INFO: {
        MAIN: BLUE[100],
        TEXT: BLUE[800],
    },
} as const;
