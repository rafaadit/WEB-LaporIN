import { NextResponse } from 'next/server';

function getUserFromCookie(request) {
  try {
    const raw = request.cookies.get('user')?.value;
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

function isAdminRole(role) {
  return role === 'admin' || role === 'super_admin';
}

function getPostLoginPath(user) {
  if (user && isAdminRole(user.role)) return '/dashboard';
  return '/home';
}

export function middleware(request) {
  const token = request.cookies.get('token')?.value;
  const user = getUserFromCookie(request);
  const { pathname } = request.nextUrl;

  const publicPaths = ['/', '/login', '/register'];
  const isPublic = publicPaths.some((p) => pathname === p || (p !== '/' && pathname.startsWith(p)));

  const adminPaths = ['/dashboard', '/admin'];
  const isAdminPath = adminPaths.some((p) => pathname.startsWith(p));

  const protectedPaths = ['/home', '/reports'];
  const isProtected = protectedPaths.some((p) => pathname.startsWith(p));

  if (token && pathname === '/') {
    return NextResponse.redirect(new URL(getPostLoginPath(user), request.url));
  }

  if (!token && isProtected) {
    const loginUrl = new URL('/login', request.url);
    loginUrl.searchParams.set('redirect', pathname);
    return NextResponse.redirect(loginUrl);
  }

  if (!token && !isPublic && !isProtected) {
    return NextResponse.redirect(new URL('/login', request.url));
  }

  if (token && (pathname === '/login' || pathname === '/register')) {
    return NextResponse.redirect(new URL(getPostLoginPath(user), request.url));
  }

  if (token && isAdminPath && !isAdminRole(user?.role)) {
    return NextResponse.redirect(new URL('/home', request.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: ['/((?!api|_next/static|_next/image|favicon.ico).*)'],
};
