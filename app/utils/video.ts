export type ParsedVideo =
  | { kind: 'youtube'; id: string; start: number }
  | { kind: 'file'; src: string }
  | { kind: 'iframe'; src: string }

/**
 * Normalises a video URL from block data into a playable source.
 * YouTube links (watch, youtu.be, shorts, embed) become a privacy-friendly
 * youtube-nocookie embed; `.mp4` / `.webm` files play natively; anything else
 * falls back to a generic iframe.
 */
export function parseVideoUrl(raw: string): ParsedVideo | null {
  if (!raw) return null
  try {
    const u = new URL(raw)
    const host = u.hostname.replace(/^www\./, '')
    let id = ''
    if (host === 'youtu.be') id = u.pathname.slice(1).split('/')[0] || ''
    else if (host.endsWith('youtube.com') || host.endsWith('youtube-nocookie.com')) {
      if (u.pathname.startsWith('/embed/')) id = u.pathname.split('/')[2] || ''
      else if (u.pathname.startsWith('/shorts/')) id = u.pathname.split('/')[2] || ''
      else id = u.searchParams.get('v') || ''
    }
    if (id) {
      const t = (u.searchParams.get('t') || u.searchParams.get('start') || '').match(/^(\d+)(s|m|h)?$/)
      const start = t ? Number(t[1]) * (t[2] === 'm' ? 60 : t[2] === 'h' ? 3600 : 1) : 0
      return { kind: 'youtube', id, start }
    }
    if (/\.(mp4|webm)(\?|$)/i.test(u.pathname + u.search)) return { kind: 'file', src: raw }
  } catch {
    // fall through to generic iframe
  }
  return { kind: 'iframe', src: raw }
}

export function youtubeEmbedUrl(video: { id: string; start: number }): string {
  const params = new URLSearchParams({ autoplay: '1', rel: '0', modestbranding: '1' })
  if (video.start) params.set('start', String(video.start))
  return `https://www.youtube-nocookie.com/embed/${video.id}?${params.toString()}`
}
