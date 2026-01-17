import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'

export function middleware(request: NextRequest) {
  // Check if the request is for admin routes
  if (request.nextUrl.pathname.startsWith('/admin')) {
    // Skip middleware for admin login page
    if (request.nextUrl.pathname === '/adminlogin') {
      return NextResponse.next()
    }

    // Check for admin token in cookies or headers
    const adminToken = request.cookies.get('adminToken')?.value ||
      request.headers.get('authorization')

    if (!adminToken) {
      // Redirect to admin login if no token
      return NextResponse.redirect(new URL('/adminlogin', request.url))
    }
  }

  return NextResponse.next()
}

export const config = {
  matcher: '/admin/:path*'
}