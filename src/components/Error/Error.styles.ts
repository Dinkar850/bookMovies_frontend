import { makeStyles } from 'tss-react/mui';

import { HEADER_HEIGHT } from '@constants';

import { ErrorStyleProps } from './Error.types';

export const useStyles = makeStyles<ErrorStyleProps>()(
    (
        { typography: { pxToRem }, spacing },
        { fullScreen, positionCenter, opacity },
    ) => ({
        pagePrimaryWrapper: {
            display: 'flex',
            margin: 'auto',
            overflow: 'hidden',
            height: `calc(100dvh - ${HEADER_HEIGHT}px)`,
            flex: 1,
            ...(fullScreen && { height: '100dvh' }),
        },

        pageImageWrapper: {
            maxWidth: pxToRem(768),
        },

        pageSecondaryWrapper: {
            margin: 'auto',
            padding: spacing(1),
            overflow: 'hidden',
        },

        inlinePrimaryWrapper: {
            justifyContent: positionCenter ? 'center' : 'flex-start',
            alignItems: 'center',
            height: '100%',
            opacity: opacity ?? 0.8,
        },

        inlineSecondaryWrapper: {
            padding: spacing(4),
            justifyContent: positionCenter ? 'center' : 'flex-start',
            alignItems: 'center',
            height: '100%',
        },
    }),
);
