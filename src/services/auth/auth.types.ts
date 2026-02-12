/**
 * Successful login / signup response
 */
export interface MessageTokenResponse {
    /**
     * Access token for current user
     */
    access: string;

    /**
     * Message from the server
     */
    message: string;
}
