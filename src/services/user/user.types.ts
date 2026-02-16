/**
 * Defines types for user response from backend
 */
export interface BackendUser {
    id: number;
    first_name: string;
    last_name: string;
    email: string;
    phone_number: string;
    profile_image: string;
}

/**
 * Types for user after being transformed as per required fields and their representations
 */
export interface User {
    id: number;
    firstName: string;
    lastName: string;
    email: string;
    phoneNumber: string;
    profileImage: string;
}
