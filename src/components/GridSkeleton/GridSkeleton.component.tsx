import { Skeleton } from '@mui/material';

import { Grid } from '@components';

import { GridSkeletonProps } from './GridSkeleton.types';

/**
 * Component that renders a grid based skeleton
 */
export const GridSkeleton = (props: GridSkeletonProps) => {
    const { items, gap, minWidth, widths, gaps, itemHeight } = props;

    return (
        <Grid gap={gap} minWidth={minWidth} widths={widths} gaps={gaps}>
            {Array.from({ length: items }).map((_, index) => (
                <Skeleton
                    key={index}
                    variant="rectangular"
                    height={itemHeight}
                    sx={{ borderRadius: 2 }}
                    animation="wave"
                />
            ))}
        </Grid>
    );
};
