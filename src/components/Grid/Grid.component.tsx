import { Box } from '@mui/material';

import { useStyles } from './Grid.styles';
import { GridProps } from './Grid.types';

/**
 * Custom grid component for rendering grid based parent elements
 */
export const Grid = (props: GridProps) => {
    const { children, className } = props;
    const { classes, cx } = useStyles(props);

    return <Box className={cx(classes.grid, className)}>{children}</Box>;
};
