# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some Oxlint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the Oxlint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and Oxlint's TypeScript related rules in your project.

## Project structure

```
frontend/src/
  api/         client.js: fetch wrappers for the backend (fetchProperties, ...)
  components/  Reusable UI: PropertyCard, Pagination, PropertyFilters, SortControls,
               image carousel/gallery, maps, ErrorBoundary, Chrome (page shell), bits (Loading, Notice)
  pages/       One file per route: Home, Search, Listings, Detail, Mortgage, Static
  hooks/       Stateful logic shared by pages: useListings, useSearchResults
  utils/       Pure helpers: format, filters, sort, pagination, photos, openHouse, site (URL trees)
  styles/      Global CSS
  test/        Vitest setup
```

Branching: feature branches are cut from `develop` and merged back into it; `main` only
receives merges from `develop`. Commits use `type(scope): description` with the types
feat, fix, refactor, test, docs and chore.
