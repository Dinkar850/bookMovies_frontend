import { Dispatch, ReactNode, SetStateAction } from 'react';

/**
 * Types for prop for ContentLayout
 */
export interface ContentLayoutProps {
    /**
     * Header content above toolbar
     */
    header?: ReactNode;

    /**
     * Content inside toolbar
     */
    toolbar?: ReactNode;

    /**
     * Custom classes for toolbar
     */
    toolbarClassName?: string;

    /**
     * Content inside drawer
     */
    drawer?: ReactNode;

    /**
     * Content rendered in children
     */
    children?: ReactNode;

    /**
     * Controls drawer opening and closing if drawer is passed
     */
    mobileOpen?: boolean;

    /**
     * Setter for controlling drawer
     */
    setMobileOpen?: Dispatch<SetStateAction<boolean>>;
}
