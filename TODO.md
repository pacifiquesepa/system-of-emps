# Fix 401 Console Errors on /api/me

## Steps
1. [x] Edit `frontend/backend-project/routes/auth.js` — Change `/me` route to return `200 OK` with `{ user: null }` instead of 401 when not authenticated.
2. [x] Verify `frontend/src/App.jsx` — The existing `useEffect` already handles `res.data.user = null` correctly; `.catch()` only triggers for real errors, so no code change was needed.
3. [ ] Restart backend server and verify no more 401 console errors on page load.

## Note on Login 401
The `POST /api/login 401` errors in the console are expected when invalid credentials are submitted. If the default `admin / admin123` login fails, ensure the database is initialized by running:
```bash
cd frontend/backend-project && node init-db.js
```

