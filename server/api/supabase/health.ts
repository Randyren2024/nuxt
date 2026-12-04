export default defineEventHandler(async (event) => {
  const config = useRuntimeConfig()
  const url = config.supabaseUrl?.replace(/\/$/, '')
  const key = config.supabaseSecretKey

  if (!url || !key) {
    setResponseStatus(event, 500)
    return { ok: false, error: 'Supabase is not configured' }
  }

  try {
    await $fetch(`${url}/rest/v1/`, {
      headers: {
        apikey: key,
        Authorization: `Bearer ${key}`
      },
      responseType: 'json'
    })

    return { ok: true }
  } catch (error: unknown) {
    const status = (error as { statusCode?: number })?.statusCode ?? 502
    setResponseStatus(event, 502)
    return { ok: false, status }
  }
})