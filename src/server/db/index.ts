import { drizzle as localDrizzle } from "drizzle-orm/node-postgres";
import { drizzle as vercelDrizzle } from "drizzle-orm/vercel-postgres";
import { sql } from "@vercel/postgres";
import { Pool } from "pg";
import * as schema from "./schema";

const connectionString = process.env.POSTGRES_URL;
const local =
  connectionString &&
  ["localhost", "127.0.0.1", "[::1]"].includes(
    new URL(connectionString).hostname,
  );

// Keep a single TCP pool through Next's development reloads.
const dev = globalThis as typeof globalThis & { auroraPool?: Pool };
export const db = local
  ? localDrizzle((dev.auroraPool ??= new Pool({ connectionString })), {
      schema,
    })
  : vercelDrizzle(sql, { schema });
