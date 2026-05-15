const requests = new Map<string, { count: number; resetAt: number }>();
export function rateLimit(key: string, limit = 100, windowMs = 60000): boolean {
  const now = Date.now();
  const record = requests.get(key);
  if (!record || now > record.resetAt) { requests.set(key, { count: 1, resetAt: now + windowMs }); return true; }
  if (record.count >= limit) return false;
  record.count++;
  return true;
}
