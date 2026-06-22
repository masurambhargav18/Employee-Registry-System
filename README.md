# Employee Registry System

A full-stack employee management application with complete CRUD functionality, built with React 18 and Node.js/Express.

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Frontend | React 18, React Hooks, Axios |
| Backend | Node.js, Express.js |
| Styling | Custom CSS (design system) |
| API | RESTful (JSON) |
| Dev Tooling | Concurrently, CRA |

## Features

- **Full CRUD** — Create, Read, Update, Delete employee records
- **Live Search** — Filter by name, email, or job title in real time
- **Multi-filter** — Filter by department and employment status simultaneously
- **Stats Dashboard** — Live counts of total, active, on-leave, and inactive employees
- **Form Validation** — Client-side and server-side validation with helpful error messages
- **Toast Notifications** — Non-blocking success/error feedback
- **Responsive Layout** — Works on mobile, tablet, and desktop
- **REST API** — Full backend with 6 endpoints

## Project Structure

```
employee-registry/
├── server.js              # Express REST API
├── package.json           # Backend dependencies
├── .gitignore
├── README.md
└── client/                # React frontend
    ├── public/
    │   └── index.html
    ├── src/
    │   ├── App.js          # Root component + state orchestration
    │   ├── App.css         # Design system + all styles
    │   ├── index.js        # React entry point
    │   ├── components/
    │   │   ├── StatsBar.jsx      # Summary stat cards
    │   │   ├── FilterBar.jsx     # Search + filter controls
    │   │   ├── EmployeeCard.jsx  # Individual employee card
    │   │   ├── EmployeeForm.jsx  # Add/edit modal form
    │   │   ├── ConfirmDelete.jsx # Delete confirmation modal
    │   │   └── Toast.jsx         # Notification component
    │   ├── hooks/
    │   │   └── useEmployees.js   # Custom hook — all data logic
    │   └── services/
    │       └── employeeService.js # Axios API calls
    └── package.json
```

## Getting Started

### Prerequisites
- Node.js v16+
- npm v8+

### Installation

```bash
# 1. Clone the repository
git clone https://github.com/YOUR_USERNAME/employee-registry.git
cd employee-registry

# 2. Install backend dependencies
npm install

# 3. Install frontend dependencies
cd client && npm install && cd ..

# 4. Run both servers together
npm run dev
```

- Frontend: http://localhost:3000
- Backend API: http://localhost:5000

### Available Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Run frontend + backend concurrently |
| `npm start` | Run backend only |
| `npm run build` | Build frontend for production |

## REST API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| `GET` | `/api/employees` | Get all employees (supports `?search=`, `?department=`, `?status=`) |
| `GET` | `/api/employees/:id` | Get a single employee |
| `POST` | `/api/employees` | Create a new employee |
| `PUT` | `/api/employees/:id` | Update an existing employee |
| `DELETE` | `/api/employees/:id` | Delete an employee |
| `GET` | `/api/stats` | Get aggregate stats |

### Example — Create Employee

```bash
curl -X POST http://localhost:5000/api/employees \
  -H "Content-Type: application/json" \
  -d '{
    "firstName": "Priya",
    "lastName": "Sharma",
    "email": "priya@company.com",
    "department": "Engineering",
    "role": "Senior Software Engineer",
    "status": "Active",
    "salary": 1850000
  }'
```

### Example — Search + Filter

```bash
# Search by name
GET /api/employees?search=priya

# Filter by department
GET /api/employees?department=Engineering

# Combine filters
GET /api/employees?department=Engineering&status=Active
```

## Employee Data Model

```json
{
  "id": "uuid-v4",
  "firstName": "string (required)",
  "lastName": "string (required)",
  "email": "string (required, unique)",
  "phone": "string",
  "department": "string (required)",
  "role": "string (required)",
  "status": "Active | On Leave | Inactive",
  "joinDate": "YYYY-MM-DD",
  "salary": "number",
  "avatar": "string (auto-generated initials)"
}
```

## Key Implementation Decisions

- **Custom `useEmployees` hook** — encapsulates all data fetching, filtering, and mutation logic, keeping `App.js` clean
- **Optimistic rendering** — UI re-renders immediately after mutations; stats recalculate on every change
- **Axios interceptors** — centralized error handling in the service layer
- **Component composition** — each modal, card, and form is a self-contained reusable component
- **In-memory store** — the backend uses an array for simplicity; swap for MongoDB/PostgreSQL in production

## Deployment

### Backend (Railway / Render / Heroku)
```bash
# Set env var
PORT=5000

# Start command
node server.js
```

### Frontend (Vercel / Netlify)
```bash
# Build command
cd client && npm run build

# Publish directory
client/build

# Environment variable
REACT_APP_API_URL=https://your-backend-url.com/api
```

## Future Enhancements

- [ ] MongoDB / PostgreSQL database integration
- [ ] JWT authentication and role-based access control
- [ ] Pagination and sorting controls
- [ ] Employee profile photo uploads
- [ ] Department analytics charts
- [ ] Export to CSV / Excel
- [ ] Email notifications on status change
- [ ] Audit log for all changes

## License

MIT
