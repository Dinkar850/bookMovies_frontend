import {
    Dialog,
    DialogActions,
    DialogContent,
    DialogContentText,
    DialogTitle,
} from '@mui/material';

import { ConfirmDialogProps } from './ConfirmDialogue.types';

export const ConfirmDialog = (props: ConfirmDialogProps) => {
    const { title, subtitle, dialogActions, ...dialogProps } = props;

    return (
        <Dialog {...dialogProps}>
            <DialogTitle id="confirm-dialog-title">{title}</DialogTitle>

            <DialogContent>
                <DialogContentText id="confirm-dialog-subtitle">
                    {subtitle}
                </DialogContentText>
            </DialogContent>

            {dialogActions && <DialogActions>{dialogActions}</DialogActions>}
        </Dialog>
    );
};
