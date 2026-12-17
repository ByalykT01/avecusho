import { describe, expect, it, vi } from "vitest";

const sessionCheck = vi.hoisted(() => vi.fn());
vi.mock("next-auth", () => ({
  default: () => ({
    auth: (handler: (request: unknown) => unknown) => (request: unknown) => {
      sessionCheck(request);
      return handler(request);
    },
  }),
}));

const { default: proxy } = await import("~/proxy");
const handleRequest = proxy as unknown as (request: {
  nextUrl: URL;
  auth: object | null;
  method: string;
}) => Response | undefined;

const request = (path: string, auth: object | null = null, method = "GET") =>
  handleRequest({
    nextUrl: new URL(path, "https://gallery.example"),
    auth,
    method,
  });

describe("authentication proxy", () => {
  it.each(["/profile", "/profile/edit", "/admin", "/cart"])(
    "redirects signed-out visitors from %s to sign-in",
    (path) => {
      expect(request(path)?.headers.get("location")).toBe(
        "https://gallery.example/auth/login",
      );
    },
  );

  it.each([
    "/",
    "/store",
    "/items/18",
    "/api/items/oneitem",
    "/api/items/allitems",
    "/api/auth/session",
    "/api/uploadthing",
    "/ingest/decide",
    "/auth/login",
  ])("allows signed-out requests to %s", (path) => {
    expect(request(path)).toBeUndefined();
  });

  it("returns JSON 401 for a signed-out request to a private API", async () => {
    const response = request("/api/bought-items");
    expect(response?.status).toBe(401);
    await expect(response?.json()).resolves.toEqual({ error: "Unauthorized" });
  });

  it("leaves CSRF cookie creation to the auth endpoint", () => {
    sessionCheck.mockClear();
    expect(request("/api/auth/csrf")).toBeUndefined();
    expect(sessionCheck).not.toHaveBeenCalled();
  });

  it("allows a signed-in request to the profile", () => {
    expect(request("/profile", { user: { id: "customer" } })).toBeUndefined();
  });

  it("allows checkout status lookups and requires sign-in to create a checkout", () => {
    expect(request("/api/checkout_sessions?session_id=receipt")).toBeUndefined();
    expect(request("/api/checkout_sessions", null, "POST")?.status).toBe(401);
  });
});
