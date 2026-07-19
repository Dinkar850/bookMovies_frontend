import { PopoverProps } from '@mui/material';

/**
 * Types of props for UserPopover component
 */
export interface UserPopoverProps extends PopoverProps {
    /**
     * Handles closing of user popovwe
     */
    onCloseUserPopover: () => void;
}
