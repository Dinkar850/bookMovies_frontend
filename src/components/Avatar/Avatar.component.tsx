import { Avatar as MuiAvatar } from '@mui/material';

import { useStyles } from './Avatar.styles';
import { AvatarProps } from './Avatar.types';

/**
 * Avatar component that wraps MUI Avatar with custom styles.
 */
export const Avatar = ({ size, ...props }: AvatarProps) => {
    const { classes } = useStyles({ size });

    return <MuiAvatar className={classes.avatar} {...props} />;
};
