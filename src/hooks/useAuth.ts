import { useGetUserQuery } from '@services';

/**
 * Checks whether the user is authenticated
 *
 * @returns An object with isAuthenticated boolean value and loading state
 */
export const useAuth = () => {
    const { data, isLoading, isFetching } = useGetUserQuery();

    return {
        isAuthenticated: Boolean(data),
        isAuthLoading: isLoading || isFetching,
    };
};
