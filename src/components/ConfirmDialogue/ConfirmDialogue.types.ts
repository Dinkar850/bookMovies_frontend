import { ReactNode } from 'react';

import { DialogProps } from '@mui/material';

export interface ConfirmDialogProps extends DialogProps {
    /**
     * Main dialog title
     */
    title: string;

    /**
     * Supporting text shown below the title
     */
    subtitle: string;

    /**
     * Custom dialog actions (buttons, loaders, etc.)
     */
    dialogActions?: ReactNode;
}
