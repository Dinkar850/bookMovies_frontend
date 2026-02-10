import { makeStyles } from 'tss-react/mui';

import { alpha } from '@mui/material';

export const useHeaderStyles = makeStyles()(({ palette }) => ({
    appBar: {
        backgroundColor: alpha(palette.background.default, 0.3),
        borderBottom: `2px solid ${alpha(palette.primary.light, 0.2)}`,
        boxShadow: `0 2px 100px ${alpha(palette.primary.light, 0.35)}`,
    },
}));
