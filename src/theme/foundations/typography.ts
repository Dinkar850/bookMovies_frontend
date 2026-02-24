import type { Theme } from '@mui/material/styles';
import type {
    TypographyOptions,
    TypographyUtils,
} from '@mui/material/styles/createTypography';

import { FONT_SIZES, HTML_FONT_SIZE } from '@constants';

/* Custom px to rem function */
const typographyUtil: TypographyUtils = {
    /**
     * Converts a pixel value to rem units.
     * @param px The pixel value to convert.
     * @returns The equivalent value in rem units as a string.
     */
    pxToRem: (px: number) => `${px / HTML_FONT_SIZE}rem`,
};

/**
 * Creates a typography block with various styles
 * @param theme Theme object to access the breakpoints.
 * @returns The function returns a TypographyOptions object, which includes various typography settings,
 */
const typographyStyle = (theme: Theme): TypographyOptions => ({
    fontFamily:
        'Inter, -apple-system, BlinkMacSystemFont, Segoe UI, Roboto, Helvetica Neue, Arial, sans-serif',
    htmlFontSize: HTML_FONT_SIZE,
    fontWeightLight: 300,
    fontWeightRegular: 400,
    fontWeightMedium: 500,

    h1: {
        fontSize: typographyUtil.pxToRem(FONT_SIZES['lg']),
        fontWeight: 700,
        lineHeight: 1.3,

        [theme.breakpoints.up('xs')]: {
            fontSize: typographyUtil.pxToRem(FONT_SIZES['xl']),
        },

        [theme.breakpoints.up('md')]: {
            fontSize: typographyUtil.pxToRem(FONT_SIZES['xxl']),
        },
    },

    h2: {
        fontSize: typographyUtil.pxToRem(FONT_SIZES['md']),
        fontWeight: 700,
        lineHeight: 1.5,

        [theme.breakpoints.up('xs')]: {
            fontSize: typographyUtil.pxToRem(FONT_SIZES['lg']),
        },

        [theme.breakpoints.up('md')]: {
            fontSize: typographyUtil.pxToRem(FONT_SIZES['xl']),
        },
    },

    h3: {
        fontSize: typographyUtil.pxToRem(FONT_SIZES['sm']),
        fontWeight: 700,
        lineHeight: 1.5,

        [theme.breakpoints.up('xs')]: {
            fontSize: typographyUtil.pxToRem(FONT_SIZES['md']),
        },

        [theme.breakpoints.up('md')]: {
            fontSize: typographyUtil.pxToRem(FONT_SIZES['lg']),
        },
    },

    h5: {
        fontSize: typographyUtil.pxToRem(FONT_SIZES['sm']),
        fontWeight: 700,
        lineHeight: 1.5,
    },

    button: {
        fontSize: typographyUtil.pxToRem(FONT_SIZES['xs']),
        fontWeight: 700,
        lineHeight: 1.5,
        textTransform: 'none',

        [theme.breakpoints.up('sm')]: {
            fontSize: typographyUtil.pxToRem(FONT_SIZES['xs']),
        },

        [theme.breakpoints.up('md')]: {
            fontSize: typographyUtil.pxToRem(FONT_SIZES['sm']),
        },
    },

    body1: {
        fontSize: typographyUtil.pxToRem(FONT_SIZES['xs']),
        fontWeight: 400,
        lineHeight: 1.5,

        [theme.breakpoints.up('sm')]: {
            fontSize: typographyUtil.pxToRem(FONT_SIZES['sm']),
        },
    },

    body2: {
        fontSize: typographyUtil.pxToRem(FONT_SIZES['xxs']),
        fontWeight: 400,
        lineHeight: 1.5,

        [theme.breakpoints.up('sm')]: {
            fontSize: typographyUtil.pxToRem(FONT_SIZES['xs']),
        },
    },

    subtitle1: {
        fontSize: typographyUtil.pxToRem(FONT_SIZES['sm']),
        fontWeight: 700,
        lineHeight: 1.5,

        [theme.breakpoints.up('sm')]: {
            fontSize: typographyUtil.pxToRem(FONT_SIZES['md']),
        },
    },

    subtitle2: {
        fontSize: typographyUtil.pxToRem(FONT_SIZES['xxs']),
        fontWeight: 400,
        lineHeight: 1.5,

        [theme.breakpoints.up('xs')]: {
            fontSize: typographyUtil.pxToRem(FONT_SIZES['xs']),
        },
    },

    overline: {
        fontSize: typographyUtil.pxToRem(FONT_SIZES['lg']),
        fontWeight: 700,
        lineHeight: 1.5,
        textTransform: 'none',
    },

    caption: {
        fontSize: typographyUtil.pxToRem(FONT_SIZES['xxs']),
        fontWeight: 700,
        lineHeight: 1.5,
    },
});

export const typography = { typographyStyle, typographyUtil };
