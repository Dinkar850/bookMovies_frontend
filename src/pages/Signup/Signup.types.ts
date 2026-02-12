/**
 * Types for all fields in the SignUp form
 */
export interface SignupForm {
    /**
     * First name of the user
     */
    firstName: string;

    /**
     * Last name of the user
     */
    lastName: string;

    /**
     * User's email address
     */
    email: string;

    /**
     * User's phone number
     */
    phoneNumber: string;

    /**
     * User's password
     */
    password: string;

    /**
     * Re-typing password for confirmation that it matched
     */
    confirmPassword: string;
}

/**
 * Successful signup response
 */
export interface SignupResponse {
    /**
     * Access token for current user
     */
    access: string;

    /**
     * Message from the server
     */
    message: string;
}
