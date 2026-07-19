import { HTMLAttributes, useState } from 'react';

import { useDispatch } from 'react-redux';

import { LocationOnOutlined } from '@mui/icons-material';
import { Box, Modal, Typography } from '@mui/material';

import {
    Autocomplete,
    AutocompleteOption,
    autocompleteOptionMapper,
    GlassCard,
} from '@components';
import { useGetCitiesQuery } from '@services';
import { setCity } from '@slice';

import { OPTIONS_LIST_OFFSET } from './CitySelector.constants';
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

    const [inputValue, setInputValue] = useState('');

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
     * Custom renderer for autocomplete option items
     * Adds icon and applies custom styling
     *
     * @param liProps
     * HTML attributes passed by MUI for the list item
     * Includes event handlers refs and key
     *
     * @param option
     * Autocomplete option containing key and display value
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
                <Box className={classes.optionContent}>
                    <LocationOnOutlined />
                    <Typography variant="body1" lines={1}>
                        {option.value}
                    </Typography>
                </Box>
            </Box>
        );
    };

    /**
     * Handles city selection from autocomplete
     * Updates global city state and closes modal
     *
     * @param _
     * React synthetic event emitted by autocomplete
     * Not used in implementation
     *
     * @param value
     * Selected autocomplete option or null when cleared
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
                    open
                    options={citiesData}
                    inputValue={inputValue}
                    onInputChange={(_, value) => setInputValue(value)}
                    value={selectedOption}
                    onChange={handleChange}
                    loading={isLoading}
                    loadingText="Loading cities..."
                    renderOption={handleRenderOption}
                    inputPlaceholderText="Search City"
                    popperClassName={classes.autocompletePopper}
                    offset={OPTIONS_LIST_OFFSET}
                    onClose={(_, reason) => {
                        if (reason === 'selectOption') {
                            setOpenCityModal(false);
                        }
                    }}
                    filterOptions={(options, state) => {
                        const normalized = state.inputValue
                            .trim()
                            .toLowerCase();

                        if (!normalized) return options;

                        return options.filter((city) =>
                            city.value.toLowerCase().includes(normalized),
                        );
                    }}
                />
            </GlassCard>
        </Modal>
    );
};
