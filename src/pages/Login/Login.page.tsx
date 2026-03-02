import { UseFormSetError } from 'react-hook-form';
import { Link, useLocation, useNavigate } from 'react-router-dom';

import { Box, Stack, Typography } from '@mui/material';

import { Form, GlassCard } from '@components';
import { ROUTES } from '@constants';
import { useLoginMutation } from '@services';
import { AuthLocationState } from '@types';
import { formErrorHandler } from '@utils';

import { loginConfig } from './Login.config';
import { useStyles } from './Login.styles';
import type { LoginForm } from './Login.types';

export const Login = () => {
    const {
        classes,
        theme: { palette },
    } = useStyles();

    const [login] = useLoginMutation();
    const navigate = useNavigate();
    const location = useLocation();

    const state = location.state as AuthLocationState | null;
    const from = state?.from ?? ROUTES.ROOT;

    /**
     * Handles on submit upon login
     *
     * @param data Data from login form
     * @param setError Sets error if occurs in any field in login form
     */
    const onSubmit = async (
        data: LoginForm,
        setError: UseFormSetError<LoginForm>,
    ) => {
        try {
            await login(data).unwrap();

            void navigate(from, {
                replace: true,
                state: null,
            });
        } catch (err) {
            formErrorHandler<LoginForm>(err, setError);
        }
    };

    return (
        <Box className={classes.outerContainer}>
            <GlassCard
                className={classes.innerContainer}
                blurIntensity={8}
                applyBorder
                applyShadow
            >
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
                                state={state}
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
