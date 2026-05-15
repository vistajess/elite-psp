import { NextRequest, NextResponse } from "next/server";
import { createServerClient } from "@supabase/ssr";

const BASE_DOMAIN = process.env.BASE_DOMAIN ?? "elite-psp.com";

function extractSlug(host: string): string | null {
  const clean = host.split(":")[0]; // strip port
  if (clean === BASE_DOMAIN || clean === `www.${BASE_DOMAIN}`) return null;
  if (clean.endsWith(`.${BASE_DOMAIN}`)) {
    return clean.slice(0, -(BASE_DOMAIN.length + 1));
  }
  if (clean.endsWith(".localhost")) {
    return clean.slice(0, -".localhost".length);
  }
  // bare localhost / dev — read ?slug= query param handled in the response below
  return null;
}

export async function middleware(request: NextRequest) {
  const { pathname, searchParams } = request.nextUrl;
  const host = request.headers.get("host") ?? "";

  // ── Supabase session refresh (keeps auth cookies current) ────────
  let response = NextResponse.next({ request });

  const supabase = createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    {
      cookies: {
        getAll() {
          return request.cookies.getAll();
        },
        setAll(cookiesToSet) {
          cookiesToSet.forEach(({ name, value }) =>
            request.cookies.set(name, value)
          );
          response = NextResponse.next({ request });
          cookiesToSet.forEach(({ name, value, options }) =>
            response.cookies.set(name, value, options)
          );
        },
      },
    }
  );

  // Refresh session without throwing — middleware must not 500
  await supabase.auth.getUser();

  // ── Host → model slug ─────────────────────────────────────────────
  const slugFromHost = extractSlug(host);
  const slugFromQuery = searchParams.get("slug"); // dev convenience
  const slug = slugFromHost ?? slugFromQuery ?? request.cookies.get("x-dev-slug")?.value ?? null;

  if (slug) {
    response.headers.set("x-model-slug", slug);
  }

  // ── Guard: /admin protected routes require auth ───────────────────
  const isProtected =
    (pathname.startsWith("/admin") || pathname.startsWith("/studio")) &&
    !pathname.startsWith("/admin/login") &&
    !pathname.startsWith("/admin/forgot-password") &&
    !pathname.startsWith("/admin/reset-password");

  if (isProtected) {
    const {
      data: { user },
    } = await supabase.auth.getUser();

    if (!user) {
      const loginUrl = request.nextUrl.clone();
      loginUrl.pathname = "/admin/login";
      return NextResponse.redirect(loginUrl);
    }
  }

  return response;
}

export const config = {
  matcher: [
    "/((?!_next/static|_next/image|favicon\\.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp)$).*)",
  ],
};
