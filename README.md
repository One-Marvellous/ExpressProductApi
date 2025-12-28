**Overview**

- **Project**: TS Academy assignment — backend for managing products (CRUD).
- **Purpose**: A minimal Express-based API that stores product objects in-memory and demonstrates creating, reading, updating, and deleting products.

**Files**

- [src/index.js](src/index.js) — main Express app and in-memory `products` array.
- [.gitignore](.gitignore) — repository ignores.
- [package.json](package.json) — scripts and dependencies.

**How to run (local development)**

- Install dependencies:

```bash
npm install
```

- Start in development mode (auto-restart on change):

```bash
npm run dev
```

- Start production (plain Node):

```bash
npm start
```

- The server listens on `PORT` env var or `3000` by default. Example open: `http://localhost:3000`.

- Environment: copy `.env.example` to `.env` at the project root and fill in any required credentials (for example `PORT`, `DATABASE_URL`, `JWT_SECRET`).
- Example file: `.env.example` (root) shows the variables expected by the app.

**Available scripts**

- `start`: Runs `node ./src/index.js`.
- `dev`: Runs `nodemon ./src/index.js` for development.

**Dependencies**

- Production:
  - `express` ^5.2.1
- Dev:
  - `nodemon` ^3.1.11

**Notes**

- This repository currently keeps products in memory; data will reset on restart.

**Contact**

- This README was generated as part of the TS Academy assignment solution for a product-management backend.
