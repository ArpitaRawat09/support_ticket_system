# Support Ticket System

A full-stack support ticket management app. Users can register and log in, then create, track, update, and delete their own customer support tickets.

## Features

- Account registration and login with password hashing and JWT authentication in an HttpOnly cookie
- Ticket dashboard with ticket totals grouped by status
- Create tickets with customer details, a description, and a priority
- Filter tickets by status and change a ticket's status
- View ticket details and delete tickets
- Per-user ticket access: authenticated users can only access their own tickets

## Tech stack

- **Frontend:** React, React Router, Vite, Axios
- **Backend:** Node.js, Express
- **Database:** MongoDB with Mongoose
- **Authentication:** JSON Web Tokens, `cookie-parser`, and bcrypt

## Project structure

```text
.
├── backend/
│   ├── server.js
│   └── src/
│       ├── config/          # MongoDB connection
│       ├── controllers/     # Authentication and ticket handlers
│       ├── middlewares/     # Cookie-based JWT authentication middleware
│       ├── models/          # User and ticket schemas
│       ├── routes/          # API routes
│       └── scripts/         # Utility scripts
└── frontend/
    ├── src/
    │   ├── components/      # Shared UI components
    │   ├── context/         # Authentication state
    │   ├── pages/           # Login, registration, dashboard, ticket details
    │   └── service/         # Axios API client
    └── package.json
```

## Requirements

- Node.js and npm
- MongoDB, running locally or available through a MongoDB connection URI

## Getting started

### 1. Configure the backend

Create `backend/.env`:

```env
MONGO_URI=mongodb://127.0.0.1:27017/support_ticket_system
JWT_SECRET=replace_with_a_long_random_secret
JWT_EXPIRES_IN=1d
```

`MONGO_URI` and `JWT_SECRET` are required. `JWT_EXPIRES_IN` is optional and defaults to `1d`. Use a unique, secure value for `JWT_SECRET`; do not commit real credentials or secrets.

Install backend dependencies and start the API:

```bash
cd backend
npm install
npm run dev
```

The API listens on `http://localhost:3000`. Its root endpoint, `http://localhost:3000/`, returns a status message.

### 2. Start the frontend

In another terminal:

```bash
cd frontend
npm install
npm run dev
```

Open the Vite URL shown in the terminal (by default, `http://localhost:5173`). Register an account to begin using the dashboard.

## Application routes

| Route | Access | Description |
| --- | --- | --- |
| `/register` | Public | Create an account |
| `/login` | Public | Sign in |
| `/dashboard` | Authenticated | View and manage tickets |
| `/tickets/:id` | Authenticated | View a ticket's details |
| `/` | Redirect | Redirects to the dashboard |

The backend sends the JWT in an `HttpOnly`, `SameSite=Lax` cookie, so frontend JavaScript cannot read the token. The cookie is marked `Secure` when `NODE_ENV=production`. The frontend stores only the current user's profile in `localStorage`. Logging out calls the API to clear the authentication cookie and removes the saved profile.

## API

The API base path is `http://localhost:3000/api`. The frontend sends requests with credentials enabled. After registration or login, the backend sets the JWT cookie; protected ticket endpoints use this cookie for authentication rather than an `Authorization` header.

### Authentication

| Method | Endpoint | Description |
| --- | --- | --- |
| `POST` | `/auth/register` | Register with `name`, `email`, and `password` |
| `POST` | `/auth/login` | Sign in with `email` and `password` |
| `POST` | `/auth/logout` | Clear the authentication cookie |

Passwords must be at least six characters. Successful registration and login responses include the user's `id`, `name`, and `email`; the JWT is set in the HttpOnly cookie and is not included in the response body.

### Tickets

All ticket endpoints require authentication. Ticket records belong to the authenticated user.

| Method | Endpoint | Description |
| --- | --- | --- |
| `POST` | `/tickets` | Create a ticket |
| `GET` | `/tickets` | List the current user's tickets |
| `GET` | `/tickets/:id` | Get one of the current user's tickets |
| `PUT` | `/tickets/:id` | Update a ticket's `status` |
| `DELETE` | `/tickets/:id` | Delete a ticket |

Ticket creation requires `customerName`, `customerEmail`, `subject`, `description`, and `priority`. Priority must be `Low`, `Medium`, or `High`. A new ticket starts with status `Open`; statuses can be changed to `Open`, `In Progress`, or `Resolved`.

## Development commands

Run these commands from the corresponding directory:

| Directory | Command | Description |
| --- | --- | --- |
| `backend/` | `npm run dev` | Start the API with Nodemon |
| `backend/` | `npm start` | Start the API with Node.js |
| `frontend/` | `npm run dev` | Start the Vite development server |
| `frontend/` | `npm run build` | Create a production frontend build in `frontend/dist/` |
| `frontend/` | `npm run preview` | Preview the production build |
| `frontend/` | `npm run lint` | Run ESLint |

## Local configuration notes

The frontend API client currently targets `http://localhost:3000/api`, the backend listens on port `3000`, and backend CORS allows `http://localhost:5173`. If you change the development host or deploy the app, update these settings in `frontend/src/service/api.js` and `backend/server.js` to match.

The backend package does not currently have an automated test suite configured.
