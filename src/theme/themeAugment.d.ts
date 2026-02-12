import type { CSSObject } from 'tss-react';

export declare module '@mui/material/styles/createMixins' {
    interface Mixins {
        /**
         * Creates a CSS block for clamping text to a specified number of lines
         * @param lines - Number of Lines to clamp
         * @returns Returns Line clamp CSS properties
         */
        lineClamp: (lines: number) => CSSObject;

        /**
         * A shorthand flex container mixin.
         * @param gap - The gap between flex items, in **pixels** (no units required). Defaults to `0`
         * @param flexDirection - The flex direction, `'row'` or `'column'`. Defaults to `'row'`
         * @param alignItems - The `align-items` property. Defaults to `'stretch'`
         * @param justifyContent - The `justify-content` property. Defaults to `'flex-start'`
         * @returns A `CSSProperties` object with the configured flex styles
         */
        flexContainer: (
            gap?: CSSProperties['gap'],
            alignItems?: CSSProperties['alignItems'],
            justifyContent?: CSSProperties['justifyContent'],
            flexDirection?: CSSProperties['flexDirection'],
        ) => CSSObject;
    }
}

// Extend the declaration to add custom button variants in theme/components/button.ts
export declare module '@mui/material/Button' {
    interface ButtonPropsVariantOverrides {
        secondary: true;
        glow: true;
    }
}

// Extend the declaration to add custom props for MUI's Typography component and include in theme/components/components.ts
export declare module '@mui/material/Typography' {
    interface TypographyOwnProps {
        /**
         * Defines number of lines after which ellipsis must be applied
         */
        lines?: number;
    }
}

// Extend the declaration to add custom palette properties and include in theme/foundation/palette.ts
export declare module '@mui/material/styles' {
    /**
     * Extends `background` property of palette
     */
    interface TypeBackground {
        dark: string;
    }
}
