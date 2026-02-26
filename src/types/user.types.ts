/**
 * Types for user after being transformed as per required fields and their representations
 */
export interface User {
    /**
     * Id of user object
     */
    id: number;

    /**
     * First name of user
     */
    firstName: string;

    /**
     * Last name of user
     */
    lastName: string;

    /**
     * Email of user
     */
    email: string;

    /**
     * Phone number of user
     */
    phoneNumber: string;

    /**
     * Profile image of user
     */
    profileImage?: string;
}
