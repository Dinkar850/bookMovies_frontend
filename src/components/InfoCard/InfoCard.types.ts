import { CardMediaProps, CardProps } from '@mui/material';

/**
 * Props for InfoCard component
 */
export interface InfoCardProps extends CardProps {
    /**
     * Primary title text
     */
    title?: string;

    /**
     * Secondary subtitle text
     */
    subtitle?: string;

    /**
     * Descriptive content text
     */
    description?: string;

    /**
     * List of chip labels to display
     */
    chipArray?: string[];

    /**
     * Additional class name for styling
     */
    className?: string;

    /**
     * Media configuration for the card image
     */
    cardMedia?: CardMediaProps;

    /**
     * Renders a skeleton when passed true
     */
    isLoading?: boolean;
}
