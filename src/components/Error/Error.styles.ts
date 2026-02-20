import { makeStyles } from 'tss-react/mui';

import { HEADER_HEIGHT } from '@constants';

import { ErrorComponentProps } from './Error.types';

export const useStyles = makeStyles<Pick<ErrorComponentProps, 'fullScreen'>>()(
    ({ typography: { pxToRem }, spacing }, { fullScreen }) => ({
        mainContentWrapper: {
            display: 'flex',
            margin: 'auto',
            overflow: 'hidden',
            height: `calc(100dvh - ${HEADER_HEIGHT}px)`,
            flex: 1,
            ...(fullScreen && { height: '100dvh' }),
        },

        imageWrapper: {
            maxWidth: pxToRem(768),
        },

        innerContentWrapper: {
            margin: 'auto',
            padding: spacing(1),
            overflow: 'hidden',
        },
    }),
);
