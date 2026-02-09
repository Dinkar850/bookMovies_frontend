import {
    alpha,
    Container as MuiContainer,
    ContainerProps as MuiContainerProps,
    Stack as MuiStack,
    styled,
} from '@mui/material';

export const OuterContainer = styled(MuiStack)(({ theme: { palette } }) => ({
    height: '100dvh',

    backgroundImage: `
        radial-gradient(circle at top center, ${alpha(palette.primary.dark, 0.2)}, transparent 65%)
      `,
}));

export const InnerContainer = styled(MuiContainer)<MuiContainerProps>(() => ({
    display: 'flex',
    minHeight: '100%',
}));

export const ContentWrapper = styled(MuiStack)({
    display: 'flex',
    flex: 1,
    overflowY: 'auto',
    scrollbarGutter: 'stable',
});
