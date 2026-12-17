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
