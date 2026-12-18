# Multi-tenant project management

A foundation for a multi-tenant project management application built with Next.js,
TypeScript, Prisma, and PostgreSQL.

## Local setup

1. Install dependencies:

   ```sh
   npm install
   ```

2. Copy the environment template:

   ```sh
   cp .env.example .env
   ```

3. Update `DATABASE_URL` in `.env` for your PostgreSQL instance.

4. Generate the Prisma client and create the database schema:

   ```sh
   npm run db:generate
   npm run db:migrate
   ```

5. Start the development server:

   ```sh
   npm run dev
   ```

Open http://localhost:3000.

## Included foundation

- Next.js App Router with TypeScript and ESLint
- PostgreSQL configuration through Prisma
- Initial organization, membership, project, and task data models
- Tenant-scoped organization and project relationships

Database credentials and `.env` files are intentionally not committed.
