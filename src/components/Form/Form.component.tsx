import { useEffect, useId } from 'react';

import { Controller, FieldValues, useForm } from 'react-hook-form';

import {
    Box,
    Button,
    InputAdornment,
    Stack,
    TextField,
    Typography,
} from '@mui/material';

import { PasswordField } from '@components';
import { yupResolver } from '@hookform/resolvers/yup';

import { useStyles } from './Form.styles';
import { FormProps } from './Form.types';

/**
 * Form component that renders fields as provided with Yup validations
 */
export const Form = <T extends FieldValues>({
    config,
    onSubmit,
}: FormProps<T>) => {
    const { fields, defaultValues, validationSchema, submitLabel } = config;
    const id = useId();

    const methods = useForm<T>({
        defaultValues,
        resolver: yupResolver(validationSchema),
    });

    const {
        control,
        handleSubmit,
        formState: { isDirty, isSubmitting, errors },
        setError,
        reset,
        setValue,
    } = methods;

    const {
        classes,
        theme: { palette },
    } = useStyles();

    // Responsible for updating default values to update dirty state on user profile change
    useEffect(() => {
        if (!defaultValues) return;

        reset(defaultValues, {
            keepDirty: false,
            keepTouched: false,
            keepErrors: false,
        });
    }, [defaultValues]);

    return (
        <Stack
            spacing={1.5}
            component="form"
            onSubmit={(e) => {
                void handleSubmit((data) => onSubmit(data, setError))(e);
            }}
            sx={{ width: '100%' }}
        >
            <Box sx={{ height: 16, pb: 6 }}>
                {errors.root?.message && (
                    <Typography color="error" variant="caption">
                        {errors.root.message}
                    </Typography>
                )}
            </Box>

            {fields.map((field) => (
                <Controller
                    key={field.name}
                    name={field.name}
                    control={control}
                    render={({ field: rhfField, fieldState: { error } }) => {
                        if (field.type === 'file') {
                            return (
                                <Stack sx={{ mb: 2 }}>
                                    <Box component="label">
                                        <Typography
                                            lines={2}
                                            variant="caption"
                                            color={palette.text.secondary}
                                        >
                                            {field.label.toUpperCase()}
                                        </Typography>
                                    </Box>

                                    <input
                                        type="file"
                                        accept={field.accept}
                                        className={field.inputClassName}
                                        disabled={field.disabled}
                                        onChange={(e) => {
                                            const file =
                                                e.target.files &&
                                                e.target.files.length > 0
                                                    ? e.target.files[0]
                                                    : null;

                                            setValue(
                                                field.name,
                                                file as T[typeof field.name],
                                                {
                                                    shouldDirty: true,
                                                    shouldTouch: true,
                                                    shouldValidate: true,
                                                },
                                            );
                                        }}
                                    />

                                    {error && (
                                        <Typography
                                            variant="caption"
                                            color="error"
                                        >
                                            {error.message}
                                        </Typography>
                                    )}
                                </Stack>
                            );
                        }

                        const InputComponent =
                            field.type === 'password'
                                ? PasswordField
                                : TextField;

                        const { ref, ...rest } = rhfField;

                        return (
                            <Stack spacing={1}>
                                <Box
                                    component="label"
                                    htmlFor={`${id}-${field.name}`}
                                >
                                    <Typography
                                        lines={2}
                                        variant="caption"
                                        color={palette.text.secondary}
                                    >
                                        {field.label.toUpperCase()}
                                    </Typography>
                                </Box>

                                <InputComponent
                                    {...rest}
                                    id={`${id}-${field.name}`}
                                    inputRef={ref}
                                    className={classes.textField}
                                    fullWidth
                                    type={
                                        field.type !== 'password'
                                            ? field.type
                                            : undefined
                                    }
                                    error={!!error}
                                    helperText={error?.message ?? ' '}
                                    placeholder={field.placeholderText ?? ''}
                                    disabled={field.disabled ?? false}
                                    autoComplete={field.autocomplete}
                                    slotProps={{
                                        input: {
                                            startAdornment: field.startIcon && (
                                                <InputAdornment position="start">
                                                    {field.startIcon}
                                                </InputAdornment>
                                            ),
                                            endAdornment: field.endIcon && (
                                                <InputAdornment position="end">
                                                    {field.endIcon}
                                                </InputAdornment>
                                            ),
                                        },
                                    }}
                                />
                            </Stack>
                        );
                    }}
                />
            ))}

            <Button
                type="submit"
                aria-label={submitLabel}
                variant="glow"
                disabled={!isDirty || isSubmitting}
            >
                {submitLabel}
            </Button>
        </Stack>
    );
};
