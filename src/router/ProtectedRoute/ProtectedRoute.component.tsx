import { Navigate, Outlet, useLocation } from 'react-router-dom';

import { Loader } from '@components';
import { ROUTES } from '@constants';
import { useAuth } from '@hooks';
import { AuthLocationState } from '@types';

/**
 * Redirects unauthenticated users to login
 * and remembers the page they originally wanted
 */
export const ProtectedRoute = () => {
    const { isAuthenticated, isAuthLoading } = useAuth();

    const location = useLocation();

    const state = location.state as AuthLocationState | null;
    const from = state?.from ?? ROUTES.ROOT;

    if (isAuthLoading) return <Loader />;

    if (!isAuthenticated) {
        return <Navigate to={`/${ROUTES.LOGIN}`} replace state={from} />;
    }

    return <Outlet />;
};
