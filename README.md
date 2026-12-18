# Susu Circle API

The server for Susu Circle, an app for running a savings group. Express and MongoDB, so a restart changes nothing.

| Method | Path                     | Access     | What it does                                      | Answers                 |
| ------ | ------------------------ | ---------- | ------------------------------------------------- | ----------------------- |
| POST   | /auth/register           | Public     | Create an account                                 | 201, 400, 409           |
| POST   | /auth/login              | Public     | Get a token that lasts 2 hours                    | 200, 401                |
| GET    | /auth/me                 | Protected  | Who am I                                          | 200, 401                |
| GET    | /groups                  | Public     | All groups                                        | 200                     |
| GET    | /groups/:id              | Public     | One group                                         | 200, 400, 404           |
| GET    | /groups/:id/total        | Public     | How much the group has saved                      | 200, 400, 404           |
| POST   | /groups                  | Protected  | Create a group. Needs `name` and `amount` above 0 | 201, 400, 401           |
| PATCH  | /groups/:id              | Owner only | Change name, amount or frequency                  | 200, 400, 401, 403, 404 |
| DELETE | /groups/:id              | Owner only | Delete a group, its members and contributions     | 204, 400, 401, 403, 404 |
| GET    | /members?groupId=1       | Public     | Members, all or for one group                     | 200                     |
| POST   | /members                 | Protected  | Add a member. Needs `groupId` and `name`          | 201, 400, 401, 404      |
| PATCH  | /members/:id             | Protected  | Set `status` to `paid` or `pending`               | 200, 400, 401, 404      |
| DELETE | /members/:id             | Protected  | Remove a member                                   | 204, 400, 401, 404      |
| GET    | /contributions?groupId=1 | Public     | Contributions, all or for one group               | 200                     |
| POST   | /contributions           | Protected  | Record one. Needs `memberId` and `amount` above 0 | 201, 400, 401, 404      |

## Setup

1. Create a free cluster on MongoDB Atlas, with a database user and your IP address allowed.
2. Copy its connection string into `MONGO_URI`, and add a database name at the end, for example `/susu-dev`.
3. Put a long random string in `JWT_SECRET`. `openssl rand -hex 32` makes one.

`.env` is in `.gitignore` and must never be committed.

## Run it

`npm install`, copy `.env.example` to `.env`, fill in the two secrets (see Setup), then `npm run dev`. In a second terminal, `npm run smoke` calls every route and checks the answers.

## Folders

```
server.js        sets up and mounts, nothing else
routes/          which path runs which functions
controllers/     what each route does
middleware/      steps shared by routes
models/          User, Group, Member and Contribution
data/            the database connection
scripts/         the smoke test
```

## Middleware, in the order it runs

| Name                           | What it does                                                            |
| ------------------------------ | ----------------------------------------------------------------------- |
| `logger`                       | Prints the method and path of every request                             |
| `requireAuth`                  | Checks the token and puts the user on `req.user` (401)                  |
| `checkGroupOwner`              | Lets only the owner change or delete a group (403)                      |
| `validateGroup`                | Stops a new group with no name or an amount of 0 or less (400)          |
| `findGroup`                    | Finds the group in the path and puts it on `req.group` (404 if missing) |
| `validateMember`, `findMember` | The same two jobs for members                                           |
| `validateContribution`         | Checks the amount is above 0 (400) and the member exists (404)          |
| `notFound`                     | Answers 404 when no route matched. Second to last                       |
| `errorHandler`                 | Turns any error into a JSON answer. Always last                         |

## Deployment

Live API: https://susu-circle-api-sc5e.onrender.com (free plan: the first request after 15 quiet minutes takes about a minute)

Render web service settings:

| Setting           | Value                                                 |
| ----------------- | ----------------------------------------------------- |
| Root Directory    | leave empty, the API is at the top of this repository |
| Build command     | `npm ci`                                              |
| Start command     | `npm start`                                           |
| Health check path | `/health`                                             |

| Variable     | What to put in it                                                                     |
| ------------ | ------------------------------------------------------------------------------------- |
| `MONGO_URI`  | The Atlas connection string, ending in `/susu-prod`. Never the development database   |
| `JWT_SECRET` | A new one, made with `openssl rand -hex 32`. Not the one from your own computer       |
| `CLIENT_URL` | The Vercel address of the app, with no slash at the end. Separate several with commas |

Render sets `PORT` itself. The code reads it.

Checklist before and after a deploy:

- [ ] `npm start` works locally
- [ ] `git ls-files | grep .env` shows only `.env.example`
- [ ] All three variables are set on Render
- [ ] Atlas Network Access lets Render in
- [ ] `/health` answers `"database": "connected"`
- [ ] `API_URL=<live address> npm run smoke` passes
- [ ] `SEED_EMAIL=... SEED_PASSWORD=... npm run seed`, run once with the production `MONGO_URI`, added the sample data

## Tests

1. Set `MONGO_URI_TEST` in `.env` to a database whose name ends in `-test`, for example `/susu-test`. The tests empty it, and refuse to run on any other name.
2. `npm test`

They cover: Logging in, who may do what, every kind of bad input, deleting a group with everything in it, and adding up contributions exactly.

## Code style

`npm run format` tidies the code with Prettier. `npm run lint` looks for mistakes with ESLint. Run both before a commit.
