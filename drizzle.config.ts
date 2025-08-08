import { config } from "dotenv";
import { defineConfig } from "drizzle-kit";

// Load environment variables from .env.local and .env files
config({ path: ".env.local" });
config({ path: ".env" });

export default defineConfig({
  schema: "./db/schema.ts",
  out: "./migrations",
  dialect: "postgresql",
  dbCredentials: {
    url: process.env.DATABASE_URL!,
  },
});
