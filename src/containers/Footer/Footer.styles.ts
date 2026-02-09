import { styled, Toolbar as MuiToolbar } from '@mui/material';

export const FooterContainer = styled(MuiToolbar)(({ theme: { palette } }) => ({
    backgroundColor: palette.background.dark,
}));
