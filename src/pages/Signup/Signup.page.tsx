import { UseFormSetError } from 'react-hook-form';
import { useDispatch } from 'react-redux';
import { Link, useNavigate } from 'react-router-dom';

import { Box, Divider, Stack, Typography } from '@mui/material';

import { Form, GlassCard } from '@components';
import { ROUTES } from '@constants';
import { setToken } from '@slice';
import { serverErrorHandler } from '@utils';

import { useSignupMutation } from './Signup.api';
import { signupConfig, signupKeyMap } from './Signup.config';
import { useStyles } from './Signup.styles';
import type { SignupForm } from './Signup.types';

export const Signup = () => {
    const {
        classes,
        theme: { palette },
    } = useStyles();

    const dispatch = useDispatch();
    const navigate = useNavigate();

    const [signup] = useSignupMutation();

    /**
     * Submit function for Signup form
     *
     * @param data Data entered in the form to be submitted
     * @param setError Sets error for react-hook-form (field or root specific)
     */
    const onSubmit = async (
        data: SignupForm,
        setError: UseFormSetError<SignupForm>,
    ) => {
        try {
            const res = await signup(data).unwrap();
            dispatch(setToken(res.access));
            void navigate(ROUTES.ROOT);
        } catch (err) {
            serverErrorHandler<SignupForm>(err, setError, signupKeyMap);
        }
    };

    return (
        <Box className={classes.outerContainer}>
            <GlassCard className={classes.innerContainer}>
                <Box className={classes.imageWrapper}>
                    <Stack className={classes.mainTextContainer} spacing={8}>
                        <Stack>
                            <Typography
                                variant="h1"
                                color={palette.primary.light}
                                lines={2}
                            >
                                Unlock the Ultimate
                            </Typography>
                            <Typography variant="h1" lines={2}>
                                Cinema Experience
                            </Typography>
                        </Stack>
                        <Typography color={palette.text.secondary} lines={4}>
                            Join thousands of movie enthusiasts. Get early
                            access to tickets, exclusive rewards, and
                            personalized recommendations.
                        </Typography>
                    </Stack>
                </Box>
                <Stack spacing={8} className={classes.formWrapper}>
                    <Stack spacing={1}>
                        <Typography variant="h2" lines={1}>
                            Create account
                        </Typography>
                        <Typography lines={2}>
                            Already have an account?{' '}
                            <Link
                                to={`/${ROUTES.LOGIN}`}
                                className={classes.link}
                            >
                                Sign In
                            </Link>
                        </Typography>
                    </Stack>
                    <Form<SignupForm>
                        config={signupConfig}
                        onSubmit={onSubmit}
                    />
                    <Divider />
                    <Typography
                        align="center"
                        color={palette.text.secondary}
                        variant="caption"
                        lines={3}
                    >
                        By creating an account, you agree to our{' '}
                        <span className={classes.highlight}>
                            Terms of Service
                        </span>{' '}
                        and{' '}
                        <span className={classes.highlight}>
                            Privacy Policy
                        </span>
                    </Typography>
                </Stack>
            </GlassCard>
        </Box>
    );
};
