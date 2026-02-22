import { HTMLAttributes, useEffect, useState } from 'react';

import { useSelector } from 'react-redux';
import { Link, useSearchParams } from 'react-router-dom';

import { Error as ErrorIcon, FilterAlt, SearchOff } from '@mui/icons-material';
import {
    Box,
    CircularProgress,
    Drawer,
    Stack,
    Toolbar,
    Typography,
    useMediaQuery,
} from '@mui/material';

import placeholderImage from '@assets/images/placeholder.webp';
import {
    Autocomplete,
    AutocompleteOption,
    autocompleteOptionMapper,
    Error as ErrorComponent,
    Filter,
    Grid,
    GridSkeleton,
    IconButton,
    InfoCard,
    Loader,
    SelectedFilters,
} from '@components';
import {
    MOVIE_ERROR_MESSAGES,
    ROUTES,
    SEARCH_PARAM_KEY,
    STATUS_CODES,
} from '@constants';
import { useDebounce, useIntersectionObserver } from '@hooks';
import {
    useGetCitiesQuery,
    useGetGenresQuery,
    useGetLanguagesQuery,
    useGetMoviesQuery,
} from '@services';
import { RootState } from '@store';
import { MovieList } from '@types';
import { filtersDeserializer, filtersSeriazlier } from '@utils';

import { createMoviesFilterConfig } from './Movies.config';
import {
    DEBOUNCE_TIME,
    MOVIE_OPTIONS_LIST_OFFSET,
    MOVIE_OPTIONS_PER_LIST,
} from './Movies.constants';
import { useStyles } from './Movies.styles';

export const Movies = () => {
    const [movies, setMovies] = useState<MovieList[]>([]);
    const [cursor, setCursor] = useState<string | null>(null);
    const [mobileOpen, setMobileOpen] = useState(false);
    const cityId = useSelector((state: RootState) => state.city.selectedCityId);
    const [searchParams, setSearchParams] = useSearchParams();
    const search = searchParams.get(SEARCH_PARAM_KEY) ?? undefined;
    const [inputValue, setInputValue] = useState(search ?? '');
    const debouncedSearch = useDebounce(inputValue.trim(), DEBOUNCE_TIME);
    const stringSearchParams = searchParams.toString();

    const {
        classes,
        theme: { breakpoints, palette },
    } = useStyles();
    const isDesktop = useMediaQuery(breakpoints.up('sm'));

    const { data: cities } = useGetCitiesQuery();

    const {
        data: genres = [],
        isLoading: isGenresLoading,
        isError: isGenresError,
    } = useGetGenresQuery();

    const {
        data: languages = [],
        isLoading: isLanguagesLoading,
        isError: isLanguagesError,
    } = useGetLanguagesQuery();

    const isPrimaryLoading = isGenresLoading || isLanguagesLoading;

    const filterSections = createMoviesFilterConfig({
        genres,
        languages,
    });

    const selectedFilters: SelectedFilters = !isPrimaryLoading
        ? filtersSeriazlier(searchParams, filterSections)
        : {};

    const {
        data,
        isFetching,
        isError: isMoviesError,
    } = useGetMoviesQuery({
        cursor,
        cityId,
        search,
        ...selectedFilters,
    });

    // Resets state and cursor on change of cityId and search params
    useEffect(() => {
        setCursor(null);
        setMovies([]);
    }, [cityId, stringSearchParams]);

    // Sets updated data for movies on each change in data fetched by different cursors
    useEffect(() => {
        if (!data) return;

        setMovies((prev) =>
            cursor === null ? data.movies : [...prev, ...data.movies],
        );
    }, [data]);

    // Enables debouncing on search for setting in url params and setting search param key
    useEffect(() => {
        const next = new URLSearchParams(searchParams);

        if (debouncedSearch) {
            next.set(SEARCH_PARAM_KEY, debouncedSearch);
        } else {
            next.delete(SEARCH_PARAM_KEY);
        }

        setSearchParams(next, { replace: true });
    }, [debouncedSearch]);

    // Obtains the ref returned by the intersection observer hook to be attached to the senitel element
    const observerRef = useIntersectionObserver({
        enabled: !!data?.nextCursor,
        onIntersect: () => {
            if (!data?.nextCursor || isFetching) return;

            setCursor((prev) =>
                prev === data.nextCursor ? prev : data.nextCursor,
            );
        },
    });

    if (isPrimaryLoading) {
        return <Loader />;
    }

    /**
     * Renders each list item UI in autocomplete list
     *
     * @param liProps Props auto generated and saved by autocomplete component for each option
     * @param option Each option in autocomplete list
     * @returns List item rendered in autocomplete list
     */
    const handleRenderOption = (
        liProps: HTMLAttributes<HTMLLIElement> & { key: string },
        option: AutocompleteOption,
    ) => {
        const { key, ...rest } = liProps;

        return (
            <Box
                component="li"
                key={key}
                {...rest}
                className={classes.optionItem}
            >
                <Typography variant="body1" lines={1}>
                    {option.value}
                </Typography>
            </Box>
        );
    };

    const movieOptions: AutocompleteOption[] = movies
        ? autocompleteOptionMapper(
              movies,
              (movie) => movie.id,
              (movie) => movie.name,
          )
        : [];

    const isEmpty =
        !isFetching && data !== undefined && data.movies.length === 0;

    const isServerError =
        (isMoviesError || isGenresError || isLanguagesError) && !isFetching;

    return (
        <Stack className={classes.outerContainer}>
            <Typography variant="h1" className={classes.movieHeading} lines={2}>
                Movies in{' '}
                <span className={classes.yellowGradient}>
                    {cities?.find((c) => c.id === cityId)?.name}
                </span>
            </Typography>

            <Toolbar className={classes.toolbar} disableGutters>
                {isDesktop && (
                    <Typography
                        variant="h3"
                        sx={{ width: 360 }}
                        className={classes.filterHeading}
                    >
                        Filters
                    </Typography>
                )}
                <Autocomplete
                    freeSolo
                    className={classes.autocompleteRoot}
                    options={movieOptions}
                    filterOptions={(options) =>
                        movieOptions.length === 0 ? [] : options
                    }
                    inputValue={inputValue}
                    loading={isFetching}
                    renderOption={handleRenderOption}
                    offset={MOVIE_OPTIONS_LIST_OFFSET}
                    popperClassName={classes.autocompletePopper}
                    inputPlaceholderText="Search movies"
                    onInputChange={(_, value) => setInputValue(value)}
                    {...(!isDesktop && {
                        inputEndElement: (
                            <IconButton
                                onClick={() => setMobileOpen(true)}
                                label="Toggle Drawer"
                                size="large"
                                iconColor={palette.secondary.main}
                            >
                                <FilterAlt fontSize="inherit" />
                            </IconButton>
                        ),
                    })}
                />
            </Toolbar>

            <Box sx={{ display: 'flex', flex: 1 }}>
                <Drawer
                    className={classes.drawer}
                    variant={isDesktop ? 'permanent' : 'temporary'}
                    open={isDesktop || mobileOpen}
                    onClose={() => setMobileOpen(false)}
                >
                    <Filter
                        sections={filterSections}
                        selected={selectedFilters}
                        renderCloseIcon={!isDesktop}
                        displayFilterTitle={!isDesktop}
                        resetKey={cityId}
                        onClose={() => setMobileOpen(false)}
                        onChange={(next) => {
                            setSearchParams(
                                filtersDeserializer(next, filterSections),
                            );
                        }}
                    />
                </Drawer>

                <Box className={classes.cardsContainer}>
                    {isFetching && !movies.length ? (
                        <GridSkeleton
                            items={MOVIE_OPTIONS_PER_LIST}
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
                                    key={movie.id}
                                    to={`/${ROUTES.MOVIES}/${movie.slug}`}
                                    className={classes.noDecoration}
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
                                description:
                                    MOVIE_ERROR_MESSAGES.NO_MOVIE_FOR_CITY_SEARCH_FILTERS,
                            }}
                        />
                    ) : null}
                    {/* Sentinel */}
                    <div ref={observerRef} />

                    {isFetching && (
                        <CircularProgress
                            color="secondary"
                            sx={{ margin: '0 auto', display: 'flex' }}
                        />
                    )}
                </Box>
            </Box>
        </Stack>
    );
};
