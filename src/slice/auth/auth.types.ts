/**
 * Auth slice's initial state
 */
export interface AuthState {
    /**
     * Current user's access token
     */
    accessToken: string | null;

    /**
     * Checks if used is authenticated
     */
    isAuthenticated: boolean;
}
