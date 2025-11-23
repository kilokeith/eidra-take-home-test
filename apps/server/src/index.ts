import { apiRouter } from "@/api";
import { logger } from "@/lib/logger";
import { staticRouter } from "@/static";
import { type HttpBindings, serve } from "@hono/node-server";
import { Hono } from "hono";

// pass on node.js http bindings to hono app
type Bindings = HttpBindings & {
  // add your custom bindings here
};

const port = process.env.PORT ? Number(process.env.PORT) : 3002;

// new hono app
const app = new Hono<{ Bindings: Bindings }>();

// app level middleware
app.use(logger());

// hono http routes
app.get("/", (c) => c.text("Hello Hono!"));
app.route("/api", apiRouter);
app.route("/static", staticRouter);

// serve hono app to node.js server
const server = serve({
  fetch: app.fetch,
  port: port,
});

// log the welcome port message when server is listening
server.on("listening", () => {
  console.log(`🚀 Server running on http://localhost:${port}`);
});

// graceful shutdown
process.on("SIGINT", () => {
  server.close();
  process.exit(0);
});

process.on("SIGTERM", () => {
  server.close((err) => {
    if (err) {
      console.error(err);
      process.exit(1);
    }
    process.exit(0);
  });
});
