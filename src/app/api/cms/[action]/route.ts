import { createHash, randomBytes } from "node:crypto";
import { NextRequest, NextResponse } from "next/server";
import { repository } from "../../../../lib/cms/repository";

export const dynamic = "force-dynamic";
const cookie = "__Host-funhaus-oauth";
const cookieOptions = {
  httpOnly: true,
  secure: true,
  sameSite: "lax" as const,
  path: "/",
};
const headers = {
  "Cache-Control": "no-store",
  "Referrer-Policy": "no-referrer",
  "X-Robots-Tag": "noindex",
  "X-Content-Type-Options": "nosniff",
};
function failure(message: string, status: number) {
  return new NextResponse(message, { status, headers });
}
function popup(result: { token: string } | { message: string }) {
  const nonce = randomBytes(18).toString("base64");
  const success = "token" in result;
  const message = success
    ? "authorization:github:success:" +
      JSON.stringify({ provider: "github", token: result.token })
    : "authorization:github:error:" + JSON.stringify(result);
  const response = new NextResponse(
    `<!doctype html><meta charset="utf-8"><title>FunHaus sign-in</title><p>${success ? "Completing sign-in…" : "Access denied."}</p><script nonce="${nonce}">
if(window.opener){window.addEventListener("message",function receive(e){
if(e.origin!==location.origin||e.source!==window.opener||e.data!=="authorizing:github")return;
window.removeEventListener("message",receive);window.opener.postMessage(${JSON.stringify(message).replace(/</g, "\\u003c")},location.origin);
});window.opener.postMessage("authorizing:github",location.origin);}</script>`,
    {
      headers: {
        ...headers,
        "Content-Type": "text/html; charset=utf-8",
        "Content-Security-Policy": `default-src 'none'; script-src 'nonce-${nonce}'; frame-ancestors 'none'; base-uri 'none'`,
      },
    },
  );
  response.cookies.set(cookie, "", { ...cookieOptions, maxAge: 0 });
  return response;
}
export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ action: string }> },
) {
  const { action } = await params;
  if (!["auth", "callback"].includes(action)) return failure("Not found.", 404);
  const {
    CMS_SITE_URL: origin,
    CMS_GITHUB_CLIENT_ID: clientId,
    CMS_GITHUB_CLIENT_SECRET: secret,
    CMS_GITHUB_USER_ID: userId,
  } = process.env;
  const repo = repository();
  if (
    !repo ||
    !origin?.startsWith("https://") ||
    !clientId ||
    !secret ||
    !userId?.match(/^\d+$/)
  )
    return failure("FunHaus GitHub sign-in is not configured.", 503);
  if (request.nextUrl.origin !== origin)
    return failure("Use the configured FunHaus domain.", 403);
  const redirect = origin + "/api/cms/callback";
  if (action === "auth") {
    const state = randomBytes(32).toString("base64url"),
      verifier = randomBytes(48).toString("base64url");
    const url = new URL("https://github.com/login/oauth/authorize");
    url.search = new URLSearchParams({
      client_id: clientId,
      redirect_uri: redirect,
      scope: "repo",
      prompt: "select_account",
      state,
      code_challenge_method: "S256",
      code_challenge: createHash("sha256").update(verifier).digest("base64url"),
    }).toString();
    const response = NextResponse.redirect(url, { headers });
    response.cookies.set(cookie, state + "." + verifier, {
      ...cookieOptions,
      maxAge: 600,
    });
    return response;
  }
  const [state, verifier] = request.cookies.get(cookie)?.value.split(".") ?? [];
  const code = request.nextUrl.searchParams.get("code");
  if (
    !code ||
    !verifier ||
    !state ||
    state !== request.nextUrl.searchParams.get("state")
  )
    return popup({
      message:
        "Start a new sign-in from /admin and complete it in the same browser.",
    });
  try {
    const exchange = await fetch(
      "https://github.com/login/oauth/access_token",
      {
        method: "POST",
        redirect: "error",
        cache: "no-store",
        headers: { Accept: "application/json" },
        body: new URLSearchParams({
          client_id: clientId,
          client_secret: secret,
          redirect_uri: redirect,
          code,
          code_verifier: verifier,
        }),
      },
    );
    const token = exchange.ok && (await exchange.json()).access_token;
    if (typeof token !== "string" || !token)
      return popup({
        message:
          "GitHub could not exchange the sign-in code. Retry from /admin. If this persists, check the OAuth app credentials and callback URL.",
      });
    const options = {
      cache: "no-store" as const,
      redirect: "error" as const,
      headers: {
        Authorization: "Bearer " + token,
        Accept: "application/vnd.github+json",
      },
    };
    const user = await fetch("https://api.github.com/user", options);
    if (!user.ok)
      return popup({
        message: "GitHub could not verify your identity. Try signing in again.",
      });
    if (String((await user.json()).id) !== userId)
      return popup({
        message:
          "Choose the authorized GitHub account or verify CMS_GITHUB_USER_ID in Vercel.",
      });
    const access = await fetch("https://api.github.com/repos/" + repo, options);
    if (!access.ok || (await access.json()).permissions?.push !== true)
      return popup({
        message:
          "Could not verify write access to the configured repository. Check the repository name and GitHub permissions.",
      });
    return popup({ token });
  } catch {
    return popup({
      message:
        "Could not complete the request to GitHub. Try signing in again.",
    });
  }
}
