import { useState } from 'react';

import { Search } from '@mui/icons-material';
import {
    Autocomplete as MuiAutocomplete,
    InputAdornment,
    TextField,
} from '@mui/material';

import { useDebounce } from '@hooks';

import { useStyles } from './Autocomplete.styles';
import type { AutocompleteProps } from './Autocomplete.types';

/**
 * Autocomplete component that wraps up the MUI Autocomplete with key as main text and value as label.
 */
export const Autocomplete = ({
    options,
    optionsPerList,
    InputStartIcon,
    InputEndIcon,
    loadingText = 'Loading',
    noOptionsText = 'No results found',
    debounceTime = 0,
    offset,
    popperClassName,
    inputPlaceholderText = 'Search',
    ...props
}: AutocompleteProps) => {
    const [inputValue, setInputValue] = useState<string>('');
    const debouncedInputValue = useDebounce(inputValue, debounceTime);
    const { classes } = useStyles();
    const totalOptions = options.length;

    // const filteredOptions = debouncedInputValue
    //     ? options.filter((option) =>
    //           option.value
    //               .toLowerCase()
    //               .includes(debouncedInputValue.toLowerCase()),
    //       )
    //     : options;

    const filteredOptions = debouncedInputValue
        ? options
              .filter((option) =>
                  option.value
                      .toLowerCase()
                      .includes(debouncedInputValue.toLowerCase()),
              )
              .slice(0, optionsPerList ?? totalOptions)
        : options.slice(0, optionsPerList ?? totalOptions);

    // const [searchData, setSearchData] = useState<AutocompleteOption[] | []>([]);
    // const [open, setOpen] = useState(false);

    /**
     * Handles action when input string is changed, this is the default behaviour of overall autocomplete component.
     *
     * @param value Input string in the input field
     */
    const handleInputChange = (_: React.SyntheticEvent, value: string) => {
        setInputValue(value);
    };

    return (
        <MuiAutocomplete
            open={true}
            options={filteredOptions}
            popupIcon={false} //no dropdown icon permanently
            inputValue={inputValue}
            className={classes.autocomplete}
            onInputChange={handleInputChange}
            filterOptions={(x) => x}
            disableClearable={false}
            getOptionLabel={(option) => option.value}
            loadingText={loadingText}
            noOptionsText={noOptionsText}
            classes={{
                popper: popperClassName,
            }}
            isOptionEqualToValue={(option, value) =>
                option.key === value.key && option.value === value.value
            }
            renderInput={(params) => (
                <TextField
                    {...params}
                    className={classes.autocompleteTextfield}
                    variant="outlined"
                    placeholder={inputPlaceholderText}
                    slotProps={{
                        input: {
                            ...params?.InputProps,
                            startAdornment: (
                                <InputAdornment position="start">
                                    {InputStartIcon ? (
                                        <InputStartIcon />
                                    ) : (
                                        <Search />
                                    )}
                                </InputAdornment>
                            ),
                            endAdornment: (
                                <InputAdornment position="end">
                                    {InputEndIcon && <InputEndIcon />}
                                </InputAdornment>
                            ),
                        },
                    }}
                />
            )}
            slotProps={{
                popper: {
                    modifiers: [
                        {
                            name: 'offset',
                            options: {
                                offset: [0, offset],
                            },
                        },
                    ],
                },
            }}
            {...props}
        />
    );
};
