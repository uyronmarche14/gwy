import fs from 'fs/promises'
import path from 'path'

const GALLERY_FILE = path.join(process.cwd(), 'data', 'gallery.json')

export type GalleryPhoto = {
  url: string
  message: string
}

export type GalleryData = {
  covers: string[]
  coverMessage?: string
  favoriteMessage?: string
  video: string
  photos: GalleryPhoto[] | string[]
}

export type Gallery = Record<string, GalleryData>

export async function getGalleryForUser(username: string): Promise<GalleryData | null> {
  try {
    const raw = await fs.readFile(GALLERY_FILE, 'utf-8')
    const gallery: Gallery = JSON.parse(raw)
    return gallery[username.toLowerCase()] || null
  } catch {
    return null
  }
}
