import { useState } from 'react';

import { Lock, Visibility, VisibilityOff } from '@mui/icons-material';
import { InputAdornment, TextField, TextFieldProps } from '@mui/material';

import { IconButton } from '@components';

/**
 * Wraps MUI's `TextField` for generating a custom password field with toggle visibility
 */
export const PasswordField = (props: TextFieldProps) => {
    const [showPassword, setShowPassword] = useState(false);

    return (
        <TextField
            {...props}
            type={showPassword ? 'text' : 'password'}
            slotProps={{
                input: {
                    startAdornment: (
                        <InputAdornment position="start">
                            <Lock />
                        </InputAdornment>
                    ),
                    endAdornment: (
                        <InputAdornment position="end">
                            <IconButton
                                label="Toggle password"
                                color="inherit"
                                onClick={() => setShowPassword((show) => !show)}
                                onMouseDown={(e) => e.preventDefault()}
                            >
                                {showPassword ? (
                                    <VisibilityOff />
                                ) : (
                                    <Visibility />
                                )}
                            </IconButton>
                        </InputAdornment>
                    ),
                },
            }}
        />
    );
};
