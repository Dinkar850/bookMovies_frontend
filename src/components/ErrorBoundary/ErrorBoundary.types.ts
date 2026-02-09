/**
 * Props for the ErrorBoundary component
 */
export interface ErrorBoundaryProps {
    /**
     * Content wrapped by ErrorBoundary
     */
    children: React.ReactNode;

    /**
     * Fallback component rendered under ErrorBoundary
     */
    fallback: React.ReactNode;
}
