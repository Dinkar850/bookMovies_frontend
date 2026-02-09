import { Box as MuiBox, styled } from '@mui/material';

import isPropValid from '@emotion/is-prop-valid';

import { ErrorComponentProps } from './Error.types';

export const MainContentWrapper = styled(MuiBox, {
    shouldForwardProp: (prop: string) => isPropValid(prop),
})<Pick<ErrorComponentProps, 'fullScreen'>>(({ fullScreen }) => ({
    display: 'flex',
    overflow: 'hidden',
    margin: 'auto',
    flex: 1,
    ...(fullScreen && { height: '100dvh' }),
}));

export const InnerContentWrapper = styled(MuiBox)(
    ({
        theme: {
            mixins: { flexContainer },
            spacing,
        },
    }) => ({
        ...flexContainer(spacing(8), 'center', 'center', 'column'),
        margin: 'auto',
        padding: spacing(1),
    }),
);

export const ImageWrapper = styled(MuiBox)(
    ({
        theme: {
            breakpoints,
            typography: { pxToRem },
        },
    }) => ({
        height: pxToRem(168),
        width: pxToRem(320),

        [breakpoints.up('sm')]: {
            height: pxToRem(320),
            width: pxToRem(640),
        },

        [breakpoints.up('md')]: {
            height: pxToRem(400),
            width: pxToRem(768),
        },
    }),
);
