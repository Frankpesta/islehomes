import 'server-only';
import { Ratelimit } from '@upstash/ratelimit';
import { Redis } from '@upstash/redis';

const LIMIT = 5;
const WINDOW_MS = 10 * 60 * 1000;

let upstash: Ratelimit | null | undefined;

function getUpstash(): Ratelimit | null {
  if (upstash !== undefined) return upstash;
  const url = process.env.UPSTASH_REDIS_REST_URL;
  const token = process.env.UPSTASH_REDIS_REST_TOKEN;
  upstash =
    url && token
      ? new Ratelimit({
          redis: new Redis({ url, token }),
          limiter: Ratelimit.slidingWindow(LIMIT, '10 m'),
          prefix: 'isle-homes:forms',
          analytics: false,
        })
      : null;
  if (!upstash && process.env.NODE_ENV === 'production') {
    console.error('[rate-limit] Upstash is not configured; falling back to per-instance memory');
  }
  return upstash;
}

// Fallback for local development (and a best-effort guard if Upstash is missing).
const memory = new Map<string, number[]>();

function memoryLimit(key: string): boolean {
  const now = Date.now();
  const hits = (memory.get(key) ?? []).filter((t) => now - t < WINDOW_MS);
  if (hits.length >= LIMIT) {
    memory.set(key, hits);
    return false;
  }
  hits.push(now);
  memory.set(key, hits);
  return true;
}

/** True when this IP may submit again: 5 submits per IP per 10 minutes, shared across both forms. */
export async function allowSubmit(ip: string | null): Promise<boolean> {
  const key = ip ?? 'unknown';
  const rl = getUpstash();
  if (!rl) return memoryLimit(key);
  try {
    const { success } = await rl.limit(key);
    return success;
  } catch (err) {
    console.error('[rate-limit] Upstash error; using memory fallback', err);
    return memoryLimit(key);
  }
}
