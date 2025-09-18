/**
 * lib/prisma.ts
 *
 * Purpose:
 * - Provide a singleton instance of PrismaClient.
 * - Avoids creating a new DB connection on every hot reload in dev.
 *
 * Learning:
 * - PrismaClient is the type-safe query builder auto-generated from schema.prisma.
 * - `globalThis` trick ensures only one instance is alive.
 * - In prod, multiple instances are fine (serverless functions spin up briefly).
 */

import { PrismaClient } from "@prisma/client"

// Attach Prisma client to globalThis in dev to prevent re-instantiating
const globalForPrisma = globalThis as unknown as { prisma?: PrismaClient }

export const prisma =
    globalForPrisma.prisma ??
    new PrismaClient({
      // log: ["query"], // uncomment for debugging raw SQL
    })

if (process.env.NODE_ENV !== "production") globalForPrisma.prisma = prisma
