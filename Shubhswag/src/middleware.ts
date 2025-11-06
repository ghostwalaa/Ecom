import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';
import { auth } from '@/lib/firebase';

export function middleware(request: NextRequest) {
  const session = auth.currentUser;
  const { pathname } = request.nextUrl;

  // Protect routes that require authentication
  if (!session && (
    pathname.startsWith('/dashboard') ||
    pathname.startsWith('/profile')
  )) {
    return NextResponse.redirect(new URL('/login', request.url));
  }

  // Redirect authenticated users away from auth pages
  if (session && (
    pathname.startsWith('/login') ||
    pathname.startsWith('/register')
  )) {
    return NextResponse.redirect(new URL('/dashboard', request.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    '/dashboard/:path*',
    '/profile/:path*',
    '/login',
    '/register'
  ],
};