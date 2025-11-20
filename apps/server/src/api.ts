import { Hono } from "hono";
import { proxy } from "hono/proxy";

const apiRouter = new Hono();

// API base URL and routes
export const apiBaseUrl = "https://work-test-web-2024-eze6j4scpq-lz.a.run.app/api";
// api routes with parameters
export const apiRoutes = {
  restaurant: (id: string) => `${apiBaseUrl}/restaurants/${id}`,
  restaurants: () => `${apiBaseUrl}/restaurants`,
  filter: (id: string) => `${apiBaseUrl}/filters/${id}`,
  filters: () => `${apiBaseUrl}/filters`,
  open: (id: string) => `${apiBaseUrl}/open/${id}`,
  priceRange: (id: string) => `${apiBaseUrl}/price-range/${id}`,
};

apiRouter.get("/", (c) => c.json({ message: "API is running" }));

apiRouter.get("/restaurant/:id", (c) => {
  return proxy(apiRoutes.restaurant(c.req.param("id")));
});

apiRouter.get("/restaurants", (c) => {
  return proxy(apiRoutes.restaurants());
});

apiRouter.get("/filter/:id", (c) => {
  return proxy(apiRoutes.filter(c.req.param("id")));
});

apiRouter.get("/filters", (c) => {
  return proxy(apiRoutes.filters());
});

apiRouter.get("/open/:id", (c) => {
  return proxy(apiRoutes.open(c.req.param("id")));
});

apiRouter.get("/price-range/:id", (c) => {
  return proxy(apiRoutes.priceRange(c.req.param("id")));
});

export { apiRouter };
