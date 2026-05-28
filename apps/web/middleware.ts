import createMiddleware from 'next-intl/middleware';
import { routing } from './lib/i18n/navigation';
import { NextRequest, NextResponse } from 'next/server';

// ============================================================
// MAINTENANCE MODE - Set to false to reopen the site publicly
// ============================================================
const MAINTENANCE_MODE = true;

const ACCESS_COOKIE_NAME = 'doha2030_access';
const ACCESS_SECRET = 'doha2030_secret_access_2024_xK9mP';

const intlMiddleware = createMiddleware(routing);

const BLOCKED_HTML = `<!DOCTYPE html>
<html lang="en" dir="ltr">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Access Blocked</title>
  <style>
    * { margin: 0; padding: 0; box-sizing: border-box; }
    body {
      min-height: 100vh;
      display: flex;
      align-items: center;
      justify-content: center;
      background: #f0f0f0;
      font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
    }
    .box {
      background: #fff;
      border: 2px solid #8D1B3D;
      border-radius: 12px;
      padding: 3rem 2.5rem;
      max-width: 460px;
      width: 90%;
      text-align: center;
      box-shadow: 0 4px 24px rgba(0,0,0,0.1);
    }
    .icon {
      font-size: 3rem;
      margin-bottom: 1rem;
    }
    h1 {
      font-size: 1.5rem;
      font-weight: 600;
      color: #8D1B3D;
      margin-bottom: 0.5rem;
    }
    .arabic {
      font-size: 1.4rem;
      font-weight: 600;
      color: #8D1B3D;
      direction: rtl;
      margin-bottom: 1.25rem;
    }
    .line {
      width: 60px;
      height: 3px;
      background: #8D1B3D;
      margin: 0 auto 1.25rem;
      border-radius: 2px;
    }
    p {
      font-size: 0.95rem;
      color: #666;
      line-height: 1.6;
    }
  </style>
</head>
<body>
  <div class="box">
    <div class="icon">&#128274;</div>
    <h1>Access Blocked</h1>
    <div class="arabic">تم حظر الوصول</div>
    <div class="line"></div>
    <p>This website is currently restricted.<br>Unauthorized access is not permitted.</p>
  </div>
</body>
</html>`;

export default function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  // If maintenance mode is off, just run i18n middleware normally
  if (!MAINTENANCE_MODE) {
    return intlMiddleware(request);
  }

  // Always allow the access API route
  if (pathname.startsWith('/api/access')) {
    return NextResponse.next();
  }

  // Always allow static assets and Next.js internals
  if (
    pathname.startsWith('/_next') ||
    pathname.startsWith('/_vercel') ||
    pathname.includes('.')
  ) {
    return NextResponse.next();
  }

  // Check for access cookie
  const accessCookie = request.cookies.get(ACCESS_COOKIE_NAME);

  if (accessCookie?.value === ACCESS_SECRET) {
    // Authorized - run normal i18n middleware
    return intlMiddleware(request);
  }

  // Not authorized - show Coming Soon page
  return new NextResponse(BLOCKED_HTML, {
    status: 503,
    headers: {
      'Content-Type': 'text/html; charset=utf-8',
      'Retry-After': '86400',
    },
  });
}

export const config = {
  matcher: [
    '/',
    '/(ar|en|zh|ja|ko|hi|th|vi|id|ms|fa|ur|bn|ta|tl|my|km|lo|ne|si)/:path*',
    '/((?!api|_next|_vercel|.*\\..*).*)',
  ],
};
