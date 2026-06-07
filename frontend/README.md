# CodeAtlas Frontend

Software Service Registry and Architecture Management Platform — frontend UI.

A modern React SPA for managing and visualizing software services, their dependencies, API endpoints, versions, and team ownership.

## Features

- Modern SaaS-style UI with sidebar navigation and top navbar
- User authentication (login/register)
- Role-based UI (admin, developer, viewer)
- Dashboard with service statistics and recent updates
- Service catalog with search, filter, and sort
- Service detail view with:
  - Overview and metadata
  - API endpoints table
  - Dependency graph view
  - Version history timeline
- Create and edit service forms
- Admin user management panel

## Tech Stack

- **Framework:** React 18
- **Bundler:** Vite
- **Routing:** react-router-dom v6
- **HTTP Client:** Axios
- **Styling:** Custom CSS with design system variables

## Folder Structure

```
src/
├── api/              # Axios instance with JWT interceptor
├── components/       # Reusable components (Layout, Sidebar, Navbar, StatusBadge, etc.)
├── context/          # AuthContext for global auth state
├── pages/            # Page components (Login, Register, Dashboard, Services, etc.)
├── App.jsx           # Root component with route definitions
├── App.css           # Full design system
└── main.jsx          # Entry point
```

## Setup

### Prerequisites

- Node.js 18+
- Backend API running on `http://localhost:5000`

### Installation

```bash
cd ASSESSMENT
npm install
```

### Development

```bash
npm run dev
```

Starts on `http://localhost:3000`. The Vite dev server proxies `/api` requests to `http://localhost:5000`.

### Production Build

```bash
npm run build
npm run preview
```

## Pages

| Path              | Page             | Access               |
|-------------------|------------------|----------------------|
| /login            | Login            | Public               |
| /register         | Register         | Public               |
| /dashboard        | Dashboard        | Authenticated        |
| /services         | Service Catalog  | Authenticated        |
| /services/new     | Create Service   | Admin, Developer     |
| /services/:id     | Service Detail   | Authenticated        |
| /services/:id/edit| Edit Service     | Admin, Developer     |
| /admin/users      | User Management  | Admin                |

## Design

- **Sidebar:** Dark navy slate (#1e293b) with blue active states
- **Content:** Light gray background (#f1f5f9) with white cards
- **Primary actions:** Blue indigo (#3b82f6)
- **Status colors:** Green (active), Purple (in-development), Orange (maintenance), Red (deprecated)
- **Typography:** Inter font family, clean spacing
- **Responsive:** Adapts to tablet and mobile screens

## API Connection

The frontend connects to the backend via Axios with automatic JWT injection and 401 redirect handling. Configure the API base in `src/api/axios.js`.
