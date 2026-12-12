import AsyncStorage from '@react-native-async-storage/async-storage';
import { createClient } from '@supabase/supabase-js';
import { AppState, Platform } from 'react-native';

// LYNE uses its own Supabase project. Configure these public client values through local .env
// or the LYNE_SUPABASE_URL / LYNE_SUPABASE_ANON_KEY GitHub Actions secrets.
// Never put a service_role key in the mobile app.
const configuredUrl = process.env.EXPO_PUBLIC_SUPABASE_URL?.trim();
const configuredKey = process.env.EXPO_PUBLIC_SUPABASE_ANON_KEY?.trim();
export const supabaseConfigured = Boolean(configuredUrl && configuredKey);

const SUPABASE_URL = configuredUrl || 'https://lyne-not-configured.supabase.co';
const SUPABASE_KEY = configuredKey || 'lyne-not-configured';

export const supabase = createClient(SUPABASE_URL, SUPABASE_KEY, {
  auth: {
    storage: Platform.OS === 'web' ? undefined : AsyncStorage,
    autoRefreshToken: true,
    persistSession: true,
    detectSessionInUrl: false,
    flowType: 'pkce',
  },
});

if (Platform.OS !== 'web') {
  AppState.addEventListener('change', (state) => {
    if (state === 'active') supabase.auth.startAutoRefresh();
    else supabase.auth.stopAutoRefresh();
  });
}
