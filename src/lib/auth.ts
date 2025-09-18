/**
 * lib/auth.ts
 *
 * Purpose:
 * - Centralized NextAuth (Auth.js v4) config.
 * - Connects Prisma models (User, Account, Session, VerificationToken) via PrismaAdapter.
 * - Provides passwordless login via EmailProvider (magic links).
 *
 * Learning:
 * - `NextAuthOptions` is the v4 type for configuration.
 * - PrismaAdapter maps NextAuth’s user/session logic to our Prisma schema.
 * - `EmailProvider` sends one-time login links; here, nodemailer "stream transport"
 *   prints emails to the terminal in dev instead of sending them.
 * - Role assignment is enforced in `callbacks.signIn` (DB write).
 * - Role exposure to the client is done in `callbacks.session`.
 * - `NEXTAUTH_SECRET` must be defined in env for production.
 *
 * Decisions:
 * - Users in `ADMIN_WHITELIST` (hardcoded for now) are promoted to ADMIN role on first sign-in.
 * - All other users default to GUEST (from Prisma schema).
 * - Magic link URL is customized with a `?role=admin` query param for demo clarity,
 *   but the actual role update happens securely in `callbacks.signIn`.
 *
 * Next steps (future learning):
 * - Swap SQLite → Postgres in production.
 * - Add OAuth providers (Google, GitHub, Discord, etc.).
 * - Replace hardcoded admin whitelist with an Invite or Org model.
 */

import NextAuth, { type NextAuthOptions } from "next-auth"
import { PrismaAdapter } from "@next-auth/prisma-adapter"
import EmailProvider from "next-auth/providers/email"
import { prisma } from "@/lib/prisma"
import { Role } from "@prisma/client"
import nodemailer from "nodemailer"

// Dev-only mailer: writes email contents to console instead of sending
const devTransport = nodemailer.createTransport({
  streamTransport: true,
  newline: "unix",
  buffer: true
})

// Demo whitelist: any email in this set gets ADMIN role on sign-in
const ADMIN_WHITELIST = new Set<string>([
  "nico.blomgren@gmail.com",
  "admin@praxislaboratories.com"
])

export const authOptions: NextAuthOptions = {
  adapter: PrismaAdapter(prisma),
  providers: [
    EmailProvider({
      async sendVerificationRequest({ identifier, url }) {
        const from = process.env.EMAIL_FROM || "no-reply@example.com"
        const isAdmin = ADMIN_WHITELIST.has(identifier.toLowerCase())
        const finalUrl = isAdmin ? `${url}?role=admin` : url

        const info = await devTransport.sendMail({
          to: identifier,
          from,
          subject: "Your Praxis sign-in link",
          text: `Sign in: ${finalUrl}`,
          html: `<p>Sign in: <a href="${finalUrl}">${finalUrl}</a></p>`
        })

        console.log("\n[Auth] Magic link sent (dev):\n", info.message.toString())
      }
    })
  ],

  // Database sessions (persisted in Session table)
  session: { strategy: "database" },

  callbacks: {

    /**
         * Runs after successful sign-in, before creating the session.
         * Good for:
         * - Promoting users to ADMIN based on whitelist
         * - Blocking sign-in by returning `false`
         */
    async signIn({ user }) {
      try {
        if (!user?.id) return false
        const email = (user.email || "").toLowerCase()

        if (email && ADMIN_WHITELIST.has(email)) {
          await prisma.user.update({
            where: { id: user.id },
            data: { role: Role.ADMIN }
          })
        }

        return true
      } catch (e) {
        console.error("[Auth] signIn callback error:", e)
        return false
      }
    },

    /**
         * Shapes what goes into the session object sent to the client.
         * Here we expose `role` on `session.user.role`.
         */
    async session({ session, user }) {
      if (session.user) {
        (session.user as any).role = (user as any).role
      }
      return session
    }
  }
}

export default authOptions
