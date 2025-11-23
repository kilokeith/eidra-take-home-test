import { REMOTE_IMAGES_BASE_URL } from "@/data/constants";
import { Hono } from "hono";
import { etag } from "hono/etag";
import { proxy } from "hono/proxy";

const staticRouter = new Hono();

// set etags
staticRouter.use("*", etag());

// set a cache header for immutable assets
staticRouter.get("/*", async (c, next) => {
  await next();
  c.header("Cache-Control", "public, max-age=31536000, immutable");
});

staticRouter.get("/*", (c) => {
  // strip /static from path
  const img = c.req.path.replace("/static", "");
  // proxy to remote static assets
  return proxy(REMOTE_IMAGES_BASE_URL + img);
});

export { staticRouter };
