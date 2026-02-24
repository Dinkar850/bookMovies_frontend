import { CSSObject } from 'tss-react';
import { makeStyles } from 'tss-react/mui';

import { BREAKPOINTS } from '@constants';
import { Breakpoints } from '@types';

import { GridProps } from './Grid.types';

export const useStyles = makeStyles<GridProps>()((
    { spacing, breakpoints, typography: { pxToRem } },
    props,
) => {
    const { minWidth, gap = 4, widths = {}, gaps = {} } = props;

    // Sets minWidth and gap for a width without any breakpoint
    const grid: CSSObject = {
        display: 'grid',
        gridTemplateColumns: `repeat(auto-fill, minmax(${pxToRem(
            minWidth,
        )}, 1fr))`,
        gap: spacing(gap),
    };

    // Maps each width and gap for each breakpoint
    (Object.keys(BREAKPOINTS) as Breakpoints[]).forEach((key) => {
        const width = widths[key];
        const gridGap = gaps[key];

        if (!width && !gridGap) return;

        grid[breakpoints.up(key)] = {
            ...(width && {
                gridTemplateColumns: `repeat(auto-fill, minmax(${pxToRem(
                    width,
                )}, 1fr))`,
            }),
            ...(gridGap && {
                gap: spacing(gridGap),
            }),
        };
    });

    return { grid };
});
