# Experiment 9 — REST API using Express and MongoDB

This implementation follows the practical file's Mongoose schema (`name`, `branch`, `semester`, `cgpa`), MongoDB database `studentDB`, and server port **4000**.

## Run
1. Start MongoDB locally.
2. Run `npm install`.
3. Run `npm start`.
4. Use Postman with base URL `http://localhost:4000`.

| Method | Endpoint | Purpose |
|---|---|---|
| POST | `/students` | Add a student |
| GET | `/students` | Retrieve all students |
| PUT | `/students/:id` | Update a student by MongoDB ID |
| DELETE | `/students/:id` | Delete a student by MongoDB ID |

Example POST JSON:
```json
{
  "name": "Aarav Rastogi",
  "branch": "CSE-DS",
  "semester": 3,
  "cgpa": 8.5
}
```
The response to POST includes the MongoDB `_id`; use that value in PUT and DELETE URLs.
