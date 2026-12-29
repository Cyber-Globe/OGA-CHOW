# Oga Chow Backend

A Node.js REST API for user registration and login, built with Express and MongoDB/Mongoose. Passwords are hashed with bcrypt before being stored.

## Tech stack

- Node.js
- Express
- MongoDB
- Mongoose
- bcrypt
- dotenv

## Prerequisites

- Node.js and npm
- MongoDB running locally or a MongoDB connection URI

## Installation

1. Clone or download the project.
2. Open a terminal in the project directory.
3. Install dependencies:

```powershell
npm install
```

4. Create a `.env` file in the project root:

```env
MONGO_URI=mongodb://localhost:27017/ogaChow_db
PORT=4050
```

Replace `MONGO_URI` with your MongoDB connection string when needed.

## Running the project

The application entry point is `app.js`, so run:

```powershell
node app.js
```

For development with automatic restarts:

```powershell
npx nodemon app.js
```

The server will run at `http://localhost:4050` unless a different `PORT` is set.

> Note: the `npm start` and `npm run dev` scripts currently reference `server.js`, but the entry file in this project is named `app.js`. Use the commands above or update the scripts in `package.json` to use `app.js`.

## API endpoints

Base URL:

```text
http://localhost:4050/api/users
```

### Create a user

```http
POST /api/users/create
Content-Type: application/json
```

Request body:

```json
{
  "username": "kelvin",
  "email": "kelvin@example.com",
  "password": "password123",
  "phone": "08012345678",
  "gender": "male"
}
```

Successful response:

```json
{
  "message": "User created successfully"
}
```

### Login

```http
POST /api/users/login
Content-Type: application/json
```

Request body:

```json
{
  "email": "kelvin@example.com",
  "password": "password123"
}
```

Successful response:

```json
{
  "message": "Login successful"
}
```

## Project structure

```text
Controller/   API request handlers
Model/        Mongoose models
Routes/       Express routes
config/       Database and service configuration
app.js        Express application entry point
.env          Environment variables
package.json  Dependencies and npm scripts
```

## Security note

Do not commit `.env` or real database credentials to source control. The repository should include a `.env.example` containing placeholder values instead.
