# Doctor Appointment Management System Backend

REST API for managing patient admissions and doctor appointments with JWT authentication, built with Node.js, Express, and MongoDB (Mongoose).

## Setup

1. Install dependencies:
   ```bash
   npm install
   ```

2. Create a `.env` file based on `.env.example`:
   ```env
   PORT=5000
   MONGO_URI=your_mongodb_connection_string
   JWT_SECRET=your_jwt_secret
   ```

3. Start the server:
   ```bash
   npm run dev
   ```
   Or for production:
   ```bash
   npm start
   ```

## Environment Variables

| Variable | Description | Default |
| --- | --- | --- |
| `PORT` | Port the server listens on | `5000` |
| `MONGO_URI` | MongoDB connection string | - |
| `JWT_SECRET` | Secret key used to sign JWT tokens | - |

## API Endpoints

### Health Check

| Method | Endpoint | Auth | Description |
| --- | --- | --- | --- |
| `GET` | `/` | No | Check if the API is running |

### Authentication

| Method | Endpoint | Auth | Description |
| --- | --- | --- | --- |
| `POST` | `/api/auth/register` | No | Register a new user and return JWT |
| `POST` | `/api/auth/login` | No | Login with email and password |

### Patients

All `/api/patients` routes require `Authorization: Bearer <token>`.

| Method | Endpoint | Auth | Description |
| --- | --- | --- | --- |
| `POST` | `/api/patients` | Yes | Create a patient admission/appointment record |
| `GET` | `/api/patients` | Yes | Get all patient records (`?status=`, `?assignedDoctor=`, `?search=`) |
| `GET` | `/api/patients/:id` | Yes | Get a single patient record by MongoDB `_id` |
| `PUT` | `/api/patients/:id` | Yes | Update patient details, assigned doctor, or discharge status/date |
| `DELETE` | `/api/patients/:id` | Yes | Delete a patient record |
