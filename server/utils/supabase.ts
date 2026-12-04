import { createClient } from '@supabase/supabase-js'
import type { Database } from '../../shared/types/database'

export const serverSupabase = () => {
  const config = useRuntimeConfig()

  return createClient<Database>(config.supabaseUrl, config.supabaseSecretKey, {
    auth: {
      persistSession: false,
      autoRefreshToken: false
    }
  })
}