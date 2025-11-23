import { API_BASE_URL } from "@/data/constants";
import { lruCacheMiddleware } from "@/lib/cache";
import { Hono } from "hono";
import { proxy } from "hono/proxy";

const apiRouter = new Hono();

// api routes with parameters
export const apiRoutes = {
  restaurant: (id: string) => `${API_BASE_URL}/restaurants/${id}`,
  restaurants: () => `${API_BASE_URL}/restaurants`,
  filter: (id: string) => `${API_BASE_URL}/filter/${id}`,
  filters: () => `${API_BASE_URL}/filter`,
  open: (id: string) => `${API_BASE_URL}/open/${id}`,
  priceRange: (id: string) => `${API_BASE_URL}/price-range/${id}`,
};

// apiRouter.get(
//   "/restaurants",
//   cache({
//     cacheName: "api-cache",
//     cacheControl: `max-age=${5 * 60 * 1000}`,
//     cacheableStatusCodes: [200],
//   }),
// );
apiRouter.use("*", lruCacheMiddleware);

apiRouter.get("/", (c) => c.json({ message: "API is running" }));

apiRouter.get("/restaurants/:id", (c) => {
  return proxy(apiRoutes.restaurant(c.req.param("id")));
});

apiRouter.get("/restaurants", (c) => {
  return proxy(apiRoutes.restaurants());
});

apiRouter.get("/filter/:id", (c) => {
  return proxy(apiRoutes.filter(c.req.param("id")));
});

apiRouter.get("/filter", (c) => {
  return proxy(apiRoutes.filters());
});

apiRouter.get("/open/:id", (c) => {
  return proxy(apiRoutes.open(c.req.param("id")));
});

apiRouter.get("/price-range/:id", (c) => {
  return proxy(apiRoutes.priceRange(c.req.param("id")));
});

export { apiRouter };
