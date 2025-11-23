import { Context, Next } from "hono";
import { LRUCache } from "lru-cache";

// Define the structure of your cached data
interface CachedResponse {
  body: string | ArrayBuffer | null;
  headers: Record<string, string>;
  status: number;
}

// Initialize the LRU Cache
// Configure as needed (e.g., max 500 items, TTL of 5 minutes)
const cache = new LRUCache<string, CachedResponse>({
  max: 500,
  ttl: 1000 * 60 * 5, // 5 minutes in milliseconds
});

/**
 * Custom Hono Middleware for LRU Caching
 */
const lruCacheMiddleware = async (c: Context, next: Next): Promise<Response | void> => {
  // Generate a unique cache key (e.g., based on the full request URL)
  const cacheKey = c.req.url;

  // 1. Check if the response is in the cache
  const cached = cache.get(cacheKey);
  if (cached) {
    console.log(`Cache hit for: ${cacheKey}`);
    // Return a proper Response using the cached body, headers and status
    const headers = { ...cached.headers, "x-cache": "hit" };
    return new Response(cached.body as BodyInit | null, {
      status: cached.status,
      headers: headers,
    });
  }

  // 2. If not in cache, proceed to the next middleware/route handler
  await next();

  // 3. After the route handler executes, cache the response
  if (c.res.status === 200) {
    // Only cache successful responses
    console.log(`Caching response for: ${cacheKey}`);

    // Add cache miss header to the response
    c.res.headers.set("x-cache", "miss");

    // We need to clone the response stream to read it and still let Hono send it
    const responseClone = c.res.clone();
    const body = await responseClone.text();

    // Store status and headers
    const headers: Record<string, string> = {};
    c.res.headers.forEach((value, key) => {
      headers[key] = value;
    });

    cache.set(cacheKey, {
      body: body,
      headers: headers,
      status: c.res.status,
    });
  }
};

export { lruCacheMiddleware };
