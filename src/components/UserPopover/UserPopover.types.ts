import { PopoverProps } from '@mui/material';

import { User } from '@types';

/**
 * Types of props for UserPopover component
 */
export interface UserPopoverProps extends PopoverProps {
    /**
     * User details
     */
    user: User;

    /**
     * Handles logout functionality
     */
    onLogout: () => void;

    /**
     * Handles profile click functionality
     */
    onProfileClick: () => void;
}
