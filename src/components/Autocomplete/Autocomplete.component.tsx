import { Search } from '@mui/icons-material';
import {
    Autocomplete as MuiAutocomplete,
    InputAdornment,
    TextField,
} from '@mui/material';

import { useStyles } from './Autocomplete.styles';
import type { AutocompleteProps } from './Autocomplete.types';

/**
 * Autocomplete component that wraps up the MUI Autocomplete with key as main text and value as label.
 */
export const Autocomplete = <Freesolo extends boolean = false>(
    props: AutocompleteProps<Freesolo>,
) => {
    const {
        options,
        inputStartElement,
        inputEndElement,
        loadingText = 'Loading',
        noOptionsText = 'No results found',
        offset,
        className,
        popperClassName,
        inputPlaceholderText = 'Search',
        ...rest
    } = props;

    const { classes, cx } = useStyles();

    return (
        <MuiAutocomplete
            options={options}
            popupIcon={false}
            className={cx(classes.autocompleteRoot, className)}
            disableClearable={false}
            getOptionLabel={(option) =>
                typeof option === 'string' ? option : option.value
            }
            loadingText={loadingText}
            noOptionsText={noOptionsText}
            classes={{
                popper: cx(classes.autocompletePopper, popperClassName),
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
                                    {inputStartElement ?? <Search />}
                                </InputAdornment>
                            ),
                            endAdornment: (
                                <>
                                    {params.InputProps.endAdornment}
                                    {inputEndElement && (
                                        <InputAdornment position="end">
                                            {inputEndElement}
                                        </InputAdornment>
                                    )}
                                </>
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
            {...rest}
        />
    );
};
