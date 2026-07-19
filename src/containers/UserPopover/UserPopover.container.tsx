import { Link } from 'react-router-dom';

import {
    LogoutOutlined,
    MailOutline,
    PersonOutline,
    PhoneOutlined,
} from '@mui/icons-material';
import {
    Box,
    Button,
    Divider,
    Popover,
    Stack,
    Typography,
} from '@mui/material';

import { Avatar, Chip, GlassCard } from '@components';
import { ROUTES } from '@constants';
import { useAuth } from '@hooks';
import { useLogoutMutation } from '@services';
import { isFetchBaseQueryError } from '@utils';

import { useStyles } from './UserPopover.styles';
import { UserPopoverProps } from './UserPopover.types';

export const UserPopover = ({
    onCloseUserPopover,
    ...props
}: UserPopoverProps) => {
    const {
        classes,
        cx,
        theme: { palette },
    } = useStyles();

    const [logout] = useLogoutMutation();
    const { user } = useAuth();

    // Avatar on header ensures that user is authenticated and loaded before accessing this user popover through clicking Avatar, and so has been loosely handled
    if (!user) return;

    /**
     * Handles logout functionality and error logging
     */
    const handleLogout = async () => {
        try {
            await logout().unwrap();
            onCloseUserPopover();
        } catch (err) {
            if (isFetchBaseQueryError(err)) {
                console.error('Logout failed with status:', err.status);
            } else if (err instanceof Error) {
                console.error(err.message);
            } else {
                console.error('Unknown error during logout', err);
            }
        }
    };

    return (
        <Popover
            {...props}
            onClose={onCloseUserPopover}
            className={classes.popover}
            transitionDuration={0}
        >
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
                                src={user.profileImage ?? undefined}
                                outerRingColor={palette.secondary.main}
                                outerRingWidth={2}
                                innerRingColor={palette.background.paper}
                                innerRingWidth={3}
                                backgroundColor="transparent"
                                textColor={palette.secondary.main}
                            >
                                {!user.profileImage && user.firstName[0]}
                            </Avatar>
                            <Stack
                                spacing={3}
                                sx={{ minWidth: 0 }}
                                alignItems="flex-start"
                            >
                                <Typography variant="subtitle1" lines={2}>
                                    {user.firstName} {user.lastName}
                                </Typography>
                                <Chip
                                    backgroundColor={palette.secondary.dark}
                                    textColor={palette.secondary.main}
                                    height={20}
                                    applyBorder
                                    fontSize={10}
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
                            component={Link}
                            to={ROUTES.PROFILE}
                            startIcon={<PersonOutline />}
                            className={classes.popoverButtons}
                            onClick={onCloseUserPopover}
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
                            onClick={() => void handleLogout()}
                        >
                            Log out
                        </Button>
                    </Stack>
                </Stack>
            </GlassCard>
        </Popover>
    );
};
