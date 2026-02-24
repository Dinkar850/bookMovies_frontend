import { Box, Skeleton, Stack, Typography, useTheme } from '@mui/material';

import { Card, Chip } from '@components';
import { capitalizeFirstLetter } from '@utils';

import { useStyles } from './InfoCard.styles';
import { InfoCardProps } from './InfoCard.types';

/**
 * Component that renders a card with custom provided information, a chip array and a card media
 * Renders a skeleton when `isLoading` is true
 */
export const InfoCard = (props: InfoCardProps) => {
    const {
        className,
        title,
        subtitle,
        description,
        chipArray,
        cardMedia,
        isLoading,
    } = props;
    const { palette } = useTheme();
    const { classes, cx } = useStyles();

    return isLoading ? (
        <Skeleton
            variant="rectangular"
            sx={{ borderRadius: 2 }}
            animation="wave"
            className={className}
        />
    ) : (
        <Card
            className={cx(classes.card, className)}
            applyShadow
            borderRadius={12}
            cardMedia={
                cardMedia && {
                    className: cx(cardMedia?.className, classes.cardMedia),
                    ...cardMedia,
                }
            }
            cardContent={
                (title || description || chipArray || subtitle) && (
                    <>
                        <Stack
                            sx={{ minWidth: 0, height: '100%' }}
                            justifyContent="space-between"
                            spacing={2}
                        >
                            {(title || subtitle || description) && (
                                <Stack
                                    spacing={2}
                                    alignItems="flex-start"
                                    sx={{ minWidth: 0, width: '100%' }}
                                >
                                    {title && (
                                        <Typography
                                            variant="h3"
                                            lines={2}
                                            sx={{ width: '100%' }}
                                        >
                                            {title}
                                        </Typography>
                                    )}
                                    {(subtitle || description) && (
                                        <Stack
                                            spacing={4}
                                            sx={{ minWidth: 0, width: '100%' }}
                                        >
                                            {subtitle && (
                                                <Typography
                                                    lines={2}
                                                    id="subtitle"
                                                >
                                                    {subtitle}
                                                </Typography>
                                            )}
                                            {description && (
                                                <Typography
                                                    variant="body2"
                                                    id="description"
                                                    lines={3}
                                                    color={
                                                        palette.text.secondary
                                                    }
                                                >
                                                    {description}
                                                </Typography>
                                            )}
                                        </Stack>
                                    )}
                                </Stack>
                            )}
                            {chipArray && (
                                <Box className={classes.chipsContainer}>
                                    {(chipArray ?? [])
                                        .slice()
                                        .sort((a, b) => a.localeCompare(b))
                                        .map((entity) => (
                                            <Chip
                                                key={entity}
                                                backgroundColor={
                                                    palette.secondary.dark
                                                }
                                                textColor={
                                                    palette.secondary.main
                                                }
                                                height={20}
                                                applyBorder
                                                paddingHorizontal={5}
                                                fontSize={12}
                                                label={capitalizeFirstLetter(
                                                    entity,
                                                )}
                                            />
                                        ))}
                                </Box>
                            )}
                        </Stack>
                    </>
                )
            }
        />
    );
};
