import { cache } from "hono/cache";
import { etag } from "hono/etag";

// set cache ttl for 5 minutes
const cacheTTLSeconds = 5 * 60; // Cache duration in seconds

export function cacheMiddleware() {
  return [
    // Add ETag header to responses
    etag(),
    // Cache responses for 5 minutes
    cache({
      cacheName: "api-cache",
      cacheControl: `max-age=${cacheTTLSeconds * 1000}`, // Convert to milliseconds
      cacheableStatusCodes: [200],
    }),
  ];
}
