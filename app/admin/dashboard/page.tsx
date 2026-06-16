import { redirect } from 'next/navigation'
import { getSessionUser } from '@/lib/auth'
import { getGalleryForUser } from '@/lib/gallery'
import PhotoGallery from '@/components/photo-gallery'
import CoverPhoto from '@/components/cover-photo'

type AccentColors = {
  hex: string
  light: string
  dark: string
}

const accents: Record<string, AccentColors> = {
  gwy: { hex: '#eab308', light: 'bg-[#eab308]', dark: 'bg-[#a16207]' },
  tan: { hex: '#7c3aed', light: 'bg-[#7c3aed]', dark: 'bg-[#5b21b6]' },
}

function getAccent(name: string): AccentColors {
  return accents[name.toLowerCase()] || accents.gwy
}

export default async function DashboardPage() {
  const user = await getSessionUser()

  if (!user) {
    redirect('/admin')
  }

  const accent = getAccent(user.name)
  const gallery = await getGalleryForUser(user.name)

  const firstCover = gallery?.covers?.[0] || null
  const secondCover = gallery?.covers?.[1] || null
  const coverHoverMessage = gallery?.coverMessage || ''
  const favoriteMessage = gallery?.favoriteMessage || ''
  const allImages = [firstCover, secondCover, ...(gallery?.photos || []).map((p: any) => typeof p === 'string' ? p : p.url)].filter(Boolean) as string[]

  async function handleLogout() {
    'use server'
    const { clearSessionCookie } = await import('@/lib/auth')
    await clearSessionCookie()
    redirect('/admin')
  }

  return (
    <div className="flex-1 bg-white text-black">
      <header className="bg-black text-white border-b-2 border-black py-6 px-[30px] md:px-[80px] lg:px-[150px]">
        <div className="flex items-center justify-between">
          <span className="text-xs font-bold uppercase tracking-[0.2em] text-white/60">
            Class of 2026
          </span>
          <form action={handleLogout}>
            <button className="px-5 py-2.5 text-sm border-2 border-white text-white hover:bg-white hover:text-black transition-colors font-bold">
              Sign Out
            </button>
          </form>
        </div>
      </header>

      <main className="px-[30px] md:px-[80px] lg:px-[150px] py-12 md:py-20">
        <div className="text-center mb-14">
          <div className="text-6xl mb-4">🎓</div>
          <p className="text-sm font-bold uppercase tracking-[0.3em] mb-4 text-black/40">
            Congratulations
          </p>
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold leading-tight">
            {user.name}!
          </h1>
          <div className={`w-16 h-1 mx-auto mt-5 ${accent.light}`} />
        </div>

        {/* Greeting Card */}
        <div className="flex flex-col md:flex-row md:gap-12 lg:gap-16">
          {/* Left panel - favorite photo */}
          <CoverPhoto
            src={firstCover || ''}
            allImages={allImages}
            startIndex={0}
            accent={accent.light}
            fallbackInitial={user.name.charAt(0).toUpperCase()}
            hoverMessage={coverHoverMessage}
          />

          {/* Right panel - message */}
          <div className="flex-1 py-8 md:py-12 lg:py-16">
            <p className="text-sm font-bold text-black/30 uppercase tracking-[0.2em] mb-8">
              {new Date().toLocaleDateString('en-US', { month: 'long', year: 'numeric' })}
            </p>
            <p className="text-2xl md:text-3xl lg:text-4xl font-bold mb-3">Dear {user.name},</p>
            <div className="w-12 h-0.5 bg-black my-6" />
            <p className="text-base md:text-xl lg:text-2xl font-bold leading-relaxed">
              &ldquo;{user.message}&rdquo;
            </p>
            <div className="w-12 h-0.5 bg-black my-6" />
            <div className="flex items-center gap-3 text-base font-bold text-black/40">
              <span>Class of 2026</span>
              <span className="text-black/20">|</span>
              <span>June 2026</span>
            </div>
          </div>
        </div>

        {/* Gallery */}
        {gallery && <PhotoGallery gallery={gallery} favoriteCover={secondCover} favoriteMessage={favoriteMessage} username={user.name} />}

        <div className="mt-12" />
      </main>
    </div>
  )
}
