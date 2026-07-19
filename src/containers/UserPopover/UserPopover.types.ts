import { PopoverProps } from '@mui/material';

import { User } from '@types';

/**
 * Types of props for UserPopover component
 */
export interface UserPopoverProps extends PopoverProps {
    /**
     * Handles closing of user popovwe
     */
    onCloseUserPopover: () => void;

    /**
     * User data to be displayed in the popover
     */
    user: User;
}
