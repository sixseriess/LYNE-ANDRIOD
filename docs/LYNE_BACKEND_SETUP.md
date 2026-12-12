# LYNE backend setup

The imported ZYX beta used a Supabase project owned by its original maintainer. LYNE must not send user accounts, profiles, playlists, or other app data to that project.

The app now reads its own Supabase public client values from environment variables:

- `EXPO_PUBLIC_SUPABASE_URL`
- `EXPO_PUBLIC_SUPABASE_ANON_KEY`

Until both are configured, the app uses a non-existent placeholder endpoint. Server-backed features such as account sign-in, Google sign-in, public profiles, rooms, shared playlists, and server-powered charts will not work yet. Local playback and other on-device functions remain in the app.

## Configure a LYNE Supabase project

1. Create a new Supabase project owned by the LYNE project owner.
2. Apply the SQL files in `supabase/` in numeric order using the Supabase SQL editor or migrations workflow.
3. Set the project URL and publishable/anon client key as local environment values. Never use a `service_role` key in the app.
4. In Supabase Authentication URL configuration, add `lyne://auth-callback` as an allowed redirect URL. Configure Google OAuth credentials separately if Google sign-in is desired.
5. For GitHub Actions Android builds, add repository secrets `LYNE_SUPABASE_URL` and `LYNE_SUPABASE_ANON_KEY`. The Android workflow maps these secrets into the Expo public environment variables at bundle time.

The LYNE beta uses Android package `com.sixseriess.lyne.beta` on the `beta` branch. The main app uses `com.sixseriess.lyne`.

## Updates and crash reporting

Expo Application Services OTA updates remain disabled until a LYNE-owned EAS project is created and configured. Crash reporting and automatic device diagnostics are disabled in this fork; log sharing opens the device share sheet so the user chooses where to send it.

Do not enable the old upstream EAS project, Sentry DSN, or device-diagnostic upload paths.
