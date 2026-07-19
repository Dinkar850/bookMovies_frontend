import { Outlet } from 'react-router-dom';

import { Box, Container } from '@mui/material';

import { Error, ErrorBoundary } from '@components';
import { STATUS_CODES } from '@constants';
import { Footer, Header } from '@containers';

import { useStyles } from './RootLayout.styles';

export const RootLayout = () => {
    const { classes } = useStyles();

    return (
        <Box className={classes.outerContainer}>
            <Header />
            <Box className={classes.contentWrapper}>
                <Container maxWidth="xl" component="main" disableGutters>
                    <ErrorBoundary
                        fallback={
                            <Error
                                variant="page"
                                statusCode={STATUS_CODES.INTERNAL_SERVER_ERROR}
                            />
                        }
                    >
                        <Outlet />
                    </ErrorBoundary>
                </Container>
                <Footer />
            </Box>
        </Box>
    );
};
