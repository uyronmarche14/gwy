'use client'

import { useState } from 'react'
import PhotoViewer from './photo-viewer'

type Props = {
  src: string
  allImages: string[]
  startIndex: number
  accent: string
  fallbackInitial: string
  hoverMessage?: string
}

function FlipCard({ src, onClick, accent, fallbackInitial, hoverMessage }: {
  src: string
  onClick: () => void
  accent: string
  fallbackInitial: string
  hoverMessage?: string
}) {
  return (
    <div className="perspective-[1200px] w-full md:w-96 lg:w-[500px]">
      <button
        onClick={onClick}
        className="group relative w-full cursor-pointer text-left"
      >
        {src ? (
            <div className="flip-card">
              <img src={src} alt="" className="invisible block w-full" aria-hidden="true" />
              <div className="flip-front absolute inset-0 border-[3px] border-black bg-white leading-[0] overflow-hidden">
                <img src={src} alt="" className="w-full h-full object-cover block" />
              </div>
              <div className="flip-back absolute inset-0 border-[3px] border-black bg-white flex items-center justify-center p-8">
                <span className="text-xl md:text-2xl font-bold text-center leading-tight">
                  {hoverMessage || `${fallbackInitial} 🎓`}
                </span>
              </div>
            </div>
        ) : (
          <div className={`${accent} border-[3px] border-black w-full min-h-[200px] flex items-center justify-center`}>
            <span className="text-5xl font-bold">{fallbackInitial}</span>
          </div>
        )}
      </button>
    </div>
  )
}

export default function CoverPhoto({ src, allImages, startIndex, accent, fallbackInitial, hoverMessage }: Props) {
  const [viewerIndex, setViewerIndex] = useState<number | null>(null)

  return (
    <>
      <div className="group">
        <FlipCard
          src={src}
          onClick={() => setViewerIndex(startIndex)}
          accent={accent}
          fallbackInitial={fallbackInitial}
          hoverMessage={hoverMessage}
        />
      </div>

      {viewerIndex !== null && (
        <PhotoViewer
          images={allImages}
          currentIndex={viewerIndex}
          onClose={() => setViewerIndex(null)}
          onNavigate={(i) => setViewerIndex(i)}
        />
      )}
    </>
  )
}
