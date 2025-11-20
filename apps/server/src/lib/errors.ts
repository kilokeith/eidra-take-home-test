import { HTTPException } from "hono/http-exception";

const errorResponse = new Response("Unauthorized", {
  status: 401, // this gets ignored
  headers: {
    Authenticate: 'error="invalid_token"',
  },
});

export class UnauthorizedException extends HTTPException {
  constructor(message?: string) {
    super(401, message ?? "Unauthorized", { response: errorResponse });
  }
}
