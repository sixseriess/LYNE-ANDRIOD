// Device health for the admin dashboard (27/11). With "Send diagnostics" on (the default), the app sends a small
// summary per day — counts only, no song names, no username or email — and uploads a full day's log when the
// admin asked for that day from the dashboard, or by itself for a day with a crash or a freeze (kept 7 days). Server side: supabase functions report_device / upload_device_log;
// only the admin account can read the data.
import { AppState } from 'react-native';
import { dayOf, getDayLines, listLogDays, log as appLog, type DayMeta } from './applog';
import { crashReportsOn } from './crashReports';
import { dayText, deviceId, deviceInfo } from './logShare';
import { kvGet, kvSet } from './db';

const sb = () => (require('../backend/supabase') as typeof import('../backend/supabase')).supabase;

const EVERY_MS = 30 * 60 * 1000; // at most one report every 30 minutes
const SENT_KEY = 'lyne.healthSent'; // day → number of log lines when that day was last reported
const AUTO_KEY = 'lyne.problemLogSent'; // day → number of log lines when that day's log was auto-uploaded
let lastAt = 0;
let busy = false;

export interface DayHealth {
  day: string;
  sessions: number;
  crashes: number;
  errors: number;
  freezes: number;
  janks: number;
  memory_warnings: number;
  startup_ms: number | null;
  peak_js_mb: number | null;
  log_lines: number;
}

// Counts for one day, read from that day's log lines
export function summariseDay(meta: DayMeta): DayHealth {
  const lines = getDayLines(meta.day);
  let sessions = 0;
  let freezes = 0;
  let memory = 0;
  let peak: number | null = null;
  const starts: number[] = [];
  for (const l of lines) {
    const m = l.msg;
    if (l.tag === 'ui' && m.includes('— mở app bản')) sessions++;
    if (l.tag === 'jank') {
      const k = /khựng (\d+)ms/.exec(m);
      if (k && Number(k[1]) >= 1000) freezes++;
    }
    if (l.tag === 'error' && m.includes('hết bộ nhớ')) memory++;
    const js = /bộ nhớ JS (\d+)MB/.exec(m);
    if (js) peak = Math.max(peak ?? 0, Number(js[1]));
    const st = /vào app sau (\d+)ms/.exec(m);
    if (st) starts.push(Number(st[1]));
  }
  starts.sort((a, b) => a - b);
  return {
    day: meta.day,
    sessions,
    crashes: meta.crashes,
    errors: meta.errors,
    freezes,
    janks: meta.jank,
    memory_warnings: memory,
    startup_ms: starts.length ? starts[Math.floor(starts.length / 2)] : null,
    peak_js_mb: peak,
    log_lines: meta.lines,
  };
}

// Remote device diagnostics are disabled in this fork until a LYNE-owned backend is configured.
export async function reportDevice(_force = false): Promise<void> {
  return;
}

// Do not upload device metadata or logs to the upstream ZYX Supabase project.
let installed = false;
export function installDeviceReport() {
  installed = true;
}
