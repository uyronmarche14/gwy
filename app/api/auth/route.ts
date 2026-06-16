import { NextRequest } from 'next/server'
import { validateUser, setSessionCookie, clearSessionCookie, getSessionUser } from '@/lib/auth'

export async function POST(request: NextRequest) {
  const body = await request.json()
  const { username, password } = body

  if (!username || !password) {
    return Response.json({ error: 'Username and password required' }, { status: 400 })
  }

  const user = await validateUser(username, password)
  if (user) {
    await setSessionCookie(user.name)
    return Response.json({ success: true, name: user.name })
  }

  return Response.json({ error: 'Invalid credentials' }, { status: 401 })
}

export async function DELETE() {
  await clearSessionCookie()
  return Response.json({ success: true })
}

export async function GET() {
  const user = await getSessionUser()
  if (!user) {
    return Response.json({ authenticated: false }, { status: 401 })
  }
  return Response.json({ authenticated: true, name: user.name })
}
