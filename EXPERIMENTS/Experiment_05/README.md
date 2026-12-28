# Experiment 5 — GET, POST, PUT and DELETE using Node.js HTTP

Run `node index.js`. The server runs on http://localhost:3000 and exposes the `/data` route.

Test with Postman:
- GET `http://localhost:3000/data`
- POST `http://localhost:3000/data` — send raw text in the request body
- PUT `http://localhost:3000/data` — send replacement raw text
- DELETE `http://localhost:3000/data`

The value is held in memory and resets to `Hello World` when the server restarts.
