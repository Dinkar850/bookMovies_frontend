import { Outlet } from 'react-router-dom';

import { Container as MuiContainer, Stack as MuiStack } from '@mui/material';

import { Error, ErrorBoundary } from '@components';
import { STATUS_CODES } from '@constants';
import { Footer, Header } from '@containers';

import { useRootLayoutStyles } from './RootLayout.styles';

export const RootLayout = () => {
    const { classes } = useRootLayoutStyles();

    return (
        <MuiStack className={classes.outerContainer}>
            <ErrorBoundary
                fallback={
                    <Error statusCode={STATUS_CODES.INTERNAL_SERVER_ERROR} />
                }
            >
                <Header />
            </ErrorBoundary>
            <MuiStack className={classes.contentWrapper}>
                <MuiContainer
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
                </MuiContainer>
                <Footer />
            </MuiStack>
        </MuiStack>
    );
};
