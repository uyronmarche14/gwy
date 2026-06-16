import { NextRequest } from 'next/server'
import { getMessages, addMessage } from '@/lib/messages'
import { getSessionUser } from '@/lib/auth'

export async function GET() {
  const messages = await getMessages()
  return Response.json(messages)
}

export async function POST(request: NextRequest) {
  if (!(await getSessionUser())) {
    return Response.json({ error: 'Unauthorized' }, { status: 401 })
  }
  const body = await request.json()
  const { name, message } = body
  if (!name || !message) {
    return Response.json({ error: 'Name and message are required' }, { status: 400 })
  }
  const newMessage = await addMessage(name, message)
  return Response.json(newMessage, { status: 201 })
}
