import { CSSObject } from '@emotion/react';

// Include styles to be overridden for images in MUICSSBaseline
export const imageStyles = {
    img: {
        objectFit: 'cover',
        width: '100%',
        height: '100%',
    },
} satisfies CSSObject;
