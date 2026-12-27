// English is the unprefixed default locale, so legacy /en/... links should
// redirect permanently to their canonical unprefixed path.
export default defineEventHandler((event) => {
  const url = getRequestURL(event)
  if (url.pathname === '/en' || url.pathname.startsWith('/en/')) {
    const path = url.pathname.replace(/^\/en(?=\/|$)/, '') || '/'
    return sendRedirect(event, `${path}${url.search}`, 301)
  }
})
