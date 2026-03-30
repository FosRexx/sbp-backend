# SBP Backend - Getting Started

## Prerequisites

* **Node.js** (v25+ recommended)

    ```bash
    nvm use 25
    ```

* **PostgreSQL** instance (running locally or via Docker) (v18)

    ```bash
    docker run --name db-sbp -e POSTGRES_PASSWORD=postgres -p 5432:5432 -d postgres:18-alpine
    ```

* **npm** (comes with Node.js)

---

## 🛠️ Installation & Setup

Follow these steps in order to initialize the environment and database.

### 1. Install Dependencies

> Recommended to install with dev dependencies, to run **tsx** for DB seeding

```bash
npm install
```

### 2. Configure Environment Variables

Create a `.env` file in the root directory and populate it based on the provided template in `env.example` or as defined below.

```conf
# --- SERVER ---
PORT=8080

# --- DATABASE ---
DATABASE_URL="postgresql://USERNAME:PASSWORD@localhost:5432/sbp"
# If you followed the command in Prerequisites, then
DATABASE_URL="postgresql://postgres:postgres@localhost:5432/sbp"

# --- AUTH & SECURITY ---
ACCESS_TOKEN_EXPIRY_MINUTE=15
REFRESH_TOKEN_EXPIRY_MINUTE=60
SALT=10
SECRET_KEY="your_super_secret_random_string"
```

### 3. Database Initialization

This project uses **Prisma** to manage the schema and migrations.

* **Generate Prisma Client:**

    ```bash
    npm run prisma:gen
    ```

* **Run Migrations:**

    ```bash
    npm run prisma:migrate:deploy
    ```

* **Seed the Database:** Populate the database with initial property data.

    ```bash
    npm run prisma:seed
    ```

---

## Running the Application

### Development Mode

Runs the server with hot-reload via `tsx`.

```bash
npm run dev
```

### Production Build

```bash
npm run build && npm run start
```
