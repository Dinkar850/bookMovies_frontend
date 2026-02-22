import { useEffect, useState } from 'react';

import { Link } from 'react-router-dom';

import { Box, Button, Stack, Typography } from '@mui/material';

import bg4 from '@assets/images/avengers.webp';
import bg3 from '@assets/images/harry_potter.webp';
import bg2 from '@assets/images/harry_potter_2.webp';
import bg1 from '@assets/images/inception.webp';
import bg5 from '@assets/images/interstellar.webp';
import { ROUTES } from '@constants';
import { LatestReleases, TopCinemas } from '@containers';

import { BACKGROUND_TRANSITION_DELAY } from './Home.constants';
import { useStyles } from './Home.styles';

const backgrounds = [bg1, bg2, bg3, bg4, bg5];

export const Home = () => {
    const {
        classes,
        cx,
        theme: { palette },
    } = useStyles();
    const [bgIndex, setBgIndex] = useState(0);

    useEffect(() => {
        const interval = setInterval(() => {
            setBgIndex((prev) => (prev + 1) % backgrounds.length);
        }, BACKGROUND_TRANSITION_DELAY);

        return () => clearInterval(interval);
    }, []);

    return (
        <Stack className={classes.mainContainer}>
            <Stack className={classes.outerContainer}>
                <Stack
                    alignItems="center"
                    justifyContent="center"
                    className={classes.innerContainer}
                    sx={{
                        backgroundImage: `url(${backgrounds[bgIndex]})`,
                        height: '100%',
                        width: '100%',
                    }}
                >
                    <Stack spacing={8} sx={{ p: 2 }}>
                        <Stack spacing={4} sx={{ p: 2 }}>
                            <Typography variant="h1" align="center">
                                Welcome to{' '}
                                <span className={classes.yellowGradient}>
                                    BookMovies
                                </span>{' '}
                                - your Show Starts{' '}
                                <span className={classes.blueGradient}>
                                    Here
                                </span>
                            </Typography>
                            <Typography variant="body1" align="center">
                                Book tickets instantly and experience movies the
                                way they&apos;re meant to be watched, where
                                every show feels special and every seat feels
                                right!
                            </Typography>
                        </Stack>
                        <Box className={classes.statsContainer}>
                            <Stack alignItems="center">
                                <Typography
                                    variant="h2"
                                    className={classes.blueGradient}
                                >
                                    50+
                                </Typography>
                                <Typography
                                    variant="caption"
                                    color={palette.text.secondary}
                                >
                                    LOCATIONS
                                </Typography>
                            </Stack>
                            <Stack alignItems="center">
                                <Typography
                                    variant="h2"
                                    className={classes.blueGradient}
                                >
                                    4K
                                </Typography>
                                <Typography
                                    variant="caption"
                                    color={palette.text.secondary}
                                >
                                    SCREENS
                                </Typography>
                            </Stack>
                            <Stack alignItems="center">
                                <Typography
                                    variant="h2"
                                    className={classes.blueGradient}
                                >
                                    10M+
                                </Typography>
                                <Typography
                                    variant="caption"
                                    color={palette.text.secondary}
                                >
                                    HAPPY VIEWERS
                                </Typography>
                            </Stack>
                        </Box>
                    </Stack>
                    <Box className={classes.buttonsContainer}>
                        <Button
                            variant="glow"
                            component={Link}
                            className={classes.buttons}
                            to={ROUTES.MOVIES}
                        >
                            Explore Movies
                        </Button>
                        <Button
                            variant="outlined"
                            className={cx(
                                classes.buttons,
                                classes.cinemasButton,
                            )}
                            component={Link}
                            to={ROUTES.CINEMAS}
                        >
                            View Cinemas
                        </Button>
                    </Box>
                </Stack>
            </Stack>
            <LatestReleases />
            <TopCinemas />
        </Stack>
    );
};
