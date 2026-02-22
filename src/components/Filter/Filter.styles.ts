import { makeStyles } from 'tss-react/mui';

import { alpha } from '@mui/material';

import { FilterProps } from './Filter.types';

export const useStyles = makeStyles<Pick<FilterProps, 'renderCloseIcon'>>()(
    (
        {
            spacing,
            palette,
            typography: { pxToRem },
            mixins: { flexContainer },
        },
        { renderCloseIcon },
    ) => ({
        mainContainer: {
            padding: spacing(4),
            position: 'relative',
        },

        closeIcon: {
            position: 'absolute',
            top: pxToRem(6),
            left: pxToRem(6),
        },

        header: {
            ...flexContainer(undefined, 'center', 'space-between'),
            padding: spacing(renderCloseIcon ? 8 : 4, 4),
        },

        collapseButton: {
            justifyContent: 'space-between',
            boxShadow: `0 ${pxToRem(4)} ${pxToRem(12)} ${alpha(palette.primary.light, 0.2)}`,
            border: `${pxToRem(1)} solid ${alpha(palette.primary.light, 0.3)}`,
        },

        chipsContainer: {
            ...flexContainer(spacing(2)),
            flexWrap: 'wrap',
            marginTop: spacing(2),
        },

        chip: {
            border: `${pxToRem(1)} solid ${alpha(palette.primary.light, 0.3)}`,
        },

        chipSelected: {
            background: `linear-gradient(
                        135deg,
                        ${palette.primary.light} 0%,
                        ${alpha(palette.primary.light, 0.35)} 30%,
                        ${alpha(palette.background.paper, 0.15)} 100%
            )`,

            borderColor: palette.primary.main,
        },
    }),
);
