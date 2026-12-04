import { NuxtAuthHandler } from '#auth'
import GoogleProviderModule from 'next-auth/providers/google'

const GoogleProvider = (GoogleProviderModule as unknown as { default?: typeof GoogleProviderModule }).default ?? GoogleProviderModule

export default NuxtAuthHandler({
  secret: process.env.NUXT_AUTH_SECRET ?? '',
  providers: [
    GoogleProvider({
      clientId: process.env.GOOGLE_CLIENT_ID ?? '',
      clientSecret: process.env.GOOGLE_CLIENT_SECRET ?? ''
    })
  ]
})