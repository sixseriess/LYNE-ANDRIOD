// Crash reporting is intentionally disabled in this LYNE fork.
// The imported beta's Sentry DSN belonged to the upstream maintainer. Add a LYNE-owned
// Sentry project and DSN before enabling crash reporting for production builds.
export function initSentry(): void {
  // No telemetry is sent to the upstream maintainer.
}
