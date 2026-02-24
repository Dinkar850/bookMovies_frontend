import { Box, Stack, Typography } from '@mui/material';

import { capitalizeFirstLetter, numberFormatter, timeFormatter } from '@utils';

import { useStyles } from './SlotItem.styles';
import { SlotItemProps } from './SlotItem.types';

export const SlotItem = (props: SlotItemProps) => {
    const { time, language, price } = props;
    const {
        classes,
        theme: { palette },
    } = useStyles();

    return (
        <Stack spacing={3} className={classes.slotContainer}>
            <Typography
                variant="h5"
                color={palette.secondary.main}
                sx={{
                    textTransform: 'uppercase',
                }}
            >
                {timeFormatter(time)}
            </Typography>

            <Box className={classes.detailsContainer}>
                <Typography
                    variant="caption"
                    lines={1}
                    className={classes.language}
                >
                    {capitalizeFirstLetter(language)}
                </Typography>

                <Typography variant="caption">
                    {numberFormatter(price, true)}
                </Typography>
            </Box>
        </Stack>
    );
};
