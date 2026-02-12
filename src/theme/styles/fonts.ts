import InterVariableTTF from '@assets/fonts/inter/inter-variable.ttf';
import InterVariableWOFF2 from '@assets/fonts/inter/inter-variable.woff2';
import { CSSObject } from '@emotion/react';

// Include styles to be overridden for fonts in MUICSSBaseline
export const fontStyles = {
    '@font-face': {
        fontFamily: 'Inter',
        fontStyle: 'normal',
        fontDisplay: 'swap',
        fontWeight: '100 900',
        src: `
      url(${InterVariableWOFF2}) format('woff2'),
      url(${InterVariableTTF}) format('truetype')
    `,
    },
} satisfies CSSObject;
