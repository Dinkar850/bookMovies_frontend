import { makeStyles } from 'tss-react/mui';

export const useStyles = makeStyles()(({ palette }) => ({
    toolbar: {
        backgroundColor: palette.background.dark,
        width: '100dvw',
    },
}));
