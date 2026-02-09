import { Outlet } from 'react-router-dom';

import { Error, ErrorBoundary } from '@components';
import { STATUS_CODES } from '@constants';
import { Footer, Header } from '@containers';

import {
    ContentWrapper,
    InnerContainer,
    OuterContainer,
} from './RootLayout.styles';

export const RootLayout = () => (
    <OuterContainer sx={{ height: '100dvh' }}>
        <Header />
        <ContentWrapper>
            <InnerContainer maxWidth="xl" component="main">
                <ErrorBoundary
                    fallback={
                        <Error
                            statusCode={STATUS_CODES.INTERNAL_SERVER_ERROR}
                        />
                    }
                >
                    <Outlet />
                </ErrorBoundary>
            </InnerContainer>
            <Footer />
        </ContentWrapper>
    </OuterContainer>
);
