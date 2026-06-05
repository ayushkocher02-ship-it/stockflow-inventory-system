# Inventory & Order Management System

A full-stack application for managing products, customers, orders, and inventory tracking with business-rule enforcement.

## Features

- **Products**: CRUD with unique SKU validation
- **Customers**: CRUD with unique email validation
- **Orders**: Place orders with automatic stock reduction
- **Inventory**: Real-time stock tracking with low-stock indicators
- **Business Rules**:
  - Product SKUs must be unique
  - Customer emails must be unique
  - Orders rejected when stock is insufficient
  - Stock automatically reduced on successful order placement

## Tech Stack

| Layer      | Technology              |
|------------|-------------------------|
| Backend    | Python, FastAPI, SQLAlchemy |
| Frontend   | React, Vite             |
| Database   | PostgreSQL 16           |
| Containers | Docker, Docker Compose  |

## Project Structure

```
inventory-order-management/
├── backend/          # FastAPI REST API
├── frontend/         # React SPA
├── docker-compose.yml
├── render.yaml       # Render.com deployment blueprint
└── .env.example      # Environment variable template
```

## Quick Start (Docker)

1. **Clone and configure**

   ```bash
   git clone <your-repo-url>
   cd inventory-order-management
   cp .env.example .env
   ```

2. **Start all services**

   ```bash
   docker compose up --build
   ```

3. **Access the application**

   | Service   | URL                        |
   |-----------|----------------------------|
   | Frontend  | http://localhost:3000      |
   | Backend   | http://localhost:8000      |
   | API Docs  | http://localhost:8000/docs |
   | Database  | localhost:5432             |

4. **Seed demo data** (optional)

   ```bash
   docker compose exec backend python -m app.seed
   ```

## Local Development (without Docker)

### Backend

```bash
cd backend
python -m venv .venv
source .venv/bin/activate   # Windows: .venv\Scripts\activate
pip install -r requirements.txt

# Set DATABASE_URL to your PostgreSQL instance
export DATABASE_URL=postgresql://inventory_user:inventory_pass@localhost:5432/inventory_db

uvicorn app.main:app --reload --port 8000
```

### Frontend

```bash
cd frontend
npm install
VITE_API_URL=http://localhost:8000 npm run dev
```

Open http://localhost:5173

## API Endpoints

| Method | Endpoint            | Description              |
|--------|---------------------|--------------------------|
| GET    | `/api/health`       | Health check             |
| GET    | `/api/products`     | List products            |
| POST   | `/api/products`     | Create product           |
| PUT    | `/api/products/{id}`| Update product           |
| DELETE | `/api/products/{id}`| Delete product           |
| GET    | `/api/customers`    | List customers           |
| POST   | `/api/customers`    | Create customer          |
| GET    | `/api/orders`       | List orders              |
| POST   | `/api/orders`       | Place order (validates stock) |
| GET    | `/api/inventory`    | Inventory summary        |

## Environment Variables

Copy `.env.example` to `.env` and adjust as needed:

| Variable           | Description                          | Default              |
|--------------------|--------------------------------------|----------------------|
| `POSTGRES_USER`    | Database username                    | `inventory_user`     |
| `POSTGRES_PASSWORD`| Database password                    | `inventory_pass`     |
| `POSTGRES_DB`      | Database name                        | `inventory_db`       |
| `DATABASE_URL`     | Full PostgreSQL connection string    | (see .env.example)   |
| `CORS_ORIGINS`     | Comma-separated allowed origins      | localhost URLs       |
| `VITE_API_URL`     | Backend URL for frontend build       | `http://localhost:8000` |

## Deployment (Free Hosting)

### 1. GitHub Repository

```bash
git init
git add .
git commit -m "Initial commit: Inventory & Order Management System"
git branch -M main
git remote add origin https://github.com/<username>/inventory-order-management.git
git push -u origin main
```

**GitHub Repository:** `https://github.com/<username>/inventory-order-management`

### 2. Docker Hub Images

Push images manually or via GitHub Actions (`.github/workflows/docker-publish.yml`):

1. Create a [Docker Hub](https://hub.docker.com) account
2. Add GitHub secrets: `DOCKERHUB_USERNAME`, `DOCKERHUB_TOKEN`
3. Set GitHub variable: `VITE_API_URL` to your deployed backend URL
4. Push to `main` — workflow builds and publishes images

**Docker Images:**
- `docker.io/<username>/inventory-order-backend:latest`
- `docker.io/<username>/inventory-order-frontend:latest`

### 3. Deploy Backend (Render — free tier)

1. Go to [render.com](https://render.com) → **New** → **Blueprint**
2. Connect your GitHub repo (uses `render.yaml`)
3. Set `CORS_ORIGINS` to your frontend URL (e.g. `https://inventory-frontend.onrender.com`)
4. Deploy — note the backend URL: `https://inventory-api.onrender.com`

### 4. Deploy Frontend

**Option A — Render (Docker):**
- Set `VITE_API_URL` to your backend URL before build
- Redeploy the frontend service

**Option B — Vercel (recommended for SPA):**
1. Import repo at [vercel.com](https://vercel.com)
2. Set root directory to `frontend`
3. Add env var: `VITE_API_URL=https://<your-backend-url>`
4. Deploy

**Option C — Netlify:**
1. Import repo at [netlify.com](https://netlify.com)
2. Build command: `npm run build`
3. Publish directory: `dist`
4. Env: `VITE_API_URL=https://<your-backend-url>`

### 5. Database (if not using Render PostgreSQL)

Use a free PostgreSQL provider:
- [Neon](https://neon.tech) — free tier
- [Supabase](https://supabase.com) — free tier

Set `DATABASE_URL` on your backend service.

## Submission Checklist

| Item                  | Link / Value                                      |
|-----------------------|---------------------------------------------------|
| GitHub Repository     | `https://github.com/<username>/inventory-order-management` |
| Docker Backend Image  | `docker.io/<username>/inventory-order-backend:latest` |
| Docker Frontend Image | `docker.io/<username>/inventory-order-frontend:latest` |
| Live Frontend URL     | `https://<your-frontend>.vercel.app` (or Render)  |
| Live Backend URL      | `https://<your-backend>.onrender.com`             |
| API Docs              | `https://<your-backend>.onrender.com/docs`        |

## Testing Business Rules

```bash
# Create product with duplicate SKU → 400 error
curl -X POST http://localhost:8000/api/products \
  -H "Content-Type: application/json" \
  -d '{"name":"Test","sku":"WM-001","price":10,"stock_quantity":5}'

# Create customer with duplicate email → 400 error
curl -X POST http://localhost:8000/api/customers \
  -H "Content-Type: application/json" \
  -d '{"name":"Test","email":"alice@example.com"}'

# Order exceeding stock → 400 error
curl -X POST http://localhost:8000/api/orders \
  -H "Content-Type: application/json" \
  -d '{"customer_id":1,"items":[{"product_id":1,"quantity":9999}]}'
```

## License

MIT
