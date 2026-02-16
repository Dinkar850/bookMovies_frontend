import React from 'react';

import { LinkProps } from 'react-router-dom';

import { IconButtonProps as MuiIconButtonProps } from '@mui/material';

/**
 * Base IconButton prop types
 */
interface IconButtonBaseProps extends Omit<MuiIconButtonProps, 'onClick'> {
    /**
     * Label or use case of icon button
     */
    label: string;

    /**
     * Color of the icon
     */
    iconColor?: string;
}

interface IconButtonLinkProps extends IconButtonBaseProps {
    /**
     * Acts as a link
     */
    asLink: true;

    /**
     * Link URL only required if `asLink` is true
     */
    to: LinkProps['to'];

    /**
     * Action to be performed when clicked, never required if `asLink` is false
     */
    onClick?: never;
}

interface IconButtonActionProps extends IconButtonBaseProps {
    /**
     * Acts as a button with asLink false
     */
    asLink?: false;

    /**
     * Link URL is never required
     */
    to?: never;

    /**
     * Action to be performed when clicked
     */
    onClick: React.MouseEventHandler<HTMLButtonElement>;
}

export type IconButtonProps = IconButtonLinkProps | IconButtonActionProps;
