import { useState } from 'react';

import dayjs, { Dayjs } from 'dayjs';

import {
    CloseOutlined,
    KeyboardArrowDown,
    KeyboardArrowUp,
} from '@mui/icons-material';
import { Box, Button, Chip, Collapse, Stack, Typography } from '@mui/material';

import { DatePicker, IconButton } from '@components';
import { capitalizeFirstLetter } from '@utils';

import { useStyles } from './Filter.styles';
import { FilterProps } from './Filter.types';

/**
 * Custom filter component that renders date and chip filters as provided in ui with heading, clearable icon in mobile and tab views
 */
export const Filter = (props: FilterProps) => {
    const {
        sections,
        selected,
        onChange,
        displayFilterTitle,
        renderCloseIcon,
        onClose,
    } = props;

    const {
        classes,
        cx,
        theme: { palette },
    } = useStyles({ renderCloseIcon });

    const [openSections, setOpenSections] = useState<Record<string, boolean>>(
        {},
    );

    /**
     * Handles and manages state of collapse for each filter section
     *
     * @param queryParam Unique query param name associated with each section
     */
    const toggleSection = (queryParam: string) => {
        setOpenSections((prev) => ({
            ...prev,
            [queryParam]: !prev[queryParam],
        }));
    };

    /**
     * Clears all filters by calling onChange with an empty object
     */
    const clearAll = () => {
        onChange?.({});
    };

    return (
        <Stack spacing={6} sx={{ p: 4 }}>
            {renderCloseIcon && onClose && (
                <IconButton
                    onClick={onClose}
                    label="Close Filter"
                    className={classes.closeIcon}
                    iconColor={palette.secondary.main}
                >
                    <CloseOutlined />
                </IconButton>
            )}

            <Box className={classes.header}>
                <Typography variant="h2">
                    {displayFilterTitle ? 'Filters' : ' '}
                </Typography>

                <Button onClick={clearAll} sx={{ p: 0 }}>
                    <Typography color={palette.secondary.main}>
                        Clear all
                    </Typography>
                </Button>
            </Box>

            <Stack spacing={8}>
                {sections.map((section, index) => {
                    const isOpen =
                        openSections[section.queryParamName] ?? index === 0;

                    const selectedValues =
                        selected[section.queryParamName] ?? [];

                    return (
                        <Stack spacing={6} key={section.queryParamName}>
                            <Button
                                className={classes.collapseButton}
                                onClick={() =>
                                    toggleSection(section.queryParamName)
                                }
                                sx={{ px: 4, py: 3 }}
                            >
                                <Typography lines={1} variant="subtitle1">
                                    {section.title}
                                </Typography>
                                {isOpen ? (
                                    <KeyboardArrowUp color="secondary" />
                                ) : (
                                    <KeyboardArrowDown color="secondary" />
                                )}
                            </Button>

                            <Collapse in={isOpen}>
                                {/* Date Filter */}
                                {section.uiType === 'date' && (
                                    <DatePicker
                                        format="YYYY-MM-DD"
                                        value={
                                            selectedValues[0]
                                                ? dayjs(
                                                      String(selectedValues[0]),
                                                      'YYYY-MM-DD',
                                                  )
                                                : null
                                        }
                                        onChange={(value: Dayjs | null) => {
                                            if (!value || !value.isValid()) {
                                                onChange?.({
                                                    ...selected,
                                                    [section.queryParamName]:
                                                        [],
                                                });

                                                return;
                                            }

                                            onChange?.({
                                                ...selected,
                                                [section.queryParamName]: [
                                                    value.format('YYYY-MM-DD'),
                                                ],
                                            });
                                        }}
                                    />
                                )}

                                {/* Chip Filter */}
                                {section.uiType === 'chips' && (
                                    <Box className={classes.chipsContainer}>
                                        {section.items
                                            ?.sort((a, b) =>
                                                a.value.localeCompare(b.value),
                                            )
                                            .map((item) => {
                                                const isSelected =
                                                    selectedValues.includes(
                                                        item.key,
                                                    );

                                                return (
                                                    <Chip
                                                        key={item.key}
                                                        label={capitalizeFirstLetter(
                                                            item.value,
                                                        )}
                                                        clickable
                                                        onClick={() => {
                                                            const nextValues =
                                                                isSelected
                                                                    ? selectedValues.filter(
                                                                          (v) =>
                                                                              v !==
                                                                              item.key,
                                                                      )
                                                                    : [
                                                                          ...selectedValues,
                                                                          item.key,
                                                                      ];

                                                            onChange?.({
                                                                ...selected,
                                                                [section.queryParamName]:
                                                                    nextValues,
                                                            });
                                                        }}
                                                        className={cx(
                                                            classes.chip,
                                                            isSelected &&
                                                                classes.chipSelected,
                                                        )}
                                                    />
                                                );
                                            })}
                                    </Box>
                                )}
                            </Collapse>
                        </Stack>
                    );
                })}
            </Stack>
        </Stack>
    );
};
