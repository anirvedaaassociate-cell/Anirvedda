import "server-only";

/**
 * Minimal in-memory sliding-window rate limiter for API routes.
 * Suitable for a single-instance deployment; for multi-instance/serverless
 * deployments at scale, replace with a shared store (e.g. Redis/Upstash).
 */
const WINDOW_MS = 60_000;
const MAX_REQUESTS = 5;

const hits = new Map<string, number[]>();

function prune() {
  const cutoff = Date.now() - WINDOW_MS;
  for (const [key, timestamps] of hits) {
    const recent = timestamps.filter((t) => t > cutoff);
    if (recent.length === 0) {
      hits.delete(key);
    } else {
      hits.set(key, recent);
    }
  }
}

export function isRateLimited(identifier: string): boolean {
  if (hits.size > 5000) prune();

  const now = Date.now();
  const cutoff = now - WINDOW_MS;
  const timestamps = (hits.get(identifier) ?? []).filter((t) => t > cutoff);

  if (timestamps.length >= MAX_REQUESTS) {
    hits.set(identifier, timestamps);
    return true;
  }

  timestamps.push(now);
  hits.set(identifier, timestamps);
  return false;
}

export function getClientIdentifier(request: Request): string {
  const forwardedFor = request.headers.get("x-forwarded-for");
  if (forwardedFor) return forwardedFor.split(",")[0].trim();
  const realIp = request.headers.get("x-real-ip");
  if (realIp) return realIp;
  return "unknown";
}
