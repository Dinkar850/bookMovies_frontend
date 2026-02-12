import NotFoundImage from '@assets/images/text-404.webp';
import SomethingWentWrongImage from '@assets/images/upset-popcorn.webp';
import { ROUTES, STATUS_CODES } from '@constants';

import { ErrorConfig } from './Error.types';

// Extend the config for showing customized content corresponding to different error codes
export const errorConfig = {
    [STATUS_CODES.NOT_FOUND]: {
        title: 'Page Not Found',
        description:
            'Oops! Looks like you followed a bad link. If you think this is a problem with us, let us know!',
        image: {
            src: NotFoundImage,
            alt: '404 image',
        },

        buttonConfig: {
            text: 'Go Back Home',
            path: ROUTES.ROOT,
        },
    },

    [STATUS_CODES.INTERNAL_SERVER_ERROR]: {
        title: 'Something has gone seriously wrong',
        description: `It's always time for a coffee break. We should be back by the time you finish your coffee.`,

        image: {
            src: SomethingWentWrongImage,
            alt: 'Upset popcorn with alert',
        },

        buttonConfig: {
            text: 'Go Back Home',
            path: ROUTES.ROOT,
        },
    },
} satisfies ErrorConfig;
