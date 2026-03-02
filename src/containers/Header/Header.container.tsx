import { useEffect, useState } from 'react';

import { useSelector } from 'react-redux';
import { Link, useLocation } from 'react-router-dom';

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
import { Avatar, IconButton, Logo } from '@components';
import { ROUTES, SERVER_ERROR_MESSAGES } from '@constants';
import { CitySelector, UserPopover } from '@containers';
import { useAuth } from '@hooks';
import { useGetCitiesQuery, useGetUserQuery } from '@services';
import { RootState } from '@store';

import { USER_POPOVER_VERTICAL_OFFSET } from './Header.constants';
import { useStyles } from './Header.styles';

export const Header = () => {
    const {
        classes,
        cx,
        theme: { palette },
    } = useStyles();

    const [anchorEl, setAnchorEl] = useState<HTMLElement | null>(null);
    const [openCityModal, setOpenCityModal] = useState(false);

    const open = Boolean(anchorEl);
    const { isAuthenticated, isAuthLoading } = useAuth();
    const { data: user, isLoading: isUserLoading } = useGetUserQuery(
        undefined,
        {
            skip: !isAuthenticated,
        },
    );

    const location = useLocation();
    const { data: cities, isError } = useGetCitiesQuery();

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
     * Toggles city selector modal
     */
    const handleSelectCity = () => {
        setOpenCityModal(!openCityModal);
    };

    useEffect(() => {
        setOpenCityModal(!citySelected);
    }, [location.pathname, citySelected]);

    if (isError) {
        throw new Error(SERVER_ERROR_MESSAGES.SOMETHING_WENT_WRONG);
    }

    if (!isAuthLoading || !isUserLoading) {
        console.log(user);
        console.log(isAuthenticated);
    }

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

                        {isAuthLoading || isUserLoading ? (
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
                                            src={user.profileImage ?? undefined}
                                            outerRingColor={
                                                palette.secondary.main
                                            }
                                            outerRingWidth={2}
                                            innerRingColor={
                                                palette.background.paper
                                            }
                                            innerRingWidth={3}
                                            backgroundColor="transparent"
                                            textColor={palette.secondary.main}
                                        >
                                            {!user.profileImage &&
                                                user.firstName[0]}
                                        </Avatar>
                                    </Box>
                                </IconButton>
                                <UserPopover
                                    open={open}
                                    onCloseUserPopover={handleCloseUserPopover}
                                    anchorEl={anchorEl}
                                    user={user}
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
                                component={Link}
                                to={`/${ROUTES.LOGIN}`}
                                state={{ from: location.pathname }}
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
