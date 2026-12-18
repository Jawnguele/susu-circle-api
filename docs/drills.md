# Failure drills

Run on 17 December 2026 on one computer, against a local database. Repeat them on the live service after the first deploy and add the results here.

| #   | What was broken                                  | What users saw                                                                 | What the logs or the API said                                                                                                | Recovery                                                                                                                |
| --- | ------------------------------------------------ | ------------------------------------------------------------------------------ | ---------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------- |
| 1   | Stopped the database while the API was running   | "We cannot reach the database. Please try again soon." with a Try again button | `/health` answered 503 with `"database": "disconnected"`, in 2 ms and not after a long wait                                  | Restarted the database. Still 503 after 6 seconds, `ok` when checked again about 6 seconds later. No API restart needed |
| 2   | Started the API with the database off            | The API never starts                                                           | `Could not connect to MongoDB (MongooseServerSelectionError). Check MONGO_URI and Atlas Network Access.` Exit code 1         | Fix `MONGO_URI` or start the database                                                                                   |
| 3   | Started the API with no `MONGO_URI`              | The API never starts                                                           | `MONGO_URI is not set.` Exit code 1                                                                                          | Set the variable                                                                                                        |
| 4   | Set `CLIENT_URL` to the wrong address            | The browser blocks every answer                                                | The API logged `GET /groups 200`. The answer did not allow the app's address. A healthy log with a broken app points to CORS | Correct `CLIENT_URL`                                                                                                    |
| 5   | Changed `JWT_SECRET` while someone was logged in | "Your login has expired. Please log in again"                                  | `POST /groups 401`                                                                                                           | Nothing to fix. People log in again                                                                                     |

## Found by drill 1

During the outage the app showed a logged-in person as logged out, and stayed that way until a refresh. It asked "who am I?" only once. It now retries that question, like every other read.

## Retries

With the connection cut, the app sent a GET 3 times and a POST once. A POST is never repeated, so a contribution cannot be saved twice.

## Live, 18 December 2026

Repeated on the live service (Render, https://susu-circle-api-sc5e.onrender.com) with the live app (Vercel, https://susu-circle-ebon.vercel.app).

| #   | What was broken                                                   | What the browser showed                                                                                                                            | What the logs or the API said                                                                                                  | Recovery                                                                                  |
| --- | ----------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------ | ----------------------------------------------------------------------------------------- |
| 4   | Set `CLIENT_URL` on Render to `https://wrong-address.example.com` | From the live app, every request failed with `TypeError: Failed to fetch`. The console said the answer had no `Access-Control-Allow-Origin` header | `GET /health 200` in the Render log. The answer allowed only the wrong address. A healthy log with a broken app points to CORS | Set `CLIENT_URL` back to the Vercel address and redeployed. The app reached the API again |
| 5   | Sent a request with an old, badly signed login token              | Not seen in the app (no live account was used)                                                                                                     | `POST /groups 401` with `Your login has expired. Please log in again`. A GET of the public list still answered 200             | Nothing to fix. People log in again                                                       |

Screenshots of the live service: `docs/screenshots/`.
