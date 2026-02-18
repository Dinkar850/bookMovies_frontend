import { FieldValues, Path, UseFormSetError } from 'react-hook-form';

import { SERVER_ERROR_MESSAGES } from '@constants';
import { FetchBaseQueryError } from '@reduxjs/toolkit/query';

/**
 * Checks if error is of type `FetchBaseQueryError`
 *
 * @param error Error sent by RTK api response
 * @returns A boolean value that checks error is of type `FetchBaseQueryError`
 */
export const isFetchBaseQueryError = (
    error: unknown,
): error is FetchBaseQueryError =>
    typeof error === 'object' && error !== null && 'status' in error;

export const serverErrorHandler = <T extends FieldValues>(
    err: unknown,
    setError: UseFormSetError<T>,
    keyMap?: Record<string, Path<T>>,
): void => {
    // If error is of type other than `FetchBaseQueryError`
    if (!isFetchBaseQueryError(err)) {
        setError('root', {
            type: 'server',
            message: SERVER_ERROR_MESSAGES.SOMETHING_WENT_WRONG,
        });

        return;
    }

    const response = err.data;

    // Not an object or null response
    if (typeof response !== 'object' || response === null) {
        setError('root', {
            type: 'server',
            message: SERVER_ERROR_MESSAGES.SOMETHING_WENT_WRONG,
        });

        return;
    }

    // Field errors mapped to corresponding fields of the form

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

    // Fallback
    setError('root', {
        type: 'server',
        message: SERVER_ERROR_MESSAGES.SOMETHING_WENT_WRONG,
    });

    return;
};
