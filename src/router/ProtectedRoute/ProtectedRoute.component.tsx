import { Navigate, Outlet, useLocation } from 'react-router-dom';

import { ROUTES } from '@constants';
import { useAuth } from '@hooks';

/**
 * Redirects unauthenticated users to login
 * and remembers the page they originally wanted
 */
export const ProtectedRoute = () => {
    const { isAuthenticated } = useAuth();
    const location = useLocation();

    console.log('ProtectedRoute called');

    if (!isAuthenticated) {
        return (
            <Navigate
                to={`/${ROUTES.LOGIN}`}
                replace
                state={{ from: location.pathname }}
            />
        );
    }

    return <Outlet />;
};
