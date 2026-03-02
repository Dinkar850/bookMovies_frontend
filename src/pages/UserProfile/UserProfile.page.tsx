import { UseFormSetError } from 'react-hook-form';

import { MailOutline } from '@mui/icons-material';
import {
    Alert,
    Box,
    Snackbar,
    Stack,
    Typography,
    useMediaQuery,
} from '@mui/material';

import { Avatar, Form, Loader } from '@components';
import { useAuth } from '@hooks';
import { useGetUserQuery, useUpdateProfileMutation } from '@services';
import type { User } from '@types';
import { formErrorHandler } from '@utils';

import { userProfileConfig, userProfileKeyMap } from './UserProfile.config';
import { useStyles } from './UserProfile.styles';

export const UserProfile = () => {
    const [userProfile, { isSuccess, reset }] = useUpdateProfileMutation();
    const {
        classes,
        theme: { palette, breakpoints },
    } = useStyles();

    const { isAuthenticated, isAuthLoading, isAuthError } = useAuth();
    const { data: user, isLoading: isUserLoading } = useGetUserQuery(
        undefined,
        {
            skip: !isAuthenticated,
        },
    );
    const isTab = useMediaQuery(breakpoints.up('xs'));

    if (isAuthLoading || isUserLoading) {
        return <Loader />;
    }

    if (isAuthError || !user) {
        throw new Error('Something went wrong');
    }

    const onSubmit = async (data: User, setError: UseFormSetError<User>) => {
        try {
            await userProfile(data).unwrap();
        } catch (err) {
            formErrorHandler<User>(err, setError, userProfileKeyMap);
        }
    };

    return (
        <Box className={classes.mainContainer}>
            {isSuccess && (
                <Snackbar
                    open={isSuccess}
                    autoHideDuration={3000}
                    onClose={reset}
                    anchorOrigin={{ vertical: 'top', horizontal: 'center' }}
                >
                    <Alert
                        className={classes.snackbar}
                        severity="success"
                        variant="filled"
                        onClose={reset}
                    >
                        Profile updated successfully!
                    </Alert>
                </Snackbar>
            )}
            <Stack justifyContent="center" alignItems="center" spacing={4}>
                <Stack justifyContent="center" alignItems="center">
                    <Avatar
                        size={isTab ? 150 : 100}
                        src={user.profileImage ?? undefined}
                        outerRingColor={palette.secondary.main}
                        outerRingWidth={2}
                        innerRingColor={palette.background.paper}
                        innerRingWidth={3}
                        backgroundColor="transparent"
                        textColor={palette.secondary.main}
                        className={classes.avatar}
                    >
                        {!user.profileImage && user.firstName[0]}
                    </Avatar>
                </Stack>
                <Box className={classes.infoRow}>
                    <Box className={classes.infoIcon}>
                        <MailOutline />
                    </Box>
                    <Typography
                        variant="subtitle1"
                        lines={1}
                        className={classes.infoText}
                        sx={{ maxWidth: 800 }}
                    >
                        {user.email}
                    </Typography>
                </Box>
            </Stack>
            <Form<User>
                config={userProfileConfig(user, classes)}
                onSubmit={onSubmit}
            />
        </Box>
    );
};
