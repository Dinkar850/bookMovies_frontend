import { Navigate, Outlet, useLocation } from 'react-router-dom';

import { Loader } from '@components';
import { ROUTES } from '@constants';
import { useAuth } from '@hooks';

export const PublicOnlyRoute = () => {
    const { isAuthenticated, isAuthLoading } = useAuth();
    const location = useLocation();

    if (isAuthLoading) return <Loader />;

    if (isAuthenticated) {
        // Preserves location where user came from
        const from = (location.state as { from?: string })?.from ?? ROUTES.ROOT;

        return <Navigate to={from} replace />;
    }

    return <Outlet />;
};
