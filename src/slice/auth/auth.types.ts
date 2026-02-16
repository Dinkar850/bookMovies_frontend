/**
 * Auth slice's initial state
 */
export interface AuthState {
    /**
     * Current user's access token
     */
    accessToken: string | null;

    /**
     * Checks if user is authenticated
     */
    isAuthenticated: boolean;
}
