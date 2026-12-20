import dotenv from 'dotenv';
import { z } from 'zod';

// Load variables from server/.env into process.env (local development).
// In production (Render) there is no .env file: the platform injects the
// variables directly, and dotenv quietly does nothing.
// dotenv never overwrites a variable that is already set, so real
// environment variables always win over the file.
dotenv.config({ quiet: true });

// Describes every environment variable the server needs.
// Environment variables are always strings, so numbers are coerced.
const envSchema = z.object({
  NODE_ENV: z.enum(['development', 'test', 'production']).default('development'),

  PORT: z.coerce.number().int().min(1).max(65535).default(5000),

  // Frontend address, used later to configure CORS.
  // The trailing slash is removed because CORS origins must not end with "/".
  CLIENT_URL: z
    .string()
    .url('must be a valid URL, for example http://localhost:5173')
    .transform((value) => value.replace(/\/+$/, '')),
});

const result = envSchema.safeParse(process.env);

// Fail fast: refuse to start with a bad configuration.
// Only variable names and problems are printed, never the values,
// because later variables will be secrets.
if (!result.success) {
  console.error('\nInvalid or missing environment variables:\n');
  for (const issue of result.error.issues) {
    console.error(`  - ${issue.path.join('.')}: ${issue.message}`);
  }
  console.error('\nFix them in server/.env (see server/.env.example), then restart.\n');
  process.exit(1);
}

// The one place the rest of the app reads configuration from.
export const env = Object.freeze({
  ...result.data,
  isProduction: result.data.NODE_ENV === 'production',
});