import { alpha, Components, CSSObject, Theme } from '@mui/material';

import { BORDER_RADIUS } from '@constants';

/**
 *
 * @param theme Overall MUI Theme object
 * @returns Object containing common CSS styles to be applied to all buttons
 */
const commonButtonStyles = (theme: Theme): CSSObject => {
    const { typography, spacing } = theme;

    return {
        borderRadius: typography.pxToRem(BORDER_RADIUS.sm),
        padding: spacing(3, 6),
        transition: 'all 150ms ease',
    };
};

export const MuiButton: Components<Theme>['MuiButton'] = {
    variants: [
        {
            props: { variant: 'secondary' },
            style: ({ theme }) => ({
                ...commonButtonStyles(theme),
                backgroundColor: theme.palette.primary.main,

                '&:hover': {
                    backgroundColor: theme.palette.primary.dark,
                },
            }),
        },
        {
            props: { variant: 'contained' },
            style: ({ theme }) => ({
                ...commonButtonStyles(theme),
                color: theme.palette.secondary.contrastText,
                backgroundColor: theme.palette.secondary.main,

                '&:hover': {
                    backgroundColor: theme.palette.secondary.dark,
                },
            }),
        },
        {
            props: { variant: 'glow' },
            style: ({ theme }) => ({
                ...commonButtonStyles(theme),
                padding: theme.spacing(4, 8),
                backgroundColor: theme.palette.secondary.main,
                color: theme.palette.secondary.contrastText,

                '&:hover': {
                    boxShadow: `0 0 ${theme.typography.pxToRem(24)} ${alpha(theme.palette.secondary.light, 0.5)}`,
                    transform: 'scale(1.03) translateY(-1px)',
                },

                '&:disabled': {
                    color: alpha(theme.palette.common.black, 0.5),
                },
            }),
        },
        {
            props: { variant: 'outlined' },
            style: ({ theme }) => ({
                ...commonButtonStyles(theme),
                color: theme.palette.primary.light,
                border: `1px solid ${theme.palette.primary.light}`,

                '&:hover': {
                    color: theme.palette.primary.light,
                    backgroundColor: alpha(theme.palette.background.paper, 0.8),
                },
            }),
        },
        {
            props: { variant: 'text' },
            style: ({ theme }) => ({
                ...commonButtonStyles(theme),
                color: theme.palette.primary.light,

                '&:hover': {
                    background: 'none',
                },
            }),
        },
    ],
};
