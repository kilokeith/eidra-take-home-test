# Eidra fullstack assessment (Keith Hoffmann)

## Running

This is a monorepo with `Turborepo` and `pnpm`. The project can be run from the root directory.

```
# preferred run in dev
pnpm run dev

# or to build and run prod
pnpm run build
pnpm run start
```

You should see multiple packages running parallel in the terminal. Use the `up/down arrows` to switch between logs.

In the browser, open:

```
# frontend, necessary
http://localhost:3000

# backend, optional
http://localhost:3002
```

### Packages and structure

Project is split into `/apps/server` (node.js with Hono, lru-cache) and `/apps/web` (Next.js for frontend with react, tailwind, shadcn, tanstack-query, zustand)
Additional shared components, libs and configs are stored in `/packages/*` to showcase project sharing and build dependencies.

It's trivial to run the entire app together, or independently in the case of multiple teams working on different apps while sharing resources.

### Observations

- Mismatch in the api type docs and what data is actually returned (e.g. Restaurant missing `price_range_id`, or `filterIds` vs `filter_ids` )
- Filter name with a `'` in the name
- Restaurant with possibly incorrect image (burrito vs fries)
- Redundant restaurant filters in design
- Design missing states and explanations, requiring inferring functionality and styles
- Unnecessary api routes, mismatch with how data is looked up and where ids are stored.
- Images could be better cached on the api server; handled by proxying with node server and applying headers.

# Turborepo Tailwind CSS starter

This Turborepo starter is maintained by the Turborepo core team.

## Using this example

Run the following command:

```sh
npx create-turbo@latest -e with-tailwind
```

## What's inside?

This Turborepo includes the following packages/apps:

### Apps and Packages

- `docs`: a [Next.js](https://nextjs.org/) app with [Tailwind CSS](https://tailwindcss.com/)
- `web`: another [Next.js](https://nextjs.org/) app with [Tailwind CSS](https://tailwindcss.com/)
- `ui`: a stub React component library with [Tailwind CSS](https://tailwindcss.com/) shared by both `web` and `docs` applications
- `@repo/eslint-config`: `eslint` configurations (includes `eslint-config-next` and `eslint-config-prettier`)
- `@repo/typescript-config`: `tsconfig.json`s used throughout the monorepo

Each package/app is 100% [TypeScript](https://www.typescriptlang.org/).

### Building packages/ui

This example is set up to produce compiled styles for `ui` components into the `dist` directory. The component `.tsx` files are consumed by the Next.js apps directly using `transpilePackages` in `next.config.ts`. This was chosen for several reasons:

- Make sharing one `tailwind.config.ts` to apps and packages as easy as possible.
- Make package compilation simple by only depending on the Next.js Compiler and `tailwindcss`.
- Ensure Tailwind classes do not overwrite each other. The `ui` package uses a `ui-` prefix for it's classes.
- Maintain clear package export boundaries.

Another option is to consume `packages/ui` directly from source without building. If using this option, you will need to update the `tailwind.config.ts` in your apps to be aware of your package locations, so it can find all usages of the `tailwindcss` class names for CSS compilation.

For example, in [tailwind.config.ts](packages/tailwind-config/tailwind.config.ts):

```js
  content: [
    // app content
    `src/**/*.{js,ts,jsx,tsx}`,
    // include packages if not transpiling
    "../../packages/ui/*.{js,ts,jsx,tsx}",
  ],
```

If you choose this strategy, you can remove the `tailwindcss` and `autoprefixer` dependencies from the `ui` package.

### Utilities

This Turborepo has some additional tools already setup for you:

- [Tailwind CSS](https://tailwindcss.com/) for styles
- [TypeScript](https://www.typescriptlang.org/) for static type checking
- [ESLint](https://eslint.org/) for code linting
- [Prettier](https://prettier.io) for code formatting
