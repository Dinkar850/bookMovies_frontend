import { COLORS } from '@constants';
import { CSSObject } from '@emotion/react';

// Include styles to be overridden for input fields in MUICSSBaseline
export const inputStyles = {
    ['input:-webkit-autofill,input:-webkit-autofill:hover,input:-webkit-autofill:focus,input:-webkit-autofill:active']:
        {
            transition: 'all 5000s ease-in-out 0s',
            WebkitTextFillColor: `${COLORS.TEXT.PRIMARY} !important`,
            WebkitBoxShadow: `0 0 0 100px ${COLORS.BACKGROUND.PRIMARY} inset`,
        },

    ['input[type=number]::-webkit-inner-spin-button,input[type=number]::-webkit-outer-spin-button']:
        {
            WebkitAppearance: 'none',
            MozAppearance: 'none',
            appearance: 'none',
            margin: 0,
        },
} satisfies CSSObject;
