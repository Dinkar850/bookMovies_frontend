import { useSelector } from 'react-redux';
import { Link } from 'react-router-dom';

import { Error as ErrorIcon, SearchOff } from '@mui/icons-material';
import { Box, Stack, Typography } from '@mui/material';

import placeholderImage from '@assets/images/placeholder.webp';
import {
    Error as ErrorComponent,
    Grid,
    GridSkeleton,
    InfoCard,
} from '@components';
import { MOVIE_ERROR_MESSAGES, ROUTES, STATUS_CODES } from '@constants';
import { useGetMoviesQuery } from '@services';
import { RootState } from '@store';

import { MAX_MOVIES } from './LatestReleases.constants';
import { useStyles } from './LatestReleases.styles';

export const LatestReleases = () => {
    const { classes, cx } = useStyles();

    const cityId = useSelector((state: RootState) => state.city.selectedCityId);
    const { data, isFetching, isError } = useGetMoviesQuery({
        cursor: null,
        cityId,
    });

    const isEmpty =
        !isFetching && data !== undefined && data.movies.length === 0;

    const isServerError = isError && !isFetching;

    const movies = data?.movies.slice(0, MAX_MOVIES) ?? [];

    return (
        <Stack alignItems="center" sx={{ pb: 12 }}>
            <Stack sx={{ width: '90%' }} spacing={10}>
                <Box className={classes.heading}>
                    <Typography variant="h2">Latest Relases</Typography>
                    <Link
                        to={ROUTES.MOVIES}
                        className={cx(classes.yellowLink, classes.noDecoration)}
                    >
                        See all movies &rarr;
                    </Link>
                </Box>
                {isFetching && !movies.length ? (
                    <GridSkeleton
                        items={MAX_MOVIES}
                        gap={4}
                        minWidth={150}
                        widths={{ xs: 200, sm: 232 }}
                        gaps={{ sm: 10 }}
                        itemHeight={320}
                    />
                ) : isServerError ? (
                    <ErrorComponent
                        variant="inline"
                        statusCode={STATUS_CODES.INTERNAL_SERVER_ERROR}
                        customContent={{
                            media: (
                                <ErrorIcon
                                    sx={{ height: 72, width: 72 }}
                                    color="secondary"
                                />
                            ),
                        }}
                    />
                ) : movies.length ? (
                    <Grid
                        gap={4}
                        minWidth={150}
                        widths={{ xs: 200, sm: 232 }}
                        gaps={{ sm: 10 }}
                    >
                        {movies.map((movie) => (
                            <Link
                                to={`/${ROUTES.MOVIES}/${movie.slug}`}
                                className={classes.noDecoration}
                                key={movie.id}
                            >
                                <InfoCard
                                    className={classes.card}
                                    cardMedia={{
                                        image:
                                            movie.coverImage ??
                                            placeholderImage,
                                        title: movie.name,
                                    }}
                                    subtitle={movie.name}
                                    chipArray={movie.genres}
                                />
                            </Link>
                        ))}
                    </Grid>
                ) : isEmpty ? (
                    <ErrorComponent
                        variant="inline"
                        statusCode={STATUS_CODES.NOT_FOUND}
                        opacity={0.6}
                        customContent={{
                            media: (
                                <SearchOff
                                    sx={{ height: 72, width: 72 }}
                                    color="secondary"
                                />
                            ),
                            title: MOVIE_ERROR_MESSAGES.NO_MOVIES_FOUND,
                            description: MOVIE_ERROR_MESSAGES.NO_MOVIE_FOR_CITY,
                        }}
                    />
                ) : null}
            </Stack>
        </Stack>
    );
};
