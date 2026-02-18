import {
    LogoutOutlined,
    MailOutline,
    PersonOutline,
    PhoneOutlined,
} from '@mui/icons-material';
import {
    Box,
    Button,
    Chip,
    Divider,
    Popover,
    Stack,
    Typography,
} from '@mui/material';

import { Avatar, GlassCard } from '@components';

import { useStyles } from './UserPopover.styles';
import { UserPopoverProps } from './UserPopover.types';

export const UserPopover = ({
    user,
    onLogout,
    onProfileClick,
    ...props
}: UserPopoverProps) => {
    const {
        classes,
        cx,
        theme: { palette },
    } = useStyles();

    return (
        <Popover {...props} className={classes.popover} transitionDuration={0}>
            <GlassCard
                className={classes.popoverContainer}
                applyBorder
                applyShadow
            >
                <Stack justifyContent="flex-start">
                    <Stack spacing={6} sx={{ px: 4, py: 6 }}>
                        <Box className={classes.avatarName}>
                            <Avatar
                                size={48}
                                src={user.profileImage}
                                outerRingColor={palette.secondary.main}
                                outerRingWidth={2}
                                innerRingColor={palette.background.paper}
                                innerRingWidth={3}
                            />
                            <Stack spacing={3}>
                                <Typography variant="subtitle1" lines={2}>
                                    {user.firstName} {user.lastName}
                                </Typography>
                                <Chip
                                    className={classes.memberChip}
                                    label="Member"
                                />
                            </Stack>
                        </Box>
                        <Stack spacing={3}>
                            <Box className={classes.infoRow}>
                                <Box className={classes.infoIcon}>
                                    <MailOutline />
                                </Box>
                                <Typography
                                    variant="subtitle2"
                                    lines={1}
                                    className={classes.infoText}
                                >
                                    {user.email}
                                </Typography>
                            </Box>
                            <Box className={classes.infoRow}>
                                <Box className={classes.infoIcon}>
                                    <PhoneOutlined />
                                </Box>
                                <Typography
                                    variant="subtitle2"
                                    className={classes.infoText}
                                >
                                    +91 {user.phoneNumber}
                                </Typography>
                            </Box>
                        </Stack>
                    </Stack>
                    <Divider className={classes.divider} />
                    <Stack
                        justifyContent="flex-start"
                        sx={{ py: 4, px: 2 }}
                        spacing={1}
                    >
                        <Button
                            variant="text"
                            startIcon={<PersonOutline />}
                            className={classes.popoverButtons}
                            onClick={onProfileClick}
                        >
                            View Profile
                        </Button>
                        <Button
                            variant="text"
                            startIcon={<LogoutOutlined />}
                            className={cx(
                                classes.popoverButtons,
                                classes.logoutButton,
                            )}
                            onClick={onLogout}
                        >
                            Log out
                        </Button>
                    </Stack>
                </Stack>
            </GlassCard>
        </Popover>
    );
};
