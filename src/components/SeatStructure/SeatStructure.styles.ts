import { makeStyles } from 'tss-react/mui';

export const useStyles = makeStyles()(
    ({ spacing, typography: { pxToRem } }) => ({
        rowLabel: {
            minWidth: pxToRem(24),
            textAlign: 'center',
            fontSize: pxToRem(10),
            fontWeight: 600,
            opacity: 0.7,
            marginRight: spacing(2),
        },
    }),
);
