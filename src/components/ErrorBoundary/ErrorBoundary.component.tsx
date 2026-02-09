import React, { ErrorInfo } from 'react';

import { ErrorBoundaryProps } from './ErrorBoundary.types';

/**
 * Custom logger for error logging, service can be changed as required
 * @param error Error that occurred
 * @param componentStack Captures which component contained the exception, and its ancestors.
 */
const logErrorToMyService = (error: Error, componentStack?: string | null) => {
    console.error('Error logged to service:', {
        error,
        componentStack,
    });
};

/**
 * Renders fallback component in place of wrapped JSX in case of an error
 */
export class ErrorBoundary extends React.Component<
    ErrorBoundaryProps,
    { hasError: boolean }
> {
    constructor(props: ErrorBoundaryProps) {
        super(props);
        this.state = { hasError: false };
    }

    static getDerivedStateFromError() {
        // Update state so the next render will show the fallback UI.
        return { hasError: true };
    }

    componentDidCatch(error: Error, info: ErrorInfo) {
        logErrorToMyService(error, info.componentStack);
    }

    render() {
        if (this.state.hasError) {
            return this.props.fallback;
        }

        return this.props.children;
    }
}
