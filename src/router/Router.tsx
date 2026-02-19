import { createBrowserRouter } from 'react-router-dom';

import { Error } from '@components';
import { ROUTES, STATUS_CODES } from '@constants';
import { RootLayout } from '@layouts';
import { Home, Login, Signup } from '@pages';

export const router = createBrowserRouter([
    {
        path: ROUTES.ROOT,
        element: <RootLayout />,
        errorElement: (
            <Error statusCode={STATUS_CODES.INTERNAL_SERVER_ERROR} fullScreen />
        ),

        children: [
            {
                element: <Home />,
                index: true,
            },
            {
                path: ROUTES.LOGIN,
                element: <Login />,
            },
            {
                path: ROUTES.SIGNUP,
                element: <Signup />,
            },
            {
                path: '*',
                element: <Error statusCode={STATUS_CODES.NOT_FOUND} />,
            },
        ],
    },
]);
