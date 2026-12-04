import { NuxtAuthHandler } from '#auth'
import GoogleProviderModule from 'next-auth/providers/google'

const GoogleProvider = (GoogleProviderModule as unknown as { default?: typeof GoogleProviderModule }).default ?? GoogleProviderModule

export default NuxtAuthHandler({
  providers: [
    GoogleProvider({
      clientId: process.env.GOOGLE_CLIENT_ID ?? '',
      clientSecret: process.env.GOOGLE_CLIENT_SECRET ?? ''
    })
  ]
})