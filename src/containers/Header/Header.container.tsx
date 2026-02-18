import { useEffect, useState } from 'react';

import { useSelector } from 'react-redux';
import { Link, useLocation, useNavigate } from 'react-router-dom';

import { LocationOnOutlined } from '@mui/icons-material';
import {
    AppBar,
    Box,
    Button,
    Skeleton,
    Toolbar,
    Typography,
} from '@mui/material';

import logoImg from '@assets/images/logo.webp';
import { Avatar, IconButton, Logo, UserPopover } from '@components';
import { ROUTES } from '@constants';
import { CitySelector } from '@containers';
import { useAuth } from '@hooks';
import { useGetCitiesQuery, useLogoutMutation } from '@services';
import { RootState } from '@store';
import { isFetchBaseQueryError } from '@utils';

import { USER_POPOVER_VERTICAL_OFFSET } from './Header.constants';
import { useStyles } from './Header.styles';

export const Header = () => {
    const {
        classes,
        cx,
        theme: { palette },
    } = useStyles();

    const [anchorEl, setAnchorEl] = useState<HTMLElement | null>(null);
    const [openCityModal, setOpenCityModal] = useState<boolean>(false);

    const open = Boolean(anchorEl);
    const { user, isAuthenticated, isAuthLoading } = useAuth();
    const navigate = useNavigate();
    const [logout] = useLogoutMutation();
    const location = useLocation();
    const { data: cities } = useGetCitiesQuery();

    const selectedCityId = useSelector(
        (state: RootState) => state.city.selectedCityId,
    );

    const citySelected = selectedCityId !== null;

    /**
     * Attaches popover to the clicked element, sets anchor element to element that was clicked
     *
     * @param event: Default DOM event
     */
    const handleAttachUserPopover = (event: React.MouseEvent<HTMLElement>) => {
        setAnchorEl(event.currentTarget);
    };

    /**
     * Removes element to which popover was attached, closes popover
     */
    const handleCloseUserPopover = () => {
        setAnchorEl(null);
    };

    /**
     * Navigates to profile route
     */
    const handleProfileClick = () => {
        handleCloseUserPopover();
        void navigate(ROUTES.PROFILE);
    };

    /**
     * Handles logout functionality and error logging
     */
    const handleLogout = async () => {
        try {
            await logout().unwrap();
            handleCloseUserPopover();
        } catch (err) {
            if (isFetchBaseQueryError(err)) {
                console.error('Logout failed with status:', err.status);
            } else if (err instanceof Error) {
                console.error(err.message);
            } else {
                console.error('Unknown error during logout', err);
            }
        }
    };

    /**
     * Toggles city selector modal
     */
    const handleSelectCity = () => {
        setOpenCityModal(!openCityModal);
    };

    useEffect(() => {
        setOpenCityModal(!citySelected);
    }, [location.pathname, citySelected]);

    return (
        <AppBar className={classes.appBar} position="static">
            <Toolbar className={classes.toolbar}>
                <CitySelector
                    openCityModal={openCityModal}
                    setOpenCityModal={setOpenCityModal}
                    selectedCityId={selectedCityId}
                />
                <Box className={classes.mainContainer}>
                    <Link to={ROUTES.ROOT}>
                        <Logo src={logoImg} width={150} />
                    </Link>
                    <Box className={classes.innerContainer}>
                        {citySelected && (
                            <Button
                                className={classes.locationSelector}
                                onClick={handleSelectCity}
                                disableRipple
                                disableFocusRipple
                            >
                                <Box className={classes.locationContainer}>
                                    <Box className={classes.locationIcon}>
                                        <LocationOnOutlined />
                                    </Box>
                                    <Box className={classes.locationText}>
                                        <Typography variant="button">
                                            {
                                                cities?.find(
                                                    (c) =>
                                                        c.id === selectedCityId,
                                                )?.name
                                            }
                                        </Typography>
                                        <Typography
                                            variant="caption"
                                            color={palette.text.secondary}
                                        >
                                            INDIA
                                        </Typography>
                                    </Box>
                                </Box>
                            </Button>
                        )}

                        {isAuthLoading ? (
                            <Skeleton
                                variant="circular"
                                width={40}
                                height={40}
                            />
                        ) : isAuthenticated && user ? (
                            <>
                                <IconButton
                                    label="Toggle user popover"
                                    onClick={handleAttachUserPopover}
                                    disableRipple
                                >
                                    <Box
                                        className={cx(
                                            classes.avatar,
                                            anchorEl && classes.avatarGlow,
                                        )}
                                    >
                                        <Avatar
                                            src={user.profileImage}
                                            outerRingColor={
                                                palette.secondary.main
                                            }
                                            outerRingWidth={2}
                                            innerRingColor={
                                                palette.background.paper
                                            }
                                            innerRingWidth={3}
                                        />
                                    </Box>
                                </IconButton>
                                <UserPopover
                                    open={open}
                                    onClose={handleCloseUserPopover}
                                    anchorEl={anchorEl}
                                    user={user}
                                    onLogout={() => void handleLogout()}
                                    onProfileClick={handleProfileClick}
                                    anchorOrigin={{
                                        vertical: USER_POPOVER_VERTICAL_OFFSET,
                                        horizontal: 'left',
                                    }}
                                />
                            </>
                        ) : (
                            <Button
                                variant="contained"
                                className={classes.loginButton}
                                onClick={() => void navigate(ROUTES.LOGIN)}
                            >
                                Log in
                            </Button>
                        )}
                    </Box>
                </Box>
            </Toolbar>
        </AppBar>
    );
};
