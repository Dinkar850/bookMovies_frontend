import type { CSSObject } from 'tss-react';

import type {
    CSSProperties,
    MixinsOptions,
} from '@mui/material/styles/createMixins';

const lineClamp = (lines: number = 1): CSSObject => ({
    display: '-webkit-box',
    overflow: 'hidden',
    textOverflow: 'ellipsis',
    WebkitBoxOrient: 'vertical',
    WebkitLineClamp: lines,
});

const flexContainer = (
    gap: CSSProperties['gap'] = '0px',
    alignItems: CSSProperties['alignItems'] = 'stretch',
    justifyContent: CSSProperties['justifyContent'] = 'flex-start',
    flexDirection: CSSProperties['flexDirection'] = 'row',
): CSSObject => ({
    display: 'flex',
    gap,
    flexDirection: flexDirection,
    alignItems,
    justifyContent,
});

export const mixins: MixinsOptions = {
    lineClamp,
    flexContainer,
};
