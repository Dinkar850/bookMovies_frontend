import type { PaletteOptions } from '@mui/material/styles';

import { COLORS } from '@constants';

/* Custom Palette */
export const palette: PaletteOptions = {
    grey: COLORS.GRAY,
    divider: COLORS.DIVIDER,

    primary: {
        main: COLORS.PRIMARY.MAIN,
        contrastText: COLORS.PRIMARY.CONTRAST,
        dark: COLORS.PRIMARY.DARK,
        light: COLORS.PRIMARY.LIGHT,
    },

    secondary: {
        main: COLORS.SECONDARY.MAIN,
        light: COLORS.SECONDARY.LIGHT,
        dark: COLORS.SECONDARY.DARK,
    },

    text: {
        primary: COLORS.TEXT.PRIMARY,
        secondary: COLORS.TEXT.SECONDARY,
        disabled: COLORS.TEXT.DISABLED,
    },

    success: {
        main: COLORS.SUCCESS.MAIN,
        contrastText: COLORS.SUCCESS.TEXT,
        light: COLORS.SUCCESS.LIGHT,
    },

    error: {
        main: COLORS.ERROR.MAIN,
        contrastText: COLORS.ERROR.TEXT,
        light: COLORS.ERROR.LIGHT,
    },

    info: {
        main: COLORS.INFO.MAIN,
        contrastText: COLORS.INFO.TEXT,
    },

    background: {
        default: COLORS.BACKGROUND.PRIMARY,
        paper: COLORS.BACKGROUND.PAPER,
        dark: COLORS.BACKGROUND.DARK,
    },
};
