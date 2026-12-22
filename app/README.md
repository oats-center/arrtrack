# Track Patching App

## Development

Use the repository's supported Node version and run `yarn install` from the repository root.
For HTTPS development, install mkcert and run `mkdir -p localhost && yarn cert` from `app`.
Then run `yarn start` to open the local Vite server (port 3000, path `/track-patch/`).
Without local certificates the development server uses HTTP on localhost.

`yarn build` type-checks and builds into `build/`, retaining the existing deployment path.
`yarn test` runs unit tests. Only run `yarn deploy` when intentionally publishing.
