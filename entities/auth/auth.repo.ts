import { and, eq, gt, sql } from 'drizzle-orm'
import { db } from '@entities/db/client'
import { sessions, users } from '@entities/db/schema'

export const getSessionUser = async (sessionId: string) => {
    const [row] = await db
        .select({ id: users.id, username: users.username })
        .from(sessions)
        .innerJoin(users, eq(sessions.userId, users.id))
        .where(and(eq(sessions.id, sessionId), gt(sessions.expiresAt, sql`now()`)))
        .limit(1)
    return row ?? null
}

export const deleteSession = async (sessionId: string) => db.delete(sessions).where(eq(sessions.id, sessionId))
