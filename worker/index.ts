import { handleAuth, handleCallback, type Env as EditorEnv } from "../functions/_lib/decap-oauth";

/**
 * Plan B (DEC-406): the Worker in front of the static site on Cloudflare Workers. Only /api/* reaches this code
 * (wrangler.jsonc, run_worker_first); every other address is served straight from out/ with _headers and _redirects
 * applied by Cloudflare. The editor's sign-in is the same code as the Pages functions in functions/api/decap/.
 */
export type Env = EditorEnv & { ASSETS: { fetch(request: Request): Promise<Response> } };

/** The answer for an address under /api/ that is not the editor's sign-in, or not a GET. */
function notFound(): Response {
  return new Response("Not found", { status: 404, headers: { "Content-Type": "text/plain; charset=utf-8", "Cache-Control": "no-store", "X-Robots-Tag": "noindex, nofollow" } });
}

export async function route(request: Request, env: Env): Promise<Response> {
  const { pathname } = new URL(request.url);
  if (pathname === "/api/decap/auth" || pathname === "/api/decap/callback") {
    if (request.method !== "GET" && request.method !== "HEAD") {
      return new Response("Method not allowed", { status: 405, headers: { Allow: "GET", "Cache-Control": "no-store" } });
    }
    return pathname === "/api/decap/auth" ? handleAuth(request, env) : handleCallback(request, env);
  }
  if (pathname.startsWith("/api/")) return notFound();
  // Not reached with run_worker_first ["/api/*"]; kept so the Worker is correct whatever that list says.
  return env.ASSETS.fetch(request);
}

const worker = { fetch: route };
export default worker;
