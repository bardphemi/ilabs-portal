# iLabs Web Portal (Frontend)

Simple frontend portal for non-technical users with required pages and secure auth integration points.

## Implemented Pages

- Login (GitHub OAuth entry)
- Dashboard (basic metrics)
- Profiles list (filters + pagination)
- Profile detail view
- Search page
- Account page

## Security + Auth Integration

This frontend is built for backend-managed sessions:

- Uses `credentials: "include"` on API calls so session is cookie-based.
- Assumes HTTP-only cookies for auth session tokens.
- Tokens are never read from or stored in JavaScript.
- CSRF token fetched from `GET /auth/csrf` and sent as `X-CSRF-Token` on state-changing requests.

### OAuth Flow

1. User clicks **Continue with GitHub**.
2. Browser is redirected to `GET /auth/github`.
3. Backend handles GitHub callback and sets session cookie.
4. Frontend checks `GET /auth/session` and grants access to protected routes.

## Backend Endpoints Expected

- `GET /auth/github`
- `GET /auth/session`
- `GET /auth/csrf`
- `POST /auth/logout`
- `PATCH /account`
- `GET /metrics`
- `GET /profiles`
- `GET /profiles/:profileId`
- `GET /search?q=`

## Local Run

```bash
cp .env.example .env
npm install
npm run dev
```

Default frontend URL: `http://localhost:5173`

## Notes

- Set `VITE_ENABLE_MOCKS=true` for mock fallback data in empty-backend development.
- Set `VITE_API_BASE_URL` to your backend API host.
