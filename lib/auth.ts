import { cookies } from 'next/headers'
import crypto from 'crypto'
import fs from 'fs/promises'
import path from 'path'

const SESSION_COOKIE = 'grad_session'
const SECRET = 'grad-2026-secret'

export type User = {
  name: string
  password: string
  message: string
}

const USERS_FILE = path.join(process.cwd(), 'data', 'users.json')

async function getUsers(): Promise<User[]> {
  try {
    const raw = await fs.readFile(USERS_FILE, 'utf-8')
    return JSON.parse(raw)
  } catch {
    return []
  }
}

function createToken(username: string): string {
  const timestamp = Date.now().toString()
  const payload = `${username}:${timestamp}:${SECRET}`
  const hash = crypto.createHash('sha256').update(payload).digest('hex')
  return `${username}:${timestamp}:${hash}`
}

function verifyAndGetUser(token: string): string | null {
  const parts = token.split(':')
  const username = parts[0]
  const timestamp = parts[1]
  const hash = parts.slice(2).join(':')
  if (!username || !timestamp || !hash) return null
  const payload = `${username}:${timestamp}:${SECRET}`
  const expectedHash = crypto.createHash('sha256').update(payload).digest('hex')
  if (hash !== expectedHash) return null
  const age = Date.now() - Number(timestamp)
  if (age > 24 * 60 * 60 * 1000) return null
  return username
}

export async function validateUser(username: string, password: string): Promise<User | null> {
  const users = await getUsers()
  const user = users.find((u) => u.name.toLowerCase() === username.toLowerCase())
  if (!user || user.password !== password) return null
  return user
}

export async function setSessionCookie(username: string): Promise<void> {
  const cookieStore = await cookies()
  const token = createToken(username)
  cookieStore.set(SESSION_COOKIE, token, {
    httpOnly: true,
    secure: false,
    sameSite: 'lax',
    path: '/',
    maxAge: 60 * 60 * 24,
  })
}

export async function clearSessionCookie(): Promise<void> {
  const cookieStore = await cookies()
  cookieStore.delete(SESSION_COOKIE)
}

export async function getSessionUser(): Promise<User | null> {
  const cookieStore = await cookies()
  const token = cookieStore.get(SESSION_COOKIE)?.value
  if (!token) return null
  const username = verifyAndGetUser(token)
  if (!username) return null
  const users = await getUsers()
  return users.find((u) => u.name.toLowerCase() === username.toLowerCase()) || null
}
