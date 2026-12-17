# Susu Circle API

The server for Susu Circle, an app for running a savings group. Express, with data kept in arrays for now.

| Method | Path | What it does | Answers |
|---|---|---|---|
| GET | /groups | All groups | 200 |
| GET | /groups/:id | One group | 200, 404 |
| POST | /groups | Create a group. Needs `name` and `amount` above 0 | 201, 400 |
| DELETE | /groups/:id | Delete a group, its members and contributions | 204, 404 |
| GET | /members?groupId=1 | Members, all or for one group | 200 |
| POST | /members | Add a member. Needs `groupId` and `name` | 201, 400, 404 |
| PATCH | /members/:id | Set `status` to `paid` or `pending` | 200, 400, 404 |
| DELETE | /members/:id | Remove a member | 204, 404 |
| GET | /contributions?groupId=1 | Contributions, all or for one group | 200 |
| POST | /contributions | Record one. Needs `memberId` and `amount` above 0 | 201, 400, 404 |

## Run it

`npm install`, then `npm run dev`. In a second terminal, `npm run smoke` calls every route and checks the answers.

## Folders

```
server.js        sets up and mounts, nothing else
routes/          which path runs which functions
controllers/     what each route does
middleware/      steps shared by routes
data/            the groups, members and contributions
scripts/         the smoke test
```

## Middleware, in the order it runs

| Name | What it does |
|---|---|
| `logger` | Prints the method and path of every request |
| `validateGroup` | Stops a new group with no name or an amount of 0 or less (400) |
| `findGroup` | Finds the group in the path and puts it on `req.group` (404 if missing) |
| `validateMember`, `findMember` | The same two jobs for members |
| `validateContribution` | Checks the amount is above 0 (400) and the member exists (404) |
| `notFound` | Answers 404 when no route matched. Second to last |
| `errorHandler` | Turns any error into a JSON answer. Always last |
