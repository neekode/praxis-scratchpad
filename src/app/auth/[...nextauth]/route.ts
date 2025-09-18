/**
 * API route for Auth.js.
 *
 * Purpose:
 * - Exposes NextAuth handlers for login/logout/callback.
 * - Required by Auth.js, must live at /api/auth/[...nextauth].
 *
 * Learning:
 * - `handlers.GET` and `handlers.POST` are created from lib/auth.ts
 * - All OAuth/email flows bounce through here.
 */

// src/app/api/auth/[...nextauth]/route.ts
import NextAuth from "next-auth"
import authOptions from "@/lib/auth"

const handler = NextAuth(authOptions)
export { handler as GET, handler as POST }

