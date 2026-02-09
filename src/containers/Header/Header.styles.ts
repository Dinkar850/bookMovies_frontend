import { alpha, AppBar as MuiAppBar, styled } from '@mui/material';

export const StyledAppBar = styled(MuiAppBar)(({ theme: { palette } }) => ({
    backgroundColor: alpha(palette.background.default, 0.3),
    borderBottom: `2px solid ${alpha(palette.primary.light, 0.2)}`,
    boxShadow: `0 2px 100px ${alpha(palette.primary.light, 0.35)}`,
}));
