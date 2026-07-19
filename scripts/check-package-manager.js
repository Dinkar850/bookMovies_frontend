// Checks if a package manager other than yarn is being used to run this application (including npm)
if (process.env.npm_execpath && !process.env.npm_execpath.includes('yarn')) {
    console.error('\nPlease use Yarn to run this project.\n');
    process.exit(1);
}
