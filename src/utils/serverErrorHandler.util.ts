import { FieldValues, Path, UseFormSetError } from 'react-hook-form';

import { FetchBaseQueryError } from '@reduxjs/toolkit/query';

export const serverErrorHandler = <T extends FieldValues>(
    err: unknown,
    setError: UseFormSetError<T>,
    keyMap?: Record<string, Path<T>>,
): void => {
    const server = err as FetchBaseQueryError;

    const response = server.data;

    // Not an object or null response

    if (typeof response !== 'object' || response === null) {
        setError('root', {
            type: 'server',
            message: 'Something went wrong. Please try again.',
        });

        return;
    }

    // Field errors

    const errors = response as Record<string, unknown>;

    let hasFieldError = false;

    for (const key in errors) {
        const value = errors[key];

        if (!Array.isArray(value) || value.length === 0) continue;

        const mappedKey = keyMap?.[key] ?? (key as Path<T>);

        hasFieldError = true;
        const message = String(value[0]);

        setError(mappedKey, {
            type: 'server',
            message: message[0].toUpperCase() + message.slice(1),
        });
    }

    if (hasFieldError) return;

    // Root errors

    if ('detail' in response && typeof response.detail === 'string') {
        setError('root', {
            type: 'server',
            message: response.detail,
        });

        return;
    }

    if ('message' in response && typeof response.message === 'string') {
        setError('root', {
            type: 'server',
            message: response.message,
        });

        return;
    }

    // Fallback

    setError('root', {
        type: 'server',
        message: 'Something went wrong. Please try again.',
    });

    return;
};
