# Inertia InfiniteScroll Bug Reproduction (#3104)

Minimal demo for [inertiajs/inertia#3104](https://github.com/inertiajs/inertia/issues/3104): **InfiniteScroll throws when an in-flight request completes after navigating to a different page**.

## Versions

- `@inertiajs/core@3.0.3`
- `@inertiajs/react@3.0.3`
- `inertiajs/inertia-laravel@3.1.0`

## Setup

```bash
composer install
npm install
cp .env.example .env   # if needed
php artisan key:generate
```

## Run

Terminal 1:

```bash
php artisan serve
```

Terminal 2:

```bash
npm run dev
```

Open http://127.0.0.1:8000/investors

## Reproduce

1. Visit **Investors** (`/investors`).
2. Scroll down until infinite scroll triggers a fetch for page 2.
3. While the request is still loading (3 second artificial delay), click **Home**.
4. When the in-flight request completes, the app throws:

   ```
   Error: The page object does not contain a scroll prop named "investors".
   ```

## Expected behavior

The stale infinite scroll response should be discarded after navigation. The Home page should render without errors.

## Notes

- The `/investors` route adds a 3 second delay only for infinite scroll requests (identified by the `X-Inertia-Infinite-Scroll-Merge-Intent` header).
- Data is fake in-memory pagination (no database required beyond Laravel's default SQLite setup).
