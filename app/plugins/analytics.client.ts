export default defineNuxtPlugin(() => {
  const router = useRouter()
  const analytics = useAnalytics()

  router.afterEach((to, from) => {
    if (!from.name) return
    void nextTick(() => {
      analytics.track({
        event: 'page_view',
        page_path: to.path,
        page_title: document.title,
        page_location: window.location.href
      })
    })
  })
})