import { SCROLLBAR } from '@constants';
import { CSSObject } from '@emotion/react';

// Include styles to be overridden for scrollbar in MUICSSBaseline
export const scrollbarStyles = {
    '*::-webkit-scrollbar': {
        width: SCROLLBAR.WIDTH,
    },

    '*::-webkit-scrollbar-track': {
        background: 'transparent',
    },

    '*::-webkit-scrollbar-button': {
        width: 0,
        height: 0,
        display: 'none',
    },

    '*::-webkit-scrollbar-thumb': {
        borderRadius: SCROLLBAR.BORDER_RADIUS,
        transition: 'all 1s ease',
    },

    '*:hover': {
        '*::-webkit-scrollbar-thumb': {
            backgroundColor: SCROLLBAR.COLOR,
        },
    },
} satisfies CSSObject;
