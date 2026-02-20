import { makeStyles } from 'tss-react/mui';

import { AvatarProps } from './Avatar.types';

export const useStyles = makeStyles<AvatarProps>()(
    (
        { typography: { pxToRem } },
        {
            size,
            outerRingColor,
            innerRingColor,
            outerRingWidth,
            innerRingWidth,
            backgroundColor,
            textColor,
        },
    ) => ({
        avatar: {
            ...(backgroundColor && {
                backgroundColor,
            }),

            ...(textColor && {
                color: textColor,
            }),

            ...(size && {
                height: pxToRem(size),
                width: pxToRem(size),
            }),
        },

        avatarOuterRing: {
            borderRadius: '50%',
            background: outerRingColor,
            padding: pxToRem(outerRingWidth ?? 0),
        },

        avatarInnerRing: {
            borderRadius: '50%',
            background: innerRingColor,
            padding: pxToRem(innerRingWidth ?? 0),
        },
    }),
);
