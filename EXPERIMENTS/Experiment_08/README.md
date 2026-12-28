# Experiment 8 — Mongoose Student CRUD

The practical file shows an Express + Mongoose server on port **5001** with routes to list, view, add, update, and delete students. It also states the MongoDB exercise: insert five student records, find students older than 20, update an age using `$set`, and delete one student.

## Run the API
1. Start MongoDB locally.
2. Run `npm install`.
3. Run `npm start` and open/test `http://localhost:5001/students`.
4. Use Postman for POST, PUT, and DELETE routes.

## Run the direct CRUD exercise
In another terminal, run `npm run crud`. This inserts five records in `studentDB.students`, finds records with age greater than 20, updates one student's age using `$set`, and deletes one student. It uses the fields `name`, `age`, and `course` shown in the practical file's Mongoose schema.

Sample POST body: `{ "name": "Aarav", "age": 21, "course": "B.Tech CSE" }`.
