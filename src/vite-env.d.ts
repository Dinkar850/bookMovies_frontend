/// <reference types="vite/client" />

/**
 * Extend custom vite meta variable types here
 */
interface ImportMetaEnv {
    /**
     * Defines the base url for API fetching
     */
    readonly VITE_API_BASE_URL: string;
}

interface ImportMeta {
    readonly env: ImportMetaEnv;
}
