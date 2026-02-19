import {
    fontStyles,
    imageStyles,
    inputStyles,
    scrollbarStyles,
} from 'theme/styles';

import type { Components, Theme } from '@mui/material/styles';

import { MuiButton } from './buttons';

export const components: Components<Theme> = {
    MuiCssBaseline: {
        styleOverrides: {
            ...fontStyles,
            ...imageStyles,
            ...scrollbarStyles,
            ...inputStyles,
        },
    },
    MuiButton,
    MuiTypography: {
        styleOverrides: {
            root: ({ theme, ownerState }) => ({
                ...(ownerState.lines &&
                    theme.mixins.lineClamp(ownerState.lines)), // introduces new prop `lines` for enabling ellipsis = `lines`
            }),
        },
    },
    MuiStack: {
        defaultProps: {
            useFlexGap: true, // enables usage of flex gap property instead of margin for spacing prop used inside Stack
        },
    },
    MuiInputAdornment: {
        styleOverrides: {
            root: ({ theme }) => ({
                color: theme.palette.primary.light,
            }),
        },
    },
    MuiIconButton: {
        styleOverrides: {
            root: ({ theme }) => ({
                color: theme.palette.primary.light,
            }),
        },
    },
};
