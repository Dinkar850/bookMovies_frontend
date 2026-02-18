import { Avatar as MuiAvatar, Box } from '@mui/material';

import { useStyles } from './Avatar.styles';
import { AvatarProps } from './Avatar.types';

/**
 * Avatar component that wraps MUI Avatar with custom styles.
 */
export const Avatar = (props: AvatarProps) => {
    const { className, ...avatarProps } = props;
    const { classes, cx } = useStyles(props);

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
