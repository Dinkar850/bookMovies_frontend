import { createBrowserRouter } from 'react-router-dom';

import { Error } from '@components';
import { ROUTES, STATUS_CODES } from '@constants';
import { RootLayout } from '@layouts';
import { Home, Login, Signup } from '@pages';

import { PublicOnlyRoute } from './PublicOnlyRoute';

export const router = createBrowserRouter([
    {
        path: ROUTES.ROOT,
        element: <RootLayout />,
        errorElement: (
            <Error statusCode={STATUS_CODES.INTERNAL_SERVER_ERROR} fullScreen />
        ),

        children: [
            {
                element: <PublicOnlyRoute />,
                children: [
                    {
                        path: ROUTES.LOGIN,
                        element: <Login />,
                    },
                    {
                        path: ROUTES.SIGNUP,
                        element: <Signup />,
                    },
                ],
            },
            {
                element: <Home />,
                index: true,
            },
            {
                path: '*',
                element: <Error statusCode={STATUS_CODES.NOT_FOUND} />,
            },
        ],
    },
]);
