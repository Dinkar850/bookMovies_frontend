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
    Error as ErrorComponent,
    Filter,
    Loader,
    SelectedFilters,
    SlotItem,
} from '@components';
import { STATUS_CODES, TODAY } from '@constants';
import { ContentLayout } from '@layouts';
import { useGetCinemaByIdQuery, useGetSlotsQuery } from '@services';
import type { RootState } from '@store';
import {
    capitalizeFirstLetter,
    durationFormatter,
    filtersDeserializer,
    filtersSeriazlier,
    isValidDate,
} from '@utils';

import { slotsFilterSections } from './CinemaSlots.config';
import { groupSlotsByMovies } from './CinemaSlots.helpers';
import { useStyles } from './CinemaSlots.styles';

export const CinemaSlots = () => {
    const { id } = useParams<{ id: string }>();

    const cinemaId = id ? Number(id) : undefined;

    const cityId = useSelector((state: RootState) => state.city.selectedCityId);

    const [searchParams, setSearchParams] = useSearchParams();

    const selectedFilters: SelectedFilters = filtersSeriazlier(
        searchParams,
        slotsFilterSections,
    );

    const {
        data: cinema,
        isFetching: isCinemaFetching,
        isLoading: isCinemaLoading,
        isError: isCinemaError,
    } = useGetCinemaByIdQuery(cinemaId!, {
        skip: !cinemaId,
    });

    const {
        classes,
        theme: { breakpoints, palette },
    } = useStyles();

    const isTab = useMediaQuery(breakpoints.up('xs'));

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
            cinemaId: cinemaId!,
            cityId,
            ...selectedFilters,
        },
        {
            skip: !cinemaId || !cityId,
        },
    );

    if (isCinemaLoading || isCinemaFetching) return <Loader />;

    if (!isCinemaFetching && (isCinemaError || !cinema)) {
        return (
            <ErrorComponent
                variant="page"
                statusCode={STATUS_CODES.NOT_FOUND}
            />
        );
    }

    const groupedMovies = initialSlots ? groupSlotsByMovies(initialSlots) : [];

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
                            {cinema.name}
                        </span>
                    </Typography>

                    <Stack alignItems="flex-start" spacing={4}>
                        <Box className={classes.detailsContainer}>
                            <Box className={classes.detail}>
                                <LocationOn className={classes.icons} />
                                <Typography color={palette.text.primary}>
                                    {cinema.address}
                                </Typography>
                            </Box>
                        </Box>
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
                        renderMobile={false}
                        isClearable={false}
                        displayFilterTitle={false}
                        resetKey={cityId}
                        onChange={(next) => {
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
                                title: 'No slots available',
                                description:
                                    'No slots found for the selected date',
                            }}
                        />
                    </ListItem>
                )}

                {!isFetching &&
                    !isServerError &&
                    !isEmpty &&
                    groupedMovies.map(({ movie, slots }) => {
                        const {
                            id: movieId,
                            name,
                            languages,
                            duration,
                        } = movie;

                        return (
                            <ListItem
                                className={classes.listItem}
                                key={movieId}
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
                                            <AccessTime
                                                className={classes.icons}
                                            />
                                            <Typography
                                                color={palette.text.primary}
                                            >
                                                {durationFormatter(duration)}
                                            </Typography>
                                        </Box>

                                        <Typography
                                            variant="subtitle1"
                                            color={palette.secondary.main}
                                            className={classes.languages}
                                        >
                                            {languages
                                                .map(capitalizeFirstLetter)
                                                .join(', ')}
                                        </Typography>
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
                                                    to={`${slotId}`}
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
