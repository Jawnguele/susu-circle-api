# Susu Circle API runbook

For whoever is fixing it. Names only, never values.

## 1. What runs where

| Part     | Where                                | Settings it needs                       |
| -------- | ------------------------------------ | --------------------------------------- |
| App      | Vercel, repository `susu-circle`     | `VITE_API_URL`                          |
| API      | Render, repository `susu-circle-api` | `MONGO_URI`, `JWT_SECRET`, `CLIENT_URL` |
| Database | MongoDB Atlas, database `susu-prod`  | A database user, and Network Access     |

## 2. Is it up?

Open `/health` on the API.

| You see                                    | It means                                                             | Go to                   |
| ------------------------------------------ | -------------------------------------------------------------------- | ----------------------- |
| `"status": "ok"`                           | API and database are fine. The problem is in the app or its settings | Section 3, rows 1 and 2 |
| `503`, `"unavailable"`                     | The API runs but has lost the database                               | Section 3, row 3        |
| Nothing for up to a minute, then an answer | A free Render service was asleep                                     | Wait, then retry        |
| No answer at all                           | The API did not start                                                | Section 3, row 4        |

## 3. Common failures and fixes

| #   | What users see                                                      | What the logs say                                        | Fix                                                                                      |
| --- | ------------------------------------------------------------------- | -------------------------------------------------------- | ---------------------------------------------------------------------------------------- |
| 1   | "Could not reach the server", and the browser console mentions CORS | Requests arrive and answer normally                      | `CLIENT_URL` on Render must match the app's address exactly                              |
| 2   | "Could not reach the server", no CORS message                       | No requests arrive                                       | `VITE_API_URL` on Vercel is wrong. Change it, then redeploy: Vite reads it at build time |
| 3   | "We cannot reach the database"                                      | Lines ending in `503`                                    | Check the Atlas cluster is running and Network Access allows Render                      |
| 4   | Nothing loads                                                       | `MONGO_URI is not set` or `Could not connect to MongoDB` | Correct `MONGO_URI`, then redeploy                                                       |
| 5   | Everyone is logged out at once                                      | `401` on many requests                                   | `JWT_SECRET` was changed. Nothing to fix: people log in again                            |

## 4. Roll back

- API: Render, the service, Events, the last good deploy, Rollback.
- App: Vercel, Deployments, the last good one, Promote to Production.
- Then run `API_URL=<live address> npm run smoke` from this repository.

## 5. After a fix

1. `/health` says `ok`.
2. Log in on the app, add something, refresh, and delete it.
3. Write down what broke, what users saw and what fixed it. If this file did not cover it, add a row to section 3.
