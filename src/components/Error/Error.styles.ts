import { makeStyles } from 'tss-react/mui';

import { ErrorComponentProps } from './Error.types';

export const useErrorStyles = makeStyles<
    Pick<ErrorComponentProps, 'fullScreen'>
>()(({ typography: { pxToRem }, spacing }, { fullScreen }) => ({
    mainContentWrapper: {
        display: 'flex',
        margin: 'auto',
        overflow: 'hidden',
        flex: 1,
        ...(fullScreen && { height: '100dvh' }),
    },

    imageWrapper: {
        maxHeight: pxToRem(480),
        maxWidth: pxToRem(768),
        overflow: 'hidden',
    },

    innerContentWrapper: {
        margin: 'auto',
        padding: spacing(1),
    },
}));
