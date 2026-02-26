/**
 * Defines types for user response from backend
 */
export interface BackendUser {
    id: number;
    first_name: string;
    last_name: string;
    email: string;
    phone_number: string;
    profile_image?: string;
}
