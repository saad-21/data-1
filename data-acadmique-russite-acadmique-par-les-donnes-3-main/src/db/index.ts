/*
 * This file exposes a lightweight database interface for the application.
 *
 * The original code expected a `db` export from `@/db`, but the project did
 * not include such a module.  Without it, TypeScript will report module
 * resolution errors and the runtime will throw.  To address that, we add
 * a minimal implementation here.  It re‑exports the database schema and
 * provides a stubbed `db` object with the basic methods used throughout
 * the API routes and seed scripts.
 *
 * The stub methods return empty arrays or simple objects to prevent
 * undefined errors.  In a production environment you should replace this
 * implementation with a real Drizzle ORM instance connected to your
 * preferred database (e.g. SQLite, PostgreSQL).
 */

export * from "./schema";

/**
 * A minimal stub of the database client.  It implements the
 * methods that appear in the API routes and seed scripts.  Each method
 * returns an object with further chainable methods (select().from().where()…) and
 * resolves to empty arrays or objects.  This prevents runtime errors
 * if the functions are invoked before replacing the stub with a real
 * database client.
 */
export const db = {
  select: () => ({
    from: () => ({
      where: () => ({
        limit: () => Promise.resolve([]),
      }),
      limit: () => ({
        offset: () => Promise.resolve([]),
      }),
      orderBy: () => ({
        limit: () => ({
          offset: () => Promise.resolve([]),
        }),
      }),
    }),
  }),
  insert: () => ({
    values: () => ({
      returning: () => Promise.resolve([]),
    }),
  }),
  update: () => ({
    set: () => ({
      where: () => ({
        returning: () => Promise.resolve([]),
      }),
    }),
  }),
  delete: () => ({
    where: () => ({
      returning: () => Promise.resolve([]),
    }),
  }),
};