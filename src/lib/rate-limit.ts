import crypto from "crypto";

interface Bucket {
  timestamps: number[];
}

const buckets = new Map<string, Bucket>();

export function checkRateLimit(
  key: string,
  limit = 8,
  windowMs = 60_000
): { allowed: boolean; remaining: number; retryAfterSec: number } {
  const now = Date.now();
  const bucket = buckets.get(key) ?? { timestamps: [] };
  const valid = bucket.timestamps.filter((t) => now - t < windowMs);

  if (valid.length >= limit) {
    const oldest = valid[0];
    const retryAfterSec = Math.max(1, Math.ceil((windowMs - (now - oldest)) / 1000));
    buckets.set(key, { timestamps: valid });
    return { allowed: false, remaining: 0, retryAfterSec };
  }

  valid.push(now);
  buckets.set(key, { timestamps: valid });

  // Occasional garbage collection to prevent unbounded growth
  if (buckets.size > 2000) {
    for (const [k, v] of buckets.entries()) {
      const alive = v.timestamps.filter((t) => now - t < windowMs);
      if (alive.length === 0) buckets.delete(k);
      else buckets.set(k, { timestamps: alive });
    }
  }

  return { allowed: true, remaining: limit - valid.length, retryAfterSec: 0 };
}

export function getClientIp(req: Request): string {
  const forwarded = req.headers.get("x-forwarded-for");
  if (forwarded) return forwarded.split(",")[0].trim();
  const realIp = req.headers.get("x-real-ip");
  if (realIp) return realIp.trim();
  return "local-dev";
}

export function hashIp(ip: string): string {
  return crypto
    .createHash("sha256")
    .update(`${ip}:${process.env.IP_HASH_SALT ?? "monolith-v1"}`)
    .digest("hex")
    .slice(0, 16);
}
