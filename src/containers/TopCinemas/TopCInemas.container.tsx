import { useSelector } from 'react-redux';
import { Link } from 'react-router-dom';

import { Error as ErrorIcon, SearchOff } from '@mui/icons-material';
import { Box, Stack, StackProps, Typography } from '@mui/material';

import { Error as ErrorComponent, Grid, InfoCard } from '@components';
import { CINEMA_ERROR_MESSAGES, ROUTES, STATUS_CODES } from '@constants';
import { useGetCinemasQuery } from '@services';
import { RootState } from '@store';

import { MAX_CINEMAS } from './TopCinemas.constants';
import { useStyles } from './TopCinemas.styles';

export const TopCinemas = (props: StackProps) => {
    const { classes, cx } = useStyles();

    const cityId = useSelector((state: RootState) => state.city.selectedCityId);
    const { data, isFetching, isError } = useGetCinemasQuery({
        cursor: null,
        cityId,
    });

    const isEmpty =
        !isFetching && data !== undefined && data.cinemas.length === 0;

    const isServerError = isError && !isFetching;

    const cinemas = data?.cinemas.slice(0, MAX_CINEMAS) ?? [];

    return (
        <Stack {...props} alignItems="center" className={classes.mainContainer}>
            <Stack sx={{ width: '90%' }} spacing={10}>
                <Box className={classes.heading}>
                    <Typography variant="h2">Top Cinemas</Typography>
                    <Link
                        to={ROUTES.CINEMAS}
                        className={cx(classes.yellowLink, classes.noDecoration)}
                    >
                        See all cinemas &rarr;
                    </Link>
                </Box>

                {isServerError ? (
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
                ) : isEmpty && !isFetching ? (
                    <ErrorComponent
                        variant="inline"
                        statusCode={STATUS_CODES.NOT_FOUND}
                        opacity={0.8}
                        customContent={{
                            media: (
                                <SearchOff
                                    sx={{ height: 72, width: 72 }}
                                    color="secondary"
                                />
                            ),
                            title: CINEMA_ERROR_MESSAGES.NO_CINEMAS_FOUND,
                            description:
                                CINEMA_ERROR_MESSAGES.NO_CINEMA_FOR_CITY,
                        }}
                    />
                ) : (
                    <Grid
                        gap={4}
                        minWidth={150}
                        widths={{ xs: 200, sm: 232 }}
                        gaps={{ sm: 10 }}
                    >
                        {isFetching && !cinemas.length
                            ? Array.from({
                                  length: MAX_CINEMAS,
                              }).map((_, index) => (
                                  <InfoCard
                                      key={index}
                                      isLoading
                                      className={classes.skeletonItem}
                                  />
                              ))
                            : cinemas.map((cinema) => (
                                  <Link
                                      to={`/${ROUTES.CINEMAS}/${cinema.id}/${ROUTES.SLOTS}`}
                                      className={classes.noDecoration}
                                      key={cinema.id}
                                  >
                                      <InfoCard
                                          className={classes.card}
                                          title={cinema.name}
                                          description={cinema.address}
                                          chipArray={[cinema.city]}
                                      />
                                  </Link>
                              ))}
                    </Grid>
                )}
            </Stack>
        </Stack>
    );
};
