import { Facebook, GitHub, Instagram, Twitter } from '@mui/icons-material';

import { FOOTER_LINKS } from './Footer.constants';
import { FooterIcon } from './Footer.types';

export const footerConfig = [
    {
        label: 'Facebook',
        icon: <Facebook />,
        path: FOOTER_LINKS.FACEBOOK,
    },
    {
        label: 'Github',
        icon: <GitHub />,
        path: FOOTER_LINKS.GITHUB,
    },
    {
        label: 'Twitter',
        icon: <Twitter />,
        path: FOOTER_LINKS.TWITTER,
    },
    {
        label: 'Instagram',
        icon: <Instagram />,
        path: FOOTER_LINKS.INSTAGRAM,
    },
] satisfies FooterIcon[];
