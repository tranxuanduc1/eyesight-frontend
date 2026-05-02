import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

export function proxy(request: NextRequest) {
    const { pathname } = request.nextUrl;

    if (pathname.startsWith('/api/proxy')) {
        if (pathname === '/api/proxy/chatbot/message') {
            return NextResponse.next();
        }
        const path = pathname.replace('/api/proxy', '');
        const target = `${process.env.API_BASE_URL}${path}${request.nextUrl.search}`;
        return NextResponse.rewrite(target);
    }

    const token = request.cookies.get('eyesight_token')?.value;
    const role = request.cookies.get('eyesight_role')?.value;

    const isAuthPage = pathname === '/login' || pathname === '/register';
    const isAdminPath = pathname.startsWith('/admin');
    const isProtectedPath = pathname.startsWith('/chat') || isAdminPath;

    if (!token && isProtectedPath) {
        return NextResponse.redirect(new URL('/login', request.url));
    }

    if (token && isAuthPage) {
        return NextResponse.redirect(new URL('/chat', request.url));
    }

    if (token && isAdminPath && role !== 'ADMIN') {
        return NextResponse.redirect(new URL('/chat', request.url));
    }

    return NextResponse.next();
}

export const config = {
    matcher: ['/api/proxy/:path*', '/chat', '/admin/:path*', '/login', '/register'],
};
