import routeInterceptorMiddleware from "@core/next/routeInterceptorMiddleware";
import { NextResponse, NextRequest } from "next/server";

export const config = {
	// matcher: '/:lng*'
	matcher: ['/((?!api|_next/static|_next/image|images|assets|favicon.ico|sw.js|site.webmanifest).*)']
}

export function middleware(request: NextRequest): NextResponse {
	return routeInterceptorMiddleware(request);
}
