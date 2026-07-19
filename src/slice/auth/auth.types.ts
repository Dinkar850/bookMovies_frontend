/**
 * Auth slice's initial state
 */
export interface AuthState {
    /**
     * Current user's access token
     */
    accessToken: string | null;

    isAuthenticated: boolean;
}
