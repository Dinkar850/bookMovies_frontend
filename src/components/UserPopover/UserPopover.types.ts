import { PopoverProps } from '@mui/material';

import { User } from '@types';

export interface UserPopoverProps extends PopoverProps {
    user: User;
    onLogout: () => void;
    onProfileClick: () => void;
}
