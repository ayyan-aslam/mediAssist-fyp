import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { loadConfig } from '@mediassist/common';
import { z } from 'zod';

// Relative file paths in .env are relative to the repo root, where .env lives.
const repoRoot = fileURLToPath(new URL('../../../', import.meta.url));

// 32 random bytes in base64, as made by the command in the README.
const base64Key32 = z
  .base64()
  .transform((value) => Buffer.from(value, 'base64'))
  .refine((key) => key.length === 32, 'must be 32 bytes in base64');

const envSchema = z.object({
  AUTH_DATABASE_URL: z.url(),
  AUTH_SERVICE_PORT: z.coerce.number().int().positive().default(3001),
  LOG_LEVEL: z.enum(['fatal', 'error', 'warn', 'info', 'debug', 'trace', 'silent']).default('info'),
  JWT_SECRET: z.string().min(32, 'must be at least 32 characters'),
  CNIC_ENCRYPTION_KEY: base64Key32,
  CNIC_HASH_KEY: base64Key32,
  RABBITMQ_URL: z.url({ protocol: /^amqps?$/ }),
  FIREBASE_PROJECT_ID: z.string().min(1),
  FIREBASE_SERVICE_ACCOUNT_PATH: z
    .string()
    .min(1)
    .transform((value) => path.resolve(repoRoot, value)),
  // Forgot-password email over Gmail SMTP (the same settings as the Notification Service). Optional:
  // without them the web app sends the reset email through Firebase instead.
  SMTP_HOST: z.string().min(1).optional(),
  SMTP_PORT: z.coerce.number().int().positive().optional(),
  SMTP_SECURE: z.stringbool().optional(),
  SMTP_USER: z.string().min(1).optional(),
  SMTP_PASS: z.string().min(1).optional(),
  SMTP_FROM: z.string().min(1).optional(),
  // The web app's address, used in the links inside emails.
  APP_URL: z.url().default('http://localhost:3000'),
});

export const config = loadConfig(envSchema);
