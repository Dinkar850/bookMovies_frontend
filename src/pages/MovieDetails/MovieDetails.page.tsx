import { Link, useParams } from 'react-router-dom';

import { AccessTime, CalendarMonth } from '@mui/icons-material';
import { Box, Button, Stack, Typography } from '@mui/material';

import placeholder from '@assets/images/placeholder.webp';
import { Chip, Loader } from '@components';
import { ROUTES, SERVER_ERROR_MESSAGES } from '@constants';
import { useGetMovieBySlugQuery } from '@services';
import { capitalizeFirstLetter, dateFormatter, timeFormatter } from '@utils';

import { useStyles } from './MovieDetails.styles';

export const MovieDetails = () => {
    const { slug } = useParams<{ slug: string }>();

    const {
        data: movie,
        isLoading,
        isError,
    } = useGetMovieBySlugQuery(slug!, {
        skip: !slug,
    });

    const {
        classes,
        theme: { palette },
    } = useStyles({ img: movie?.coverImage });

    if (isLoading) return <Loader />;
    if (isError || !movie)
        throw new Error(SERVER_ERROR_MESSAGES.SOMETHING_WENT_WRONG);

    return (
        <Stack spacing={10}>
            <Box className={classes.movieBanner}>
                <Box className={classes.imageContainer}>
                    <img
                        src={movie.coverImage ?? placeholder}
                        alt={movie.name}
                    />
                </Box>

                <Stack spacing={12} className={classes.mainContentContainer}>
                    <Stack
                        spacing={6}
                        className={classes.textContainer}
                        alignItems="center"
                        justifyContent="center"
                    >
                        <Typography
                            variant="h1"
                            lines={2}
                            className={classes.movieTitle}
                        >
                            {movie.name}
                        </Typography>

                        <Stack direction="row" alignItems="center" spacing={3}>
                            <Stack
                                direction="row"
                                alignItems="center"
                                spacing={1}
                            >
                                <AccessTime className={classes.icons} />
                                <Typography color={palette.text.primary}>
                                    {timeFormatter(movie.duration)}
                                </Typography>
                            </Stack>

                            <Box className={classes.dot} />

                            <Stack
                                direction="row"
                                alignItems="center"
                                spacing={1}
                            >
                                <CalendarMonth className={classes.icons} />
                                <Typography color={palette.text.primary}>
                                    {dateFormatter(movie.releaseDate)}
                                </Typography>
                            </Stack>
                        </Stack>

                        <Typography
                            variant="subtitle1"
                            color={palette.secondary.main}
                            className={classes.languages}
                        >
                            {movie.languages
                                .map(capitalizeFirstLetter)
                                .join(', ')}
                        </Typography>

                        <Box className={classes.chipContainer}>
                            {[...movie.genres]
                                .sort((a, b) => a.localeCompare(b))
                                .map((genre) => (
                                    <Chip
                                        key={genre}
                                        label={capitalizeFirstLetter(genre)}
                                        height={30}
                                        fontSize={15}
                                        applyBorder
                                        backgroundColor={
                                            palette.background.dark
                                        }
                                        textColor={palette.primary.light}
                                    />
                                ))}
                        </Box>
                    </Stack>

                    <Button variant="glow" component={Link} to={ROUTES.SLOTS}>
                        Book Tickets
                    </Button>
                </Stack>
            </Box>

            <Stack spacing={8} className={classes.descriptionContainer}>
                <Typography color={palette.primary.light} variant="h2">
                    About the Movie
                </Typography>
                <Typography>{movie.description}</Typography>
            </Stack>
        </Stack>
    );
};
