import { CloseOutlined } from '@mui/icons-material';
import { Box, Drawer, Stack, Toolbar, useMediaQuery } from '@mui/material';

import { IconButton } from '@components';

import { useStyles } from './ContentLayout.styles';
import { ContentLayoutProps } from './ContentLayout.types';

export const ContentLayout = (props: ContentLayoutProps) => {
    const {
        header,
        toolbar,
        children,
        drawer,
        mobileOpen,
        setMobileOpen,
        drawerClasses,
        toolbarClasses,
    } = props;
    const {
        classes,
        cx,
        theme: { breakpoints, palette },
    } = useStyles();
    const isDesktop = useMediaQuery(breakpoints.up('sm'));

    return (
        <Stack className={classes.outerContainer}>
            {header}
            {toolbar && (
                <Toolbar
                    className={cx(classes.toolbar, toolbarClasses)}
                    disableGutters
                >
                    {toolbar}
                </Toolbar>
            )}

            <Box sx={{ display: 'flex', flex: 1 }}>
                {drawer && (
                    <Drawer
                        className={cx(classes.drawer, drawerClasses)}
                        variant={isDesktop ? 'permanent' : 'temporary'}
                        open={isDesktop || mobileOpen}
                        onClose={
                            setMobileOpen
                                ? () => setMobileOpen(false)
                                : undefined
                        }
                    >
                        {!isDesktop && mobileOpen && setMobileOpen && (
                            <IconButton
                                onClick={() => setMobileOpen(false)}
                                label="Close Filter"
                                className={classes.closeIcon}
                                iconColor={palette.secondary.main}
                            >
                                <CloseOutlined />
                            </IconButton>
                        )}
                        {drawer}
                    </Drawer>
                )}
                {children}
            </Box>
        </Stack>
    );
};
