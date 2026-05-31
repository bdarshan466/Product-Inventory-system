# Product Inventory System

A full-stack product inventory management tool for tracking products, categories, quantities, and soft-deleted items. The backend exposes a REST API backed by MongoDB; the frontend is a React SPA with filtering, pagination, and form validation.

## Tech Stack

| Layer | Technologies |
|-------|--------------|
| Frontend | React 18, Vite 6, TypeScript 5.6, Redux Toolkit, RTK Query, Axios, Formik, Zod, React Router v6, Tailwind CSS 3, Heroicons |
| Backend | Node.js, Express 5, JavaScript (ES modules), Mongoose 8, Joi validation |
| Database | MongoDB (local) |
| Package managers | **npm** (backend) · **Yarn** (frontend) — independent installs, no workspaces |

No authentication — this is an open internal tool.

## Prerequisites

- **Node.js 20+**
- **npm** (included with Node.js) — for the backend
- **Yarn 4** — for the frontend (`corepack enable` then `corepack prepare yarn@stable --activate` if Yarn is not available)
- **MongoDB** running locally
- **MongoDB Compass** (optional) — connect to `mongodb://127.0.0.1:27017` to inspect the `product_inventory` database

## Getting Started

### 1. Clone the repository

```bash
git clone <repository-url>
cd product-inventory-project
```

### 2. Backend setup (npm)

```bash
cd backend
cp .env.example .env    # adjust DB_URL if needed
npm install
npm run seeder          # seeds categories (run once)
npm run dev             # starts on http://localhost:3000
```

### 3. Frontend setup (Yarn) — new terminal

```bash
cd frontend
cp .env.example .env
yarn install
yarn dev                # starts on http://localhost:5173
```

### 4. Open the app

Visit [http://localhost:5173](http://localhost:5173) in your browser.

### 5. (Optional) MongoDB Compass

Connect to `mongodb://127.0.0.1:27017` and open the `product_inventory` database to view `products` and `categories` collections.

## Environment Variables

### Backend (`backend/.env`)

| Variable | Example | Description |
|----------|---------|-------------|
| `DB_URL` | `mongodb://127.0.0.1:27017/product_inventory` | MongoDB connection string |
| `PORT` | `3000` | Optional — defaults to `3000` if not set |

### Frontend (`frontend/.env`)

| Variable | Example | Description |
|----------|---------|-------------|
| `VITE_API_URL` | `http://localhost:3000/api/v1` | Backend API base URL |

## Scripts

### Backend (`backend/`) — use npm

| Command | Description |
|---------|-------------|
| `npm run dev` | Start development server with nodemon |
| `npm run seeder` | Seed default product categories into MongoDB |

Lock file: `package-lock.json`

### Frontend (`frontend/`) — use Yarn

| Command | Description |
|---------|-------------|
| `yarn dev` | Start Vite dev server on port 5173 |
| `yarn build` | Type-check and build for production |
| `yarn preview` | Preview production build locally |
| `yarn lint` | Run ESLint on source files |
| `yarn type-check` | Run TypeScript without emitting |

Lock file: `yarn.lock`

## API Reference

Base URL: `http://localhost:3000/api/v1`

| Method | Path | Auth | Body / Query | Description |
|--------|------|------|--------------|-------------|
| GET | `/` | No | — | Health check — returns `"API is running...."` |
| GET | `/product` | No | `keyword`, `categories`, `page`, `limit`, `sortBy`, `sortOrder` | Paginated product list with filters |
| POST | `/product` | No | `{ name, description?, quantity, category[] }` | Create a product |
| DELETE | `/product/:id` | No | — | Soft-delete product (sets `status` to `Inactive`) |
| GET | `/category` | No | — | List all categories |

### Product list query parameters

- `keyword` — case-insensitive search on product name
- `categories` — comma-separated category ObjectId strings (OR match)
- `page` — page number (default `1`)
- `limit` — items per page (frontend sends `10`; backend Joi default is `1`, service layer defaults to `10` when passed)
- `sortBy` — field to sort by (default `createdAt`)
- `sortOrder` — `asc` or `desc` (default `desc`)

### Product list response shape

```json
{
  "results": [...],
  "page": 1,
  "limit": 10,
  "totalPages": 1,
  "totalResults": 5
}
```

Returns `404` with `{ "message": "No products found" }` when the query matches no active products. The frontend treats this as an empty list.

### Create product request body

```json
{
  "name": "Widget",
  "description": "Optional description",
  "quantity": 10,
  "category": ["6847f3c2a1b2c3d4e5f60001"]
}
```

Note: the backend field is `category` (singular), not `categories`. The frontend maps this automatically.

## MongoDB Schema

### Categories

- `_id` — MongoDB ObjectId (24-char hex string, auto-generated)
- `name` — unique category name

### Products

- `_id` — MongoDB ObjectId
- `name` — unique product name
- `description` — optional text
- `quantity` — number (min 0)
- `category` — array of ObjectId references to Category (at least one required)
- `status` — `Active` or `Inactive` (soft delete)
- `createdAt`, `updatedAt` — timestamps

When products are fetched, Mongoose `.populate('category')` replaces category ObjectIds with full category documents (`_id`, `name`) in API responses.

### Seeded categories

Running `npm run seeder` clears existing categories and inserts:

- Electronics
- Clothing
- Books
- Home Appliances

## Form Validation

**Frontend** — Formik for form state, Zod (via `zod-formik-adapter`) for client-side validation in `frontend/src/validators/product.validator.ts`:

- Name required, max 200 characters
- Description optional, max 1000 characters
- Quantity required, whole number, min 0
- At least one category required

**Backend** — Joi validation in `backend/src/validation/product.validation.js`:

- `name` — required string
- `description` — optional (empty string allowed)
- `quantity` — required number, min 0
- `category` — required array of valid MongoDB ObjectId strings

Duplicate product names are blocked at both layers. Server-side duplicate errors appear as a field-level error on the name input; other errors show in a form-level banner.

## Folder Structure

```
product-inventory-project/
├── README.md
├── .gitignore
├── backend/                    # npm
│   ├── app.js
│   ├── package.json
│   ├── package-lock.json
│   ├── .env.example
│   └── src/
│       ├── controllers/
│       ├── db/
│       ├── middleware/
│       ├── model/
│       ├── routes/
│       ├── seeder/
│       ├── service/
│       └── validation/
└── frontend/                   # Yarn
    ├── package.json
    ├── yarn.lock
    ├── .yarnrc.yml
    ├── tailwind.config.js
    ├── postcss.config.js
    ├── vite.config.ts
    ├── tsconfig.json
    ├── .env.example
    └── src/
        ├── main.tsx
        ├── App.tsx
        ├── types/
        ├── store/
        ├── validators/
        ├── services/
        │   ├── api.ts
        │   └── rtk/
        ├── pages/
        ├── components/
        │   ├── products/
        │   ├── filters/
        │   ├── form/
        │   └── common/
        ├── hooks/
        └── styles/
```

## Frontend ↔ Backend Integration

| Topic | Backend | Frontend |
|-------|---------|----------|
| Package manager | npm | Yarn |
| Dev server port | 3000 | 5173 |
| Product routes | `/api/v1/product` | RTK Query calls `/product` |
| Category routes | `/api/v1/category` | RTK Query calls `/category` |
| Search param | `keyword` | URL uses `search`, mapped to `keyword` in API calls |
| Category filter | `categories` (comma-separated IDs) | Same — stored in URL query params |
| Create body field | `category` | Form uses `categories`, mapped to `category` on POST |
| List response | `{ results, page, limit, totalPages, totalResults }` | Normalized to `{ data, meta }` internally |
| Empty list | HTTP 404 | Handled as empty paginated result |

Ensure `frontend/.env` points to the running backend:

```
VITE_API_URL=http://localhost:3000/api/v1
```
