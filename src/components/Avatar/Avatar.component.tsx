import { Avatar as MuiAvatar, Box } from '@mui/material';

import { useStyles } from './Avatar.styles';
import { AvatarProps } from './Avatar.types';

/**
 * Avatar component that wraps MUI Avatar with custom styles.
 */
export const Avatar = (props: AvatarProps) => {
    const {
        className,
        backgroundColor,
        size,
        outerRingColor,
        innerRingColor,
        outerRingWidth,
        innerRingWidth,
        textColor,
        ...avatarProps
    } = props;
    const { classes, cx } = useStyles({
        backgroundColor,
        size,
        outerRingColor,
        innerRingColor,
        outerRingWidth,
        innerRingWidth,
        textColor,
    });

    return (
        <Box className={classes.avatarOuterRing}>
            <Box className={classes.avatarInnerRing}>
                <MuiAvatar
                    className={cx(classes.avatar, className)}
                    {...avatarProps}
                />
            </Box>
        </Box>
    );
};
