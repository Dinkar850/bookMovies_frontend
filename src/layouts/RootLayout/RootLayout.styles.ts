import { makeStyles } from 'tss-react/mui';

export const useRootLayoutStyles = makeStyles()(() => ({
    innerContainer: {
        display: 'flex',
        minHeight: '100%',
    },

    outerContainer: {
        height: '100dvh',
    },

    contentWrapper: {
        display: 'flex',
        flex: 1,
        overflowY: 'auto',
        scrollbarGutter: 'stable',
    },
}));
