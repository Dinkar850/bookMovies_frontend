import {
    alpha,
    Container as MuiContainer,
    ContainerProps as MuiContainerProps,
    Stack as MuiStack,
    styled,
} from '@mui/material';

import movieIconsBg from '@assets/images/movie-icons-bg.webp';

export const OuterContainer = styled(MuiStack)(({ theme: { palette } }) => ({
    height: '100dvh',

    backgroundImage: `
        radial-gradient(circle at top center, ${alpha(palette.primary.dark, 0.3)}, transparent 65%)
      `,

    // Spans background to the whole page with repetition and prevents styles from interfering with main content
    '&::before': {
        content: '""',
        position: 'fixed',
        inset: 0,
        backgroundImage: `url(${movieIconsBg})`,
        backgroundRepeat: 'repeat',
        backgroundSize: '750px',
        opacity: 0.02,
        pointerEvents: 'none',
        zIndex: -1,
    },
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
