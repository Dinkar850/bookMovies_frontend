import { useEffect } from 'react';

import { useDispatch, useSelector } from 'react-redux';

import { useGetUserQuery } from '@services';
import { setAuthenticated } from '@slice';
import { RootState } from '@store';

/**
 * Checks whether the user is authenticated
 *
 * @returns An object with isAuthenticated boolean value and loading state
 */
export const useAuth = () => {
    const dispatch = useDispatch();
    const { isAuthenticated } = useSelector((state: RootState) => state.auth);

    const {
        data: user,
        isLoading,
        isFetching,
        isError,
    } = useGetUserQuery(undefined, {
        skip: isAuthenticated, // ✅ ONLY call when false
    });

    // 🔑 Rehydrate auth on refresh
    useEffect(() => {
        if (user && !isAuthenticated) {
            console.log('this ran');
            dispatch(setAuthenticated(true));
        }
    }, [user, isAuthenticated, dispatch]);

    return {
        user,
        isAuthenticated,
        isAuthLoading: isLoading || isFetching,
        isAuthError: isError,
    };
};
