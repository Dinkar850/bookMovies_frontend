import { Outlet } from 'react-router-dom';

import { Container, Stack } from '@mui/material';

import { Error, ErrorBoundary } from '@components';
import { STATUS_CODES } from '@constants';
import { Footer, Header } from '@containers';

import { useStyles } from './RootLayout.styles';

export const RootLayout = () => {
    const { classes } = useStyles();

    return (
        <Stack className={classes.outerContainer}>
            <Header />
            <Stack className={classes.contentWrapper}>
                <Container
                    className={classes.innerContainer}
                    maxWidth="xl"
                    component="main"
                >
                    <ErrorBoundary
                        fallback={
                            <Error
                                statusCode={STATUS_CODES.INTERNAL_SERVER_ERROR}
                            />
                        }
                    >
                        <Outlet />
                    </ErrorBoundary>
                </Container>
                <Footer />
            </Stack>
        </Stack>
    );
};
