import { createBrowserRouter, Navigate } from 'react-router-dom';

import { Error } from '@components';
import { ROUTES, STATUS_CODES } from '@constants';
import { ProfileLayout, RootLayout } from '@layouts';
import {
    Cinemas,
    CinemaSlots,
    Home,
    Login,
    MovieDetails,
    Movies,
    MovieSlots,
    SeatSelection,
    Signup,
    UserBookings,
    UserProfile,
} from '@pages';

import { ProtectedRoute } from './ProtectedRoute';
import { PublicOnlyRoute } from './PublicOnlyRoute';

export const router = createBrowserRouter([
    {
        path: ROUTES.ROOT,
        element: <RootLayout />,
        errorElement: (
            <Error
                statusCode={STATUS_CODES.INTERNAL_SERVER_ERROR}
                variant="page"
                fullScreen
            />
        ),
        children: [
            {
                element: <PublicOnlyRoute />,
                children: [
                    { path: ROUTES.LOGIN, element: <Login /> },
                    { path: ROUTES.SIGNUP, element: <Signup /> },
                ],
            },
            {
                element: <ProtectedRoute />,
                children: [
                    {
                        path: ROUTES.USER,
                        element: <ProfileLayout />,
                        children: [
                            {
                                index: true,
                                element: (
                                    <Navigate to={ROUTES.PROFILE} replace />
                                ),
                            },
                            {
                                path: ROUTES.BOOKINGS,
                                element: <UserBookings />,
                            },
                            {
                                path: ROUTES.PROFILE,
                                element: <UserProfile />,
                            },
                        ],
                    },
                ],
            },
            { index: true, element: <Home /> },
            { path: ROUTES.MOVIES, element: <Movies /> },
            { path: `${ROUTES.MOVIES}/:slug`, element: <MovieDetails /> },
            {
                path: `${ROUTES.MOVIES}/:slug/${ROUTES.SLOTS}`,
                element: <MovieSlots />,
            },
            { path: ROUTES.CINEMAS, element: <Cinemas /> },
            {
                path: `${ROUTES.CINEMAS}/:id/${ROUTES.SLOTS}`,
                element: <CinemaSlots />,
            },
            {
                path: `${ROUTES.SLOTS}/:id/${ROUTES.SEAT_LAYOUT}`,
                element: <SeatSelection />,
            },
            {
                path: '*',
                element: (
                    <Error statusCode={STATUS_CODES.NOT_FOUND} variant="page" />
                ),
            },
        ],
    },
]);
