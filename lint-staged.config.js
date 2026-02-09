/* This configuration applies Prettier formatting and ESLint linting to all staged `.ts` and `.tsx` files */
export default {
    'src/**/*.{ts,tsx,js,jsx}': 'eslint --fix',
    'src/**/*.{ts,tsx,js,jsx,css,scss,json,md}': 'prettier --write',
};
