import { UseFormSetError } from 'react-hook-form';
import { Link, useLocation, useNavigate } from 'react-router-dom';

import { Box, Divider, Stack, Typography } from '@mui/material';

import { Form, GlassCard } from '@components';
import { ROUTES } from '@constants';
import { useSignupMutation } from '@services';
import { AuthLocationState } from '@types';
import { formErrorHandler } from '@utils';

import { signupConfig, signupKeyMap } from './Signup.config';
import { useStyles } from './Signup.styles';
import type { SignupForm } from './Signup.types';

export const Signup = () => {
    const {
        classes,
        theme: { palette },
    } = useStyles();

    const navigate = useNavigate();
    const location = useLocation();
    const state = location.state as AuthLocationState | null;
    const from = state?.from ?? ROUTES.ROOT;

    const [signup] = useSignupMutation();

    /**
     * Submit function for Signup form, navigates to from by setting previous location state as null
     *
     * @param data Data entered in the form to be submitted
     * @param setError Sets error for react-hook-form (field or root specific)
     */
    const onSubmit = async (
        data: SignupForm,
        setError: UseFormSetError<SignupForm>,
    ) => {
        try {
            await signup(data).unwrap();

            void navigate(from, {
                replace: true,
                state: null,
            });
        } catch (err) {
            formErrorHandler<SignupForm>(err, setError, signupKeyMap);
        }
    };

    return (
        <Box className={classes.outerContainer}>
            <GlassCard
                className={classes.innerContainer}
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
                <Stack spacing={4} className={classes.formWrapper}>
                    <Stack spacing={1}>
                        <Typography variant="h2" lines={1}>
                            Create account
                        </Typography>
                        <Typography lines={2}>
                            Already have an account?{' '}
                            <Link
                                to={`/${ROUTES.LOGIN}`}
                                state={state}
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
