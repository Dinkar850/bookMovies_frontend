import { keyframes } from 'tss-react';
import { makeStyles } from 'tss-react/mui';

import { HEADER_HEIGHT } from '@constants';

const logoFade = keyframes`
  0% {
    opacity: 0.2;
    transform: scale(0.98);
  }
  50% {
    opacity: 1;
    transform: scale(1);
  }
  100% {
    opacity: 0.2;
    transform: scale(0.98);
  }
`;

export const useStyles = makeStyles()(({ breakpoints }) => ({
    root: {
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        height: `calc(100dvh - ${HEADER_HEIGHT}px)`,
    },

    logoContainer: {
        maxWidth: '50%',

        [breakpoints.up('xs')]: {
            maxWidth: '20%',
        },
    },

    logo: {
        animation: `${logoFade} 1.8s ease-in-out infinite`,
    },
}));
