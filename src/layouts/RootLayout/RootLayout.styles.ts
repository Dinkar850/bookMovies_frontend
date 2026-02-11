import { makeStyles } from 'tss-react/mui';

export const useStyles = makeStyles()(() => ({
    outerContainer: {
        display: 'flex',
        flexDirection: 'column',
        height: '100dvh',
        overflow: 'hidden',
    },

    contentWrapper: {
        flex: 1,
        overflowY: 'auto',
        scrollbarGutter: 'stable',
        overflowX: 'clip',
    },
}));
