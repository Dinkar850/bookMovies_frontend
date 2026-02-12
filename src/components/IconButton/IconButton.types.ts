import React from 'react';

import { LinkProps } from 'react-router-dom';

import { IconButtonProps as MuiIconButtonProps } from '@mui/material';

/**
 * Props for `IconButton` component
 */
export interface IconButtonProps extends Omit<MuiIconButtonProps, 'onClick'> {
    /**
     * Label or use case of icon button
     */
    label: string;

    /**
     * Color of the icon
     */
    iconColor?: string;

    /**
     * Acts as a link if true
     */
    asLink?: boolean;

    /**
     * Link URL only required if `asLink` is true
     */
    to?: LinkProps['to'];

    /**
     * Action to be performed when clicked, only optionally required if `asLink` is false
     */
    onClick?: React.MouseEventHandler<HTMLButtonElement>;
}
