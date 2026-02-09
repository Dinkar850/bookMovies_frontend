import type {
    CSSProperties,
    MixinsOptions,
} from '@mui/material/styles/createMixins';

const lineClamp = (lines: number = 1): CSSProperties => ({
    display: '-webkit-box',
    overflow: 'hidden',
    textOverflow: 'ellipsis',
    WebkitBoxOrient: 'vertical',
    WebkitLineClamp: lines,
});

const flexContainer = (
    gap: string = '0px',
    alignItems: string = 'stretch',
    justifyContent: string = 'flex-start',
    flexDirection: 'row' | 'column' = 'row',
): CSSProperties => ({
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
