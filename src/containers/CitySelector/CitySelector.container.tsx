import { HTMLAttributes } from 'react';

import { useDispatch } from 'react-redux';

import { LocationOnOutlined } from '@mui/icons-material';
import { Box, Modal, Stack, Typography } from '@mui/material';

import {
    Autocomplete,
    AutocompleteOption,
    autocompleteOptionMapper,
    GlassCard,
} from '@components';
import { useGetCitiesQuery } from '@services';
import { setCity } from '@slice';

import {
    OPTIONS_LIST_OFFSET,
    OPTIONS_PER_LIST,
} from './CitySelector.constants';
import { useStyles } from './CitySelector.styles';
import { CitySelectorProps } from './CitySelector.types';

export const CitySelector = ({
    openCityModal,
    setOpenCityModal,
    selectedCityId,
}: CitySelectorProps) => {
    const { data: cities, isLoading } = useGetCitiesQuery();
    const { classes } = useStyles();
    const dispatch = useDispatch();

    const citiesData: AutocompleteOption[] = cities
        ? autocompleteOptionMapper(
              cities,
              (city) => city.id,
              (city) => city.name,
          )
        : [];

    const selectedOption =
        citiesData.find((option) => option.key === selectedCityId) ?? null;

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
                <Stack
                    flexDirection="row"
                    alignItems="center"
                    spacing={3}
                    className={classes.optionContent}
                >
                    <LocationOnOutlined />
                    <Typography variant="body1" lines={1}>
                        {option.value}
                    </Typography>
                </Stack>
            </Box>
        );
    };

    /**
     * Responds to option selection in autocomplete list
     *
     * @param _ Event triggering autocomplete option selection
     * @param value Value in each autocomplete option
     * @returns Void if value is null or undefined
     */
    const handleChange = (
        _: React.SyntheticEvent,
        value: AutocompleteOption | null,
    ) => {
        if (!value) return;
        dispatch(setCity(value.key));
        setOpenCityModal(false);
    };

    return (
        <Modal open={openCityModal} className={classes.modal}>
            <GlassCard applyBorder applyShadow>
                <Autocomplete
                    options={citiesData}
                    onChange={handleChange}
                    value={selectedOption}
                    loading={isLoading}
                    debounceTime={300}
                    loadingText="Loading cities..."
                    renderOption={handleRenderOption}
                    inputPlaceholderText="Search City"
                    className={classes.autocompleteRoot}
                    popperClassName={classes.autocompletePopper}
                    offset={OPTIONS_LIST_OFFSET}
                    optionsPerList={OPTIONS_PER_LIST}
                    onClose={(_, reason) => {
                        if (reason === 'selectOption') {
                            setOpenCityModal(false);
                        }
                    }}
                />
            </GlassCard>
        </Modal>
    );
};
