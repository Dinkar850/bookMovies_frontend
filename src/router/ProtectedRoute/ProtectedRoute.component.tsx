import { Navigate, Outlet } from 'react-router-dom';

import { Loader } from '@components';
import { ROUTES } from '@constants';
import { useAuth } from '@hooks';

/**
 * Component that redirects to login page if user is not authenticated
 */
export const ProtectedRoute = () => {
    const { isAuthenticated, isAuthLoading } = useAuth();

    if (isAuthLoading) return <Loader />;

    if (!isAuthenticated) {
        return <Navigate to={`/${ROUTES.LOGIN}`} replace />;
    }

    return <Outlet />;
};
