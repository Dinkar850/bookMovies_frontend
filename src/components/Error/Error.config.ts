import NotFoundImage from '@assets/images/text-404.webp';
import SomethingWentWrongImage from '@assets/images/upset-popcorn.webp';
import { ROUTES } from '@constants';

import { ErrorConfig } from './Error.types';

// Extend the config for showing customized content corresponding to different error codes
export const errorConfig = {
    404: {
        title: 'Page Not Found',
        description:
            'Oops! Looks like you followed a bad link. If you think this is a problem with us, let us know!.',
        buttonText: 'Go Back Home',
        path: ROUTES.ROOT,

        image: {
            src: NotFoundImage,
            alt: '404 image',
        },
    },

    500: {
        title: 'Something has gone seriously wrong',
        description: `It's always time for a coffee break We should be back by the time you finish your coffee.`,
        buttonText: 'Go Back Home',
        path: ROUTES.ROOT,

        image: {
            src: SomethingWentWrongImage,
            alt: 'Upset popcorn with alert',
        },
    },
} satisfies ErrorConfig;
