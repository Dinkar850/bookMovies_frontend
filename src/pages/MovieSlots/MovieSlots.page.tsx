import { useEffect } from 'react';

import { useSelector } from 'react-redux';
import { Link, useParams, useSearchParams } from 'react-router-dom';

import {
    AccessTime,
    CalendarMonth,
    Error as ErrorIcon,
    LocationOn,
    SearchOff,
} from '@mui/icons-material';
import {
    Box,
    CircularProgress,
    List,
    ListItem,
    Stack,
    Typography,
    useMediaQuery,
} from '@mui/material';

import {
    Chip,
    Error as ErrorComponent,
    Filter,
    Loader,
    SelectedFilters,
    SlotItem,
} from '@components';
import { ROUTES, SLOT_ERROR_MESSAGES, STATUS_CODES, TODAY } from '@constants';
import { ContentLayout } from '@layouts';
import { useGetMovieBySlugQuery, useGetSlotsQuery } from '@services';
import type { RootState } from '@store';
import {
    capitalizeFirstLetter,
    dateFormatter,
    durationFormatter,
    filtersDeserializer,
    filtersSeriazlier,
    isValidDate,
} from '@utils';

import { slotsFilterSections } from './MovieSlots.config';
import { groupSlotsByCinema } from './MovieSlots.helpers';
import { useStyles } from './MovieSlots.styles';

export const MovieSlots = () => {
    const { slug } = useParams<{ slug: string }>();

    const cityId = useSelector((state: RootState) => state.city.selectedCityId);

    const [searchParams, setSearchParams] = useSearchParams();

    const selectedFilters: SelectedFilters = filtersSeriazlier(
        searchParams,
        slotsFilterSections,
    );

    const {
        data: movie,
        isFetching: isMovieFetching,
        isLoading: isMovieLoading,
        isError: isMovieError,
    } = useGetMovieBySlugQuery(slug!, {
        skip: !slug,
    });

    const {
        classes,
        theme: { breakpoints, palette },
    } = useStyles({ img: movie?.coverImage });

    const isTab = useMediaQuery(breakpoints.up('xs'));

    const isDateValid =
        selectedFilters.date && isValidDate(selectedFilters.date[0] as string);

    // Injects today's date into URL if missing or invalid date is passed
    useEffect(() => {
        const dateFromUrl = selectedFilters.date?.[0] as string;

        if (!isValidDate(dateFromUrl)) {
            setSearchParams(
                filtersDeserializer(
                    {
                        ...selectedFilters,
                        date: [TODAY],
                    },
                    slotsFilterSections,
                ),
                { replace: true },
            );
        }
    }, [selectedFilters.date, setSearchParams]);

    const {
        data: initialSlots,
        isFetching,
        isError,
    } = useGetSlotsQuery(
        {
            movies: slug!,
            cityId,
            ...selectedFilters,
        },
        {
            skip: !slug || !cityId || !isDateValid,
        },
    );

    if (isMovieLoading || isMovieFetching) return <Loader />;

    if (!isMovieFetching && (isMovieError || !movie)) {
        return (
            <ErrorComponent
                variant="page"
                statusCode={STATUS_CODES.NOT_FOUND}
            />
        );
    }

    const groupedCinemas = initialSlots ? groupSlotsByCinema(initialSlots) : [];

    const isServerError = isError && !isFetching;

    const isEmpty =
        !isFetching && initialSlots !== undefined && initialSlots.length === 0;

    return (
        <ContentLayout
            header={
                <Stack
                    alignItems="flex-start"
                    className={classes.header}
                    spacing={9}
                >
                    <Typography variant="h1" lines={2}>
                        Slots for{' '}
                        <span className={classes.yellowGradient}>
                            {movie.name}
                        </span>
                    </Typography>

                    <Stack alignItems="flex-start" spacing={4}>
                        <Box className={classes.detailsContainer}>
                            <Box className={classes.detail}>
                                <AccessTime className={classes.icons} />
                                <Typography color={palette.text.primary}>
                                    {durationFormatter(movie.duration)}
                                </Typography>
                            </Box>

                            <Box className={classes.dot} />

                            <Box className={classes.detail}>
                                <CalendarMonth className={classes.icons} />
                                <Typography color={palette.text.primary}>
                                    {dateFormatter(movie.releaseDate)}
                                </Typography>
                            </Box>
                        </Box>

                        <Typography
                            variant="subtitle1"
                            color={palette.secondary.main}
                            className={classes.languages}
                        >
                            {movie?.languages
                                .map(capitalizeFirstLetter)
                                .join(', ')}
                        </Typography>

                        <Box className={classes.chipContainer}>
                            {[...(movie?.genres ?? [])]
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

                    <Stack spacing={2}>
                        <Typography
                            color={palette.primary.light}
                            variant="subtitle1"
                        >
                            Description
                        </Typography>
                        <Typography>{movie?.description}</Typography>
                    </Stack>
                </Stack>
            }
            toolbar={
                <Box className={classes.filterContainer}>
                    <Typography variant="h3">
                        {isTab ? (
                            'Select Date: '
                        ) : (
                            <Box sx={{ display: 'flex', alignItems: 'center' }}>
                                <CalendarMonth />
                                <Typography>: </Typography>
                            </Box>
                        )}
                    </Typography>

                    <Filter
                        sections={slotsFilterSections}
                        selected={selectedFilters}
                        isClearable={false}
                        onFilterChange={(next) => {
                            setSearchParams(
                                filtersDeserializer(next, slotsFilterSections),
                            );
                        }}
                    />
                </Box>
            }
        >
            <List className={classes.list}>
                {isFetching && (
                    <Box
                        sx={{
                            display: 'flex',
                            justifyContent: 'center',
                            width: '100%',
                            py: 6,
                        }}
                    >
                        <CircularProgress color="secondary" />
                    </Box>
                )}

                {!isFetching && isServerError && (
                    <ListItem sx={{ width: '100%', justifyContent: 'center' }}>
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
                    </ListItem>
                )}

                {!isFetching && isEmpty && (
                    <ListItem sx={{ width: '100%', justifyContent: 'center' }}>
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
                                title: SLOT_ERROR_MESSAGES.NO_SLOTS_FOUND,
                                description:
                                    SLOT_ERROR_MESSAGES.NO_SLOT_FOR_DATE_CITY,
                            }}
                        />
                    </ListItem>
                )}

                {!isFetching &&
                    !isServerError &&
                    !isEmpty &&
                    groupedCinemas.map(({ cinema, slots }) => {
                        const { id, name, address, city } = cinema;

                        return (
                            <ListItem
                                className={classes.listItem}
                                key={id}
                                disableGutters
                                sx={{ width: '100%' }}
                            >
                                <Stack spacing={6}>
                                    <Stack spacing={3} alignItems="flex-start">
                                        <Typography
                                            variant="overline"
                                            lines={2}
                                        >
                                            {name}
                                        </Typography>

                                        <Box className={classes.detail}>
                                            <LocationOn color="secondary" />
                                            <Typography
                                                variant="body2"
                                                lines={3}
                                            >
                                                {address}
                                            </Typography>
                                        </Box>

                                        <Chip
                                            label={city}
                                            height={24}
                                            fontSize={12}
                                            applyBorder
                                            backgroundColor={
                                                palette.background.default
                                            }
                                            textColor={palette.primary.light}
                                        />
                                    </Stack>

                                    <Box className={classes.slotItemsContainer}>
                                        {slots.map(
                                            ({
                                                id: slotId,
                                                schedule,
                                                price,
                                                language,
                                            }) => (
                                                <Link
                                                    key={slotId}
                                                    to={`/${ROUTES.SLOTS}/${slotId}/${ROUTES.SEAT_LAYOUT}`}
                                                    className={classes.link}
                                                >
                                                    <SlotItem
                                                        time={schedule}
                                                        price={price}
                                                        language={language}
                                                    />
                                                </Link>
                                            ),
                                        )}
                                    </Box>
                                </Stack>
                            </ListItem>
                        );
                    })}
            </List>
        </ContentLayout>
    );
};
