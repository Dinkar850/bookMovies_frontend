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
    toolbarClasses?: string;

    /**
     * Content inside drawer
     */
    drawer?: ReactNode;

    /**
     * Custom classes for toolbar
     */
    drawerClasses?: string;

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
