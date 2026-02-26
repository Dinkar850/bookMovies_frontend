import { useEffect, useState } from 'react';

import dayjs, { Dayjs } from 'dayjs';

import { KeyboardArrowDown, KeyboardArrowUp } from '@mui/icons-material';
import { Box, Button, Chip, Collapse, Stack, Typography } from '@mui/material';

import { DatePicker } from '@components';
import { DATE_FORMATS } from '@constants';
import { capitalizeFirstLetter } from '@utils';

import { useStyles } from './Filter.styles';
import { FilterProps } from './Filter.types';

export const Filter = (props: FilterProps) => {
    const {
        sections,
        selected,
        onFilterChange,
        isClearable,
        title,
        ...stackProps
    } = props;

    const {
        classes,
        cx,
        theme: { palette },
    } = useStyles();

    const [openSections, setOpenSections] = useState<Record<string, boolean>>(
        {},
    );

    useEffect(() => {
        const nextOpen: Record<string, boolean> = {};

        sections.forEach((section) => {
            const values = selected[section.queryParamName];
            if (Array.isArray(values) && values.length > 0) {
                nextOpen[section.queryParamName] = true;
            }
        });

        setOpenSections((prev) => ({ ...prev, ...nextOpen }));
    }, [selected, sections]);

    const toggleSection = (queryParam: string) => {
        setOpenSections((prev) => ({
            ...prev,
            [queryParam]: !prev[queryParam],
        }));
    };

    const clearAll = () => {
        onFilterChange?.({});
    };

    return (
        <Stack spacing={6} {...stackProps}>
            {(title || isClearable) && (
                <Box className={classes.header}>
                    {title && <Typography variant="h2">{title}</Typography>}

                    {isClearable && (
                        <Button onClick={clearAll} sx={{ p: 0 }}>
                            <Typography color={palette.secondary.main}>
                                Clear all
                            </Typography>
                        </Button>
                    )}
                </Box>
            )}

            <Stack spacing={8}>
                {sections.map((section, index) => {
                    const isCollapsable = section.showCollapsable !== false;

                    const isOpen =
                        openSections[section.queryParamName] ?? index === 0;

                    const selectedValues =
                        selected[section.queryParamName] ?? [];

                    const content = (
                        <>
                            {section.uiType === 'date' && (
                                <DatePicker
                                    format={DATE_FORMATS.YYYY_MM_DD}
                                    disablePast={section.disablePastDates}
                                    value={
                                        selectedValues[0]
                                            ? dayjs(
                                                  String(selectedValues[0]),
                                                  DATE_FORMATS.YYYY_MM_DD,
                                              )
                                            : null
                                    }
                                    onChange={(value: Dayjs | null) => {
                                        if (!value || !value.isValid()) {
                                            onFilterChange?.({
                                                ...selected,
                                                [section.queryParamName]: [],
                                            });

                                            return;
                                        }

                                        onFilterChange?.({
                                            ...selected,
                                            [section.queryParamName]: [
                                                value.format(
                                                    DATE_FORMATS.YYYY_MM_DD,
                                                ),
                                            ],
                                        });
                                    }}
                                />
                            )}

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

                                                        onFilterChange?.({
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
                        </>
                    );

                    return (
                        <Stack spacing={6} key={section.queryParamName}>
                            {isCollapsable ? (
                                <>
                                    <Button
                                        className={classes.collapseButton}
                                        onClick={() =>
                                            toggleSection(
                                                section.queryParamName,
                                            )
                                        }
                                        sx={{ px: 4, py: 3 }}
                                    >
                                        <Typography
                                            lines={1}
                                            variant="subtitle1"
                                        >
                                            {section.title}
                                        </Typography>
                                        {isOpen ? (
                                            <KeyboardArrowUp color="secondary" />
                                        ) : (
                                            <KeyboardArrowDown color="secondary" />
                                        )}
                                    </Button>

                                    <Collapse in={isOpen}>{content}</Collapse>
                                </>
                            ) : (
                                content
                            )}
                        </Stack>
                    );
                })}
            </Stack>
        </Stack>
    );
};
