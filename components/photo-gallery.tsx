'use client'

import { useState, useCallback } from 'react'
import type { GalleryData } from '@/lib/gallery'
import type { GalleryPhoto } from '@/lib/gallery'
import PhotoViewer from './photo-viewer'

const INITIAL_COUNT = 12
const LOAD_MORE_COUNT = 12

type Props = {
  gallery: GalleryData
  favoriteCover?: string | null
  favoriteMessage?: string
  username: string
}

function FlipCard({ src, onClick, message, border }: {
  src: string
  onClick: () => void
  message: string
  border: string
}) {
  return (
    <button
      onClick={onClick}
      className={`group relative w-full cursor-pointer text-left ${border} bg-white leading-[0] block`}
    >
      <div className="flip-card">
        <img src={src} alt="" className="invisible block w-full" aria-hidden="true" loading="lazy" />
        <div className="flip-front absolute inset-0 leading-[0]">
          <img src={src} alt="" className="w-full block" loading="lazy" />
        </div>
        <div className="flip-back absolute inset-0 bg-white flex items-center justify-center p-6">
          <span className="font-bold text-lg md:text-xl text-center leading-tight">
            {message}
          </span>
        </div>
      </div>
    </button>
  )
}

export default function PhotoGallery({ gallery, favoriteCover, favoriteMessage, username }: Props) {
  const [count, setCount] = useState(INITIAL_COUNT)
  const [videoError, setVideoError] = useState(false)
  const [viewerIndex, setViewerIndex] = useState<number | null>(null)

  const rawPhotos = gallery.photos || []
  const photos: GalleryPhoto[] = rawPhotos.map((p) =>
    typeof p === 'string' ? { url: p, message: `${username} 🎓` } : p
  )
  const shown = photos.slice(0, count)
  const hasMore = count < photos.length

  const allViewable: string[] = []
  if (favoriteCover) allViewable.push(favoriteCover)
  allViewable.push(...photos.map((p) => p.url))

  const openViewer = useCallback((index: number) => setViewerIndex(index), [])
  const closeViewer = useCallback(() => setViewerIndex(null), [])
  const navigateViewer = useCallback((i: number) => setViewerIndex(i), [])

  if (!favoriteCover && !gallery.video && !photos.length) return null

  return (
    <>
      <div className="mt-20 space-y-16">
        {/* Favorite photo */}
        {favoriteCover && (
          <div>
            <div className="text-center mb-6">
              <p className="text-xs font-bold uppercase tracking-[0.2em] mb-2 text-black/40">
                Favorites
              </p>
              <div className="w-8 h-0.5 bg-black mx-auto" />
            </div>
            <div className="perspective-[1200px]">
              <FlipCard
                src={favoriteCover}
                onClick={() => openViewer(0)}
                message={favoriteMessage || `${username} 🎓`}
                border="border-[3px] border-black"
              />
            </div>
          </div>
        )}

        {/* Video */}
        {gallery.video && !videoError && (
          <div>
            <div className="text-center mb-6">
              <p className="text-xs font-bold uppercase tracking-[0.2em] mb-2 text-black/40">
                Video
              </p>
              <div className="w-8 h-0.5 bg-black mx-auto" />
            </div>
            <div className="border-[3px] border-black bg-white">
              <video
                controls
                className="w-full max-h-[600px] block"
                onError={() => setVideoError(true)}
              >
                <source src={gallery.video} type="video/mp4" />
              </video>
            </div>
          </div>
        )}

        {/* Gallery photos */}
        {photos.length > 0 && (
          <div>
            <div className="text-center mb-6">
              <p className="text-xs font-bold uppercase tracking-[0.2em] mb-2 text-black/40">
                Gallery
              </p>
              <div className="w-8 h-0.5 bg-black mx-auto" />
            </div>
            <div className="columns-3 md:columns-4 lg:columns-5 gap-4">
              {shown.map((photo, i) => (
                <div key={i} className="perspective-[1200px] break-inside-avoid mb-4">
                  <FlipCard
                    src={photo.url}
                    onClick={() => openViewer((favoriteCover ? 1 : 0) + i)}
                    message={photo.message}
                    border="border-2 border-black"
                  />
                </div>
              ))}
            </div>
            {hasMore && (
              <div className="text-center mt-8">
                <button
                  onClick={() => setCount((c) => c + LOAD_MORE_COUNT)}
                  className="px-10 py-4 border-2 border-black bg-white text-black font-bold text-sm tracking-wide hover:bg-black hover:text-white transition-colors"
                >
                  Load More ({photos.length - count} remaining)
                </button>
              </div>
            )}
          </div>
        )}
      </div>

      {viewerIndex !== null && (
        <PhotoViewer
          images={allViewable}
          currentIndex={viewerIndex}
          onClose={closeViewer}
          onNavigate={navigateViewer}
        />
      )}
    </>
  )
}
