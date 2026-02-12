/**
 * Types for all fields in the Login form
 */
export interface LoginForm {
    /**
     * User's email address
     */
    email: string;

    /**
     * User's password
     */
    password: string;
}

/**
 * Successful login response
 */
export interface LoginResponse {
    /**
     * Access token for current user
     */
    access: string;

    /**
     * Message from the server
     */
    message: string;
}
