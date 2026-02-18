import { Avatar as MuiAvatar, Box } from '@mui/material';

import { useStyles } from './Avatar.styles';
import { AvatarProps } from './Avatar.types';

/**
 * Avatar component that wraps MUI Avatar with custom styles.
 */
export const Avatar = ({
    size,
    className,
    outerRingColor,
    innerRingColor,
    outerRingWidth,
    innerRingWidth,
    ...props
}: AvatarProps) => {
    const { classes, cx } = useStyles({
        size,
        outerRingColor,
        innerRingColor,
        outerRingWidth,
        innerRingWidth,
    });

    return (
        <Box className={classes.avatarOuterRing}>
            <Box className={classes.avatarInnerRing}>
                <MuiAvatar
                    className={cx(classes.avatar, className)}
                    {...props}
                />
            </Box>
        </Box>
    );
};
