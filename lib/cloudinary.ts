import { v2 as cloudinary } from 'cloudinary'

cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME || '',
  api_key: process.env.CLOUDINARY_API_KEY || '',
  api_secret: process.env.CLOUDINARY_API_SECRET || '',
})

export type CloudinaryImage = {
  publicId: string
  url: string
  width: number
  height: number
}

export async function getImages(): Promise<CloudinaryImage[]> {
  const isConfigured =
    process.env.CLOUDINARY_CLOUD_NAME &&
    process.env.CLOUDINARY_API_KEY &&
    process.env.CLOUDINARY_API_SECRET

  if (!isConfigured) {
    return []
  }

  try {
    const result = await cloudinary.api.resources({
      type: 'upload',
      prefix: 'grad-2026/',
      max_results: 100,
    })

    return (result.resources || []).map((r: any) => ({
      publicId: r.public_id,
      url: r.secure_url,
      width: r.width,
      height: r.height,
    }))
  } catch {
    return []
  }
}
