import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

export function proxy(request: NextRequest) {
    const { pathname } = request.nextUrl;

    const token = request.cookies.get('eyesight_token')?.value;
    const role = request.cookies.get('eyesight_role')?.value;

    const isAuthPage = pathname === '/login' || pathname === '/register';
    const isAdminPath = pathname.startsWith('/admin');
    const isProtectedPath = pathname.startsWith('/chat') || isAdminPath;

    // Unauthenticated user trying to access protected routes → redirect to login
    if (!token && isProtectedPath) {
        return NextResponse.redirect(new URL('/login', request.url));
    }

    // Authenticated user trying to access login/register → redirect to chat
    if (token && isAuthPage) {
        return NextResponse.redirect(new URL('/chat', request.url));
    }

    // Authenticated non-admin trying to access admin routes → redirect to chat
    if (token && isAdminPath && role !== 'ADMIN') {
        return NextResponse.redirect(new URL('/chat', request.url));
    }

    return NextResponse.next();
}

export const config = {
    matcher: ['/chat', '/admin/:path*', '/login', '/register'],
};
