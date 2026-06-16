import fs from 'fs/promises'
import path from 'path'
import crypto from 'crypto'

const DATA_FILE = path.join(process.cwd(), 'data', 'messages.json')

export type Message = {
  id: string
  name: string
  message: string
  date: string
}

export async function getMessages(): Promise<Message[]> {
  try {
    const raw = await fs.readFile(DATA_FILE, 'utf-8')
    return JSON.parse(raw)
  } catch {
    return []
  }
}

export async function addMessage(name: string, message: string): Promise<Message> {
  const messages = await getMessages()
  const newMessage: Message = {
    id: crypto.randomUUID(),
    name,
    message,
    date: new Date().toISOString().split('T')[0],
  }
  messages.push(newMessage)
  await fs.writeFile(DATA_FILE, JSON.stringify(messages, null, 2))
  return newMessage
}

export async function updateMessage(id: string, name: string, message: string): Promise<Message | null> {
  const messages = await getMessages()
  const index = messages.findIndex((m) => m.id === id)
  if (index === -1) return null
  messages[index] = { ...messages[index], name, message }
  await fs.writeFile(DATA_FILE, JSON.stringify(messages, null, 2))
  return messages[index]
}

export async function deleteMessage(id: string): Promise<boolean> {
  const messages = await getMessages()
  const filtered = messages.filter((m) => m.id !== id)
  if (filtered.length === messages.length) return false
  await fs.writeFile(DATA_FILE, JSON.stringify(filtered, null, 2))
  return true
}
