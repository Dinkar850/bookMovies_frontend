import { HTMLAttributes, useEffect, useState } from 'react';

import { useSelector } from 'react-redux';
import { Link, useSearchParams } from 'react-router-dom';

import { Error as ErrorIcon, SearchOff } from '@mui/icons-material';
import { Box, CircularProgress, Typography } from '@mui/material';

import {
    Autocomplete,
    AutocompleteOption,
    autocompleteOptionMapper,
    Error as ErrorComponent,
    Grid,
    InfoCard,
} from '@components';
import {
    CINEMA_ERROR_MESSAGES,
    ROUTES,
    SEARCH_PARAM_KEY,
    STATUS_CODES,
} from '@constants';
import { useDebounce, useIntersectionObserver } from '@hooks';
import { ContentLayout } from '@layouts';
import { useGetCinemasQuery, useGetCitiesQuery } from '@services';
import { RootState } from '@store';
import { CinemaList } from '@types';

import {
    CINEMA_OPTIONS_LIST_OFFSET,
    CINEMA_SKELETONS_COUNT,
    DEBOUNCE_TIME,
} from './Cinemas.constants';
import { useStyles } from './Cinemas.styles';

export const Cinemas = () => {
    const [cinemas, setCinemas] = useState<CinemaList[]>([]);
    const [cursor, setCursor] = useState<string | null>(null);
    const [observerEnabled, setObserverEnabled] = useState(false);
    const cityId = useSelector((state: RootState) => state.city.selectedCityId);
    const { data: cities } = useGetCitiesQuery();
    const [searchParams, setSearchParams] = useSearchParams();
    const search = searchParams.get(SEARCH_PARAM_KEY) ?? undefined;
    const [inputValue, setInputValue] = useState(search ?? '');
    const debouncedSearch = useDebounce(inputValue.trim(), DEBOUNCE_TIME);
    const stringSearchParams = searchParams.toString();
    const { classes } = useStyles();

    const { data, isFetching, isError } = useGetCinemasQuery({
        cursor,
        cityId,
        search,
    });

    // Resets state and cursor on change of cityId and search params
    useEffect(() => {
        setCursor(null);
        setCinemas([]);
    }, [cityId, stringSearchParams]);

    // Sets updated data for cinemas on each change in data fetched by different cursors
    useEffect(() => {
        if (!data) return;

        setCinemas((prev) =>
            cursor === null ? data.cinemas : [...prev, ...data.cinemas],
        );
    }, [data]);

    // Responsible for enabling intersection observer based on data presence
    useEffect(() => {
        if (!data) return;

        // enable observer only if first page has data
        if (data.cinemas.length > 0) {
            setObserverEnabled(true);
        }

        // disable observer if no next page
        if (!data.nextCursor) {
            setObserverEnabled(false);
        }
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

    const cinemaOptions: AutocompleteOption[] = cinemas
        ? autocompleteOptionMapper(
              cinemas,
              (cinema) => cinema.id,
              (cinema) => cinema.name,
          )
        : [];

    // Obtains the ref returned by the intersection observer hook to be attached to the senitel element
    const observerRef = useIntersectionObserver({
        enabled: observerEnabled,
        onIntersect: () => {
            if (!data?.nextCursor || isFetching) return;

            setCursor((prev) =>
                prev === data.nextCursor ? prev : data.nextCursor,
            );
        },
    });

    const isServerError = isError && !isFetching;

    const isEmpty =
        !isFetching && data !== undefined && data.cinemas.length === 0;

    return (
        <ContentLayout
            header={
                <Typography variant="h1" className={classes.cinemaHeading}>
                    Cinemas in{' '}
                    <span className={classes.yellowGradient}>
                        {cities?.find((c) => c.id === cityId)?.name}
                    </span>
                </Typography>
            }
            toolbar={
                <Autocomplete
                    freeSolo
                    className={classes.autocompleteRoot}
                    options={cinemaOptions}
                    filterOptions={(options) =>
                        cinemaOptions.length === 0 ? [] : options
                    }
                    inputValue={inputValue}
                    loading={isFetching}
                    renderOption={handleRenderOption}
                    offset={CINEMA_OPTIONS_LIST_OFFSET}
                    popperClassName={classes.autocompletePopper}
                    inputPlaceholderText="Search cinemas"
                    onInputChange={(_, value) => setInputValue(value)}
                />
            }
        >
            <Box className={classes.cardsContainer}>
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
                        opacity={0.6}
                        customContent={{
                            media: (
                                <SearchOff
                                    sx={{ height: 72, width: 72 }}
                                    color="secondary"
                                />
                            ),
                            title: CINEMA_ERROR_MESSAGES.NO_CINEMAS_FOUND,
                            description:
                                CINEMA_ERROR_MESSAGES.NO_CINEMA_FOR_CITY_SEARCH,
                        }}
                    />
                ) : (
                    <>
                        <Grid
                            gap={4}
                            minWidth={150}
                            widths={{ xs: 200, sm: 232 }}
                            gaps={{ sm: 10 }}
                        >
                            {isFetching && !cinemas.length
                                ? Array.from({
                                      length: CINEMA_SKELETONS_COUNT,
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
                            <InfoCard
                                className={classes.card}
                                title={'potato'}
                                description={'tomato'}
                                chipArray={['papeeta']}
                            />
                            <InfoCard
                                className={classes.card}
                                title={'potato'}
                                description={'tomato'}
                                chipArray={['papeeta']}
                            />
                            <InfoCard
                                className={classes.card}
                                title={'potato'}
                                description={'tomato'}
                                chipArray={['papeeta']}
                            />
                            <InfoCard
                                className={classes.card}
                                title={'potato'}
                                description={'tomato'}
                                chipArray={['papeeta']}
                                sx={{ minHeight: 223 }}
                            />
                        </Grid>
                        {/* Sentinel */}
                        {observerEnabled && <Box ref={observerRef} />}
                    </>
                )}

                {isFetching && cinemas.length > 0 && (
                    <CircularProgress
                        color="secondary"
                        sx={{ margin: '0 auto', display: 'flex' }}
                    />
                )}
            </Box>
        </ContentLayout>
    );
};
