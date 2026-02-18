import { makeStyles } from 'tss-react/mui';

import { AvatarProps } from './Avatar.types';

export const useStyles = makeStyles<AvatarProps>()(
    ({ typography: { pxToRem } }, { size }) => ({
        avatar: {
            ...(size && {
                height: pxToRem(size),
                width: pxToRem(size),
            }),
        },
    }),
);
