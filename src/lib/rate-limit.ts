const requests = new Map<string, number[]>();

const WINDOW_MS = 60 * 1000;
const MAX_REQUESTS = 5;

export function checkRateLimit(key: string) {
  const now = Date.now();

  const timestamps = requests.get(key) ?? [];

  const recentRequests = timestamps.filter(
    (timestamp) => now - timestamp < WINDOW_MS
  );

  if (recentRequests.length >= MAX_REQUESTS) {
    requests.set(key, recentRequests);

    return {
      allowed: false,
      retryAfter: Math.ceil(
        (WINDOW_MS - (now - recentRequests[0])) / 1000
      ),
    };
  }

  recentRequests.push(now);
  requests.set(key, recentRequests);

  return {
    allowed: true,
    retryAfter: 0,
  };
}
