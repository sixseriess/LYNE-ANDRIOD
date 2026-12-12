# LYNE Android

LYNE is a music and social listening app for Android, based on an imported React Native / Expo beta codebase and rebranded for the LYNE project.

## Build the Android beta

1. Open the **Actions** tab.
2. Select **Build test apps**.
3. Choose **Run workflow** on the `beta` branch, or push a commit containing `[build]` to `beta`.
4. Download the `LYNE-android` artifact from the completed run.

The beta application ID is `com.sixseriess.lyne.beta`; the non-beta application ID is `com.sixseriess.lyne`.

## Backend setup

See [LYNE backend setup](docs/LYNE_BACKEND_SETUP.md). The imported beta originally pointed at the previous maintainer's Supabase / Sentry / EAS services. Those outgoing diagnostic and update paths have been disabled. Add a LYNE-owned Supabase project before expecting account, profiles, shared playlists, rooms, or other server-backed features to work.

## Project

- Source: https://github.com/sixseriess/LYNE-ANDRIOD
- Support: https://github.com/sixseriess/LYNE-ANDRIOD/issues
