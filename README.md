# Personal Portfolio Management System

**Name:** Sanzhar Kadyrov

**Group:** SE-2514

## Objective
A backend API for managing portfolio profiles, built with Node.js and Express. The code follows MVC, and there is no frontend: every endpoint is tested in Postman.

## Step 1. Project setup
I created the project with `npm init -y` and installed Express with `npm install express`.

![Setup](screenshots/setup.png)

## Step 2. MVC structure
- `models/profileModel.js` stores the profiles in an array and works with the data
- `controllers/profileController.js` handles requests and sends responses
- `routes/profileRoutes.js` connects endpoints to controller functions
- `middleware/` contains the request logger and field validation
- `app.js` connects everything and starts the server

![Structure](screenshots/structure.png)

## Step 3. Express server
The server runs on port 3000 and parses JSON with `express.json()`. The logger prints every request to the terminal.

![Server](screenshots/server.png)

## Step 4. API endpoints

| Method | Endpoint | Description | Success |
|---|---|---|---|
| GET | /api/profiles | Get all profiles | 200 |
| GET | /api/profiles/:id | Get one profile | 200 |
| POST | /api/profiles | Create a profile | 201 |
| PUT | /api/profiles/:id | Update a profile | 200 |
| DELETE | /api/profiles/:id | Delete a profile | 200 |

Request body for POST and PUT (all fields are required):

```json
{
  "name": "Bakytzhan",
  "email": "bakytzhan@example.com",
  "title": "Data Analyst",
  "bio": "Works with Python and SQL"
}
```

## Step 5. Middleware and error handling
- `validateProfile` checks the required fields before POST and PUT
- 400: missing fields, wrong email, invalid ID or broken JSON
- 404: profile or route does not exist
- 500: unexpected server error

The error handler is in `app.js`, and all errors are returned as JSON.

## Step 6. Postman testing

### Get all profiles: 200
![Get all](screenshots/get-all.png)

### Get one profile: 200
![Get one](screenshots/get-one.png)

### Profile not found: 404
![Get 404](screenshots/get-404.png)

### Invalid ID: 400
![Get 400](screenshots/get-400.png)

### Create a profile: 201
![Post 201](screenshots/post-201.png)

### Create with an empty name: 400
![Post 400](screenshots/post-400.png)

### Broken JSON: 400
![Bad JSON](screenshots/post-bad-json.png)

### Update a profile: 200
![Put 200](screenshots/put-200.png)

### Update a missing profile: 404
![Put 404](screenshots/put-404.png)

### Delete a profile: 200
![Delete 200](screenshots/delete-200.png)

### Delete the same profile again: 404
![Delete 404](screenshots/delete-404.png)

### Unknown route: 404
![Route 404](screenshots/route-404.png)

## How to run
```
npm install
node app.js
```
The API is available at http://localhost:3000/api/profiles

## Summary
In this assignment I split an Express app into models, controllers and routes instead of keeping everything in one file. At first I ran `npm init` in the wrong folder and had to set the project up again. My first POST request returned 400 because I sent it without a body, which also showed me that the validation works. The data is stored in memory, so it resets when the server restarts.