import { NextRequest } from 'next/server'
import { updateMessage, deleteMessage } from '@/lib/messages'
import { getSessionUser } from '@/lib/auth'

export async function PUT(request: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  if (!(await getSessionUser())) {
    return Response.json({ error: 'Unauthorized' }, { status: 401 })
  }
  const { id } = await params
  const body = await request.json()
  const { name, message } = body
  if (!name || !message) {
    return Response.json({ error: 'Name and message are required' }, { status: 400 })
  }
  const updated = await updateMessage(id, name, message)
  if (!updated) {
    return Response.json({ error: 'Message not found' }, { status: 404 })
  }
  return Response.json(updated)
}

export async function DELETE(request: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  if (!(await getSessionUser())) {
    return Response.json({ error: 'Unauthorized' }, { status: 401 })
  }
  const { id } = await params
  const deleted = await deleteMessage(id)
  if (!deleted) {
    return Response.json({ error: 'Message not found' }, { status: 404 })
  }
  return Response.json({ success: true })
}
