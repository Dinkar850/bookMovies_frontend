import { createBrowserRouter } from 'react-router-dom';

import { Error } from '@components';
import { STATUS_CODES } from '@constants';
import { ROUTES } from '@constants';
import { RootLayout } from '@layouts';
import { Home } from '@pages';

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
                path: '*',
                element: <Error statusCode={STATUS_CODES.NOT_FOUND} />,
            },
        ],
    },
]);
