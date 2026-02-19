import { Navigate, Outlet } from 'react-router-dom';

import { Loader } from '@components';
import { ROUTES } from '@constants';
import { useAuth } from '@hooks';

export const PublicOnlyRoute = () => {
    const { isAuthenticated, isAuthLoading } = useAuth();

    if (isAuthLoading) return <Loader />;

    if (isAuthenticated) {
        return <Navigate to={ROUTES.ROOT} replace />;
    }

    return <Outlet />;
};
