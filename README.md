# People Directory: React demo
App on vercel live link: https://react-mini-app-eight.vercel.app/

This is a small React app with a phone number login(a mock login), a searchable list of people and a detail page for the people.
Data comes from [JSONPlaceholder](https://jsonplaceholder.typicode.com).

## Getting started

To get the application started, you Requires Node.js 22.12 or newer version.

```bash
npm install
npm run dev        # http://localhost:5173
```

**Demo login:** `+23057123456` (Mauritius) is the phone number accepted .Also, the task's example, `+254712345678`, also works as well.Aside the two number formats , no other numbers is accepted.
Spaces and dashes are accepted.

| Command           | What it does              |
| ----------------- | ------------------------- |
| `npm test`        | Jest and React Testing Library |
| `npm run lint`    | ESLint                    |
| `npm run build`   | Production build          |
| `npm run preview` | Serve the production build |

## Features

- **Login:** required, country code and length validation, then a mock credential check
- **List:** instant search by name, username, email or company
- **Detail:** contact, company and address, plus the person's three most recent posts
- Protected routes, with a return to the requested page after login
- Session kept in `localStorage`
- Loading, empty, error (with retry) and not-found states
- Responsive layout, labelled inputs, keyboard focus styles and reduced-motion support

## Project structure

```
src/
  components/   Reusable UI
  context/      Authentication state
  hooks/        useFetch
  pages/        One component per route
  services/     API and mock auth
  utils/        Pure functions: validation, filtering, storage
  styles/       CSS
  __tests__/    Unit and integration tests
```

## Design decisions

- **Context API, not Redux:** the only global state is the logged-in user, using redux will add additional code with no real benefits.This format keeps the project light-weighted.
- **A small `useFetch` hook, not a data library:** it covers loading, errors, retry and
  cancellation of outdated requests. With caching needs, I would move to TanStack Query.
- **Search term in the URL:** it survives refresh since is stored in the url,it can also be shared and   is restored by   "Back to list".
- **Client-side filtering:** the dataset has only ten users, so no server search is needed.searching on the server will be unnecessary.
- **Plain CSS:** three screens do not justify a UI library.This way helps keeps the project light-weight while still providing a responsive layout.

## Limitations

- Authentication is a mock. The check runs in the browser and is **not secure**. A real
  app would verify a one-time code on a server and use a server-issued session.
- Data is fetched again on each visit (no cache).

## Possible next steps

TypeScript, request caching, pagination and end-to-end tests.
