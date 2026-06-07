# CodeAtlas API

Software Service Registry and Architecture Management Platform — backend API.

A Node.js + Express + MySQL REST API for documenting, organizing, and understanding software services, APIs, ownership, dependencies, versions, and documentation.

## Features

- User registration and login with JWT authentication
- Role-based access control (admin, developer, viewer)
- Full CRUD for software services
- Service dependency management
- API endpoint management per service
- Version history tracking on service updates
- Centralized error handling and request validation
- Swagger API documentation
- Secure with bcrypt, JWT, CORS, and input validation

## Tech Stack

- **Runtime:** Node.js
- **Framework:** Express.js
- **Database:** MySQL with mysql2/promise
- **Auth:** bcryptjs, jsonwebtoken
- **Validation:** express-validator
- **Docs:** swagger-jsdoc, swagger-ui-express
- **Other:** cors, dotenv, nodemon

## Folder Structure

```
src/
├── config/          # Database config
├── controllers/     # Route handlers (auth, service, user)
├── middleware/       # Auth, role, error, validation middleware
├── models/          # Database models (user, service, dependency, endpoint, version)
├── routes/          # Express route definitions (v1)
├── validators/      # Request validation rules
├── utils/           # Helper utilities (token gen, response handler)
├── docs/            # Swagger configuration
├── server.js        # Entry point
├── seed.js          # Database seeder with demo data
database/
└── schema.sql       # Full database schema
```

## Setup

### Prerequisites

- Node.js 18+
- MySQL 8+

### Installation

```bash
git clone <repo-url>
cd github-profile-analyzer-api
npm install
```

### Environment Variables

Create a `.env` file:

```
PORT=5000
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=your_password
DB_NAME=codeatlas_db
JWT_SECRET=your_jwt_secret_key
JWT_EXPIRES_IN=7d
```

### Database Setup

Option 1 — Run the schema file:

```bash
mysql -u root -p < database/schema.sql
```

Option 2 — Use the seed script (auto-creates tables and demo data):

```bash
npm run seed
```

### Start Server

```bash
npm run dev    # Development with nodemon
npm start      # Production
```

## API Documentation

Once the server is running, visit:

```
http://localhost:5000/api-docs
```

## API Endpoints

### Auth

| Method | Endpoint                | Auth     | Description              |
|--------|-------------------------|----------|--------------------------|
| POST   | /api/v1/auth/register   | No       | Register new user        |
| POST   | /api/v1/auth/login      | No       | User login               |
| GET    | /api/v1/auth/me         | Bearer   | Get current user profile |

### Services

| Method | Endpoint                              | Auth     | Roles              | Description              |
|--------|---------------------------------------|----------|--------------------|--------------------------|
| GET    | /api/v1/services                      | Bearer   | All                | List services (filtered) |
| GET    | /api/v1/services/stats                | Bearer   | All                | Dashboard statistics     |
| GET    | /api/v1/services/teams                | Bearer   | All                | List unique teams        |
| GET    | /api/v1/services/:id                  | Bearer   | All                | Get service details      |
| POST   | /api/v1/services                      | Bearer   | Admin, Developer   | Create service           |
| PUT    | /api/v1/services/:id                  | Bearer   | Owner/Admin        | Update service           |
| DELETE | /api/v1/services/:id                  | Bearer   | Admin              | Delete service           |
| POST   | /api/v1/services/:id/dependencies     | Bearer   | Admin, Developer   | Add dependency           |
| DELETE | /api/v1/services/:id/dependencies/:did| Bearer   | Admin, Developer   | Remove dependency        |
| POST   | /api/v1/services/:id/endpoints        | Bearer   | Admin, Developer   | Add API endpoint         |
| DELETE | /api/v1/services/:id/endpoints/:eid   | Bearer   | Admin, Developer   | Remove API endpoint      |

### Users (Admin only)

| Method | Endpoint                 | Auth     | Description            |
|--------|--------------------------|----------|------------------------|
| GET    | /api/v1/users            | Bearer   | List all users         |
| GET    | /api/v1/users/:id        | Bearer   | Get user by ID         |
| PUT    | /api/v1/users/:id/role   | Bearer   | Update user role       |
| DELETE | /api/v1/users/:id        | Bearer   | Delete user            |

## Demo Credentials

| Role      | Email                  | Password    |
|-----------|------------------------|-------------|
| Admin     | admin@codeatlas.io     | admin123    |
| Developer | dev@codeatlas.io       | dev123      |
| Viewer    | viewer@codeatlas.io    | viewer123   |

## Scalability

CodeAtlas API is designed for scalability:

- **Modular backend structure** — clear separation of concerns (routes, controllers, models, middleware)
- **API versioning** — all routes under `/api/v1/` for future version iteration
- **Role-based access control** — fine-grained permissions at the endpoint level
- **Database indexing** — schemas designed with indexes on foreign keys and frequently queried columns
- **Caching** — Redis can be added as a caching layer for frequently accessed data
- **Load balancing** — stateless JWT auth enables horizontal scaling behind a load balancer
- **Containerization** — Docker support for consistent deployments
- **Microservice separation** — each domain (auth, services, users) can be extracted into independent microservices
