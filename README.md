# Turborepo kitchen sink starter

This is an official starter Turborepo with multiple meta-frameworks all working in harmony and sharing packages.

This example also shows how to use [Workspace Configurations](https://turbo.build/repo/docs/core-concepts/monorepos/configuring-workspaces).

## Using this example

Run the following command:

```sh
npx create-turbo@latest -e kitchen-sink
```

## What's inside?

This Turborepo includes the following packages and apps:

### Apps and Packages

- `api`: an [Express](https://expressjs.com/) server
- `web`: a [Vite](https://vitejs.dev/) single page app
- `@repo/eslint-config`: ESLint configurations used throughout the monorepo
- `@repo/jest-presets`: Jest configurations
- `@repo/logger`: isomorphic logger (a small wrapper around console.log)
- `@repo/typescript-config`: tsconfig.json's used throughout the monorepo

Each package and app is 100% [TypeScript](https://www.typescriptlang.org/).

### Utilities

This Turborepo has some additional tools already setup for you:

- [TypeScript](https://www.typescriptlang.org/) for static type checking
- [ESLint](https://eslint.org/) for code linting
- [Jest](https://jestjs.io) test runner for all things JavaScript
- [Prettier](https://prettier.io) for code formatting

## API web build

The API can optionally serve the compiled web application from `apps/web/dist`.

`WEB_DIST_PATH` is an optional override for the web build directory. If it is not set, the API uses the default path `apps/web/dist`.

The API does not automatically load `apps/api/.env`. Set `WEB_DIST_PATH` in the shell or in the deployment environment.

Example from `apps/api`:

```sh
WEB_DIST_PATH=../web/dist npm run start:prod
```

If the selected directory does not contain an `index.html`, the API starts without mounting the static web module and `/` returns a normal 404 response.
