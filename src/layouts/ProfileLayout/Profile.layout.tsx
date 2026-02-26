import { useState } from 'react';

import { NavLink, Outlet } from 'react-router-dom';

import { AccountCircle, Menu, Person, ReceiptLong } from '@mui/icons-material';
import { Box, Stack, Typography, useMediaQuery } from '@mui/material';

import { Error, IconButton, Loader } from '@components';
import { ROUTES, STATUS_CODES } from '@constants';
import { useAuth } from '@hooks';
import { ContentLayout } from '@layouts';

import { useStyles } from './ProfileLayout.styles';

export const ProfileLayout = () => {
    const {
        classes,
        cx,
        theme: { palette, breakpoints },
    } = useStyles();
    const [mobileOpen, setMobileOpen] = useState(false);
    const isTab = useMediaQuery(breakpoints.up('sm'));
    const handleOpenDrawer = () => setMobileOpen(true);

    const { user, isAuthLoading, isAuthError } = useAuth();

    if (isAuthLoading) return <Loader />;
    if (!user || isAuthError)
        return (
            <Error
                variant="page"
                statusCode={STATUS_CODES.INTERNAL_SERVER_ERROR}
            />
        );

    return (
        <ContentLayout
            toolbar={
                <Box className={classes.header}>
                    {!isTab ? (
                        <IconButton
                            label="Open drawer"
                            onClick={handleOpenDrawer}
                        >
                            <Menu />
                        </IconButton>
                    ) : (
                        <AccountCircle fontSize="large" />
                    )}
                    <Box className={classes.welcomeTextContainer}>
                        <Typography variant="h2">Hi</Typography>
                        <Typography variant="h2" color={palette.secondary.main}>
                            {user?.firstName}!
                        </Typography>
                    </Box>
                </Box>
            }
            drawer={
                <Stack className={classes.drawerContainer} spacing={4}>
                    <NavLink
                        to={ROUTES.PROFILE}
                        end
                        className={({ isActive }) =>
                            cx(
                                classes.links,
                                isActive ? classes.activeLink : undefined,
                            )
                        }
                    >
                        <Person color="secondary" />
                        <Typography>View Profile</Typography>
                    </NavLink>
                    <NavLink
                        to={ROUTES.BOOKINGS}
                        end
                        className={({ isActive }) =>
                            cx(
                                classes.links,
                                isActive ? classes.activeLink : undefined,
                            )
                        }
                    >
                        <ReceiptLong color="secondary" />
                        <Typography>Your Bookings</Typography>
                    </NavLink>
                </Stack>
            }
            mobileOpen={mobileOpen}
            setMobileOpen={setMobileOpen}
        >
            <Box sx={{ width: '100%' }}>
                <Outlet />
            </Box>
        </ContentLayout>
    );
};
