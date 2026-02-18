import { useEffect, useState } from 'react';

import { Link } from 'react-router-dom';

import { Box, Button, Stack, Typography } from '@mui/material';

import bg4 from '@assets/images/avengers.webp';
import bg3 from '@assets/images/harry_potter.webp';
import bg2 from '@assets/images/harry_potter_2.webp';
import bg1 from '@assets/images/inception.webp';
import bg5 from '@assets/images/interstellar.webp';
import { ROUTES } from '@constants';

import { BACKGROUND_TRANSITION_DELAY } from './Home.constants';
import { useStyles } from './Home.styles';

export const Home = () => {
    const { classes, cx } = useStyles();
    const backgrounds = [bg1, bg2, bg3, bg4, bg5];
    const [bgIndex, setBgIndex] = useState(0);

    useEffect(() => {
        const interval = setInterval(() => {
            setBgIndex((prev) => (prev + 1) % backgrounds.length);
        }, BACKGROUND_TRANSITION_DELAY);

        return () => clearInterval(interval);
    }, [backgrounds.length]);

    return (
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
                <Stack spacing={4} sx={{ p: 2 }}>
                    <Typography variant="h1" align="center">
                        Welcome to{' '}
                        <span className={classes.heading}>BookMovies</span> -
                        your Show Starts{' '}
                        <span className={classes.here}>Here</span>
                    </Typography>
                    <Typography variant="body1" align="center">
                        Book tickets instantly and experience movies the way
                        they&apos;re meant to be watched, where every show feels
                        special and every seat feels right!
                    </Typography>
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
                        className={cx(classes.buttons, classes.cinemasButton)}
                        component={Link}
                        to={ROUTES.CINEMAS}
                    >
                        View Cinemas
                    </Button>
                </Box>
            </Stack>
        </Stack>
    );
};
