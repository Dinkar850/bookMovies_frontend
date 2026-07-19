/**
 * Generic shape for core API objects that carry only an id and display name
 */
export interface NamedEntity {
    /**
     * Id of object
     */
    id: number;

    /**
     * Name of object
     */
    name: string;
}

/**
 * Type for auth location state
 */
export type AuthLocationState = { from?: string };
