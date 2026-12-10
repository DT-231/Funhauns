import { NextRequest } from "next/server";
import { afterEach, beforeEach, expect, test, vi } from "vitest";
import { GET } from "../../src/app/api/cms/[action]/route";
const origin = "https://editor.example";
function request(action: string, query = "", cookie = "") {
  return GET(
    new NextRequest(origin + "/api/cms/" + action + query, {
      headers: { cookie },
    }),
    { params: Promise.resolve({ action }) },
  );
}
beforeEach(() => {
  for (const [k, v] of Object.entries({
    CMS_SITE_URL: origin,
    CMS_GITHUB_REPO: "fixture/site",
    CMS_GITHUB_USER_ID: "42",
    CMS_GITHUB_CLIENT_ID: "test-id",
    CMS_GITHUB_CLIENT_SECRET: "test-secret",
  }))
    vi.stubEnv(k, v);
});
afterEach(() => {
  vi.unstubAllEnvs();
  vi.unstubAllGlobals();
});
test("starts GitHub PKCE on the canonical callback", async () => {
  const res = await request("auth");
  const url = new URL(res.headers.get("location")!);
  expect(url.searchParams.get("prompt")).toBe("select_account");
  expect(url.origin).toBe("https://github.com");
  expect(url.searchParams.get("redirect_uri")).toBe(
    origin + "/api/cms/callback",
  );
  expect(url.searchParams.get("code_challenge_method")).toBe("S256");
  expect(res.headers.get("set-cookie")).toContain("HttpOnly");
});
test("rejects an unbound callback before exchanging a code", async () => {
  const fetch = vi.fn();
  vi.stubGlobal("fetch", fetch);
  const res = await request(
    "callback",
    "?code=x&state=wrong",
    "__Host-funhaus-oauth=state.verifier",
  );
  expect(await res.text()).toContain("Start a new sign-in");
  expect(fetch).not.toHaveBeenCalled();
});
test.each([
  [42, true, true],
  [9, true, false],
  [42, false, false],
])("checks GitHub identity %s and repo push %s", async (id, push, allowed) => {
  const fetch = vi
    .fn()
    .mockResolvedValueOnce(Response.json({ access_token: "fixture-token" }))
    .mockResolvedValueOnce(Response.json({ id }))
    .mockResolvedValueOnce(Response.json({ permissions: { push } }));
  vi.stubGlobal("fetch", fetch);
  const res = await request(
    "callback",
    "?code=x&state=state",
    "__Host-funhaus-oauth=state.verifier",
  );
  const html = await res.text();
  if (id !== 42) expect(html).toContain("Choose the authorized GitHub account");
  if (!push)
    expect(html).toContain("write access to the configured repository");
  expect(html.includes("fixture-token")).toBe(allowed);
  expect(html).toContain(
    allowed ? "authorization:github:success:" : "authorization:github:error:",
  );
  expect(res.headers.get("cache-control")).toBe("no-store");
});
