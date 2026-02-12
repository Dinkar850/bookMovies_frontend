import { UseFormSetError } from 'react-hook-form';
import { useDispatch } from 'react-redux';
import { Link, useNavigate } from 'react-router-dom';

import { Box, Stack, Typography } from '@mui/material';

import { Form, GlassCard } from '@components';
import { ROUTES } from '@constants';
import { setToken } from '@slice';
import { serverErrorHandler } from '@utils';

import { useLoginMutation } from './Login.api';
import { loginConfig } from './Login.config';
import { useStyles } from './Login.styles';
import type { LoginForm } from './Login.types';

export const Login = () => {
    const {
        classes,
        theme: { palette },
    } = useStyles();

    const dispatch = useDispatch();
    const navigate = useNavigate();

    const [login] = useLoginMutation();

    /**
     * Submit function for Signup form
     *
     * @param data Data entered in the form to be submitted
     * @param setError Sets error for react-hook-form (field or root specific)
     */
    const onSubmit = async (
        data: LoginForm,
        setError: UseFormSetError<LoginForm>,
    ) => {
        try {
            const res = await login(data).unwrap();
            dispatch(setToken(res.access));
            void navigate(ROUTES.ROOT);
        } catch (err) {
            serverErrorHandler<LoginForm>(err, setError);
        }
    };

    return (
        <Box className={classes.outerContainer}>
            <GlassCard className={classes.innerContainer} blurIntensity={8}>
                <Box className={classes.imageWrapper}>
                    <Stack className={classes.mainTextContainer} spacing={8}>
                        <Stack>
                            <Typography
                                variant="h1"
                                color={palette.primary.light}
                                lines={2}
                            >
                                Welcome Back
                            </Typography>
                            <Typography variant="h1" lines={2}>
                                to the Action
                            </Typography>
                        </Stack>
                        <Typography color={palette.text.secondary} lines={4}>
                            Your seat is waiting. Sign in to access your
                            tickets, rewards, and booking history.
                        </Typography>
                    </Stack>
                </Box>
                <Stack spacing={8} className={classes.formWrapper}>
                    <Stack spacing={1}>
                        <Typography variant="h2" lines={2}>
                            Sign In to Your Account
                        </Typography>
                        <Typography lines={2}>
                            Don&apos;t have an account?{' '}
                            <Link
                                to={`/${ROUTES.SIGNUP}`}
                                className={classes.link}
                            >
                                Create one now
                            </Link>
                        </Typography>
                    </Stack>
                    <Form<LoginForm> config={loginConfig} onSubmit={onSubmit} />
                </Stack>
            </GlassCard>
        </Box>
    );
};
