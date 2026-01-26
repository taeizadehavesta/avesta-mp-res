import { NextResponse, NextRequest } from "next/server";
import acceptLanguage from 'accept-language'
import { fallbackLng, languages, cookieName, headerName } from '@core/i18n/settings'

acceptLanguage.languages(languages)


export default function routeInterceptorMiddleware(request: NextRequest): NextResponse {
	// console.log("request", request);
	console.log("Intercepting: request.url", request.url);
	if (request.nextUrl.pathname.indexOf('icon') > -1 || request.nextUrl.pathname.indexOf('chrome') > -1) return NextResponse.next()
	let lng: string | undefined | null
	if (request.cookies.has(cookieName)) lng = acceptLanguage.get(request.cookies.get(cookieName)?.value)
	if (!lng) lng = acceptLanguage.get(request.headers.get('Accept-Language'))
	// console.log("am i here 2 ?", lng);
	if (!lng) lng = fallbackLng
	// console.log("am i here 3 ?", lng);

	const lngInPath = languages.find(loc => request.nextUrl.pathname.startsWith(`/${loc}`))
	// console.log("am i here 4 ?", lngInPath);

	// Store current request url in a custom header, which you can read later
	const requestHeaders = new Headers(request.headers);
	requestHeaders.set('x-url', request.url);
	requestHeaders.set(headerName, lngInPath || lng)

	// console.log("setting x-url");

	// Redirect if lng in path is not supported
	if (
		!lngInPath &&
		!request.nextUrl.pathname.startsWith('/_next')
	) {
		return NextResponse.redirect(new URL(`/${lng}${request.nextUrl.pathname}${request.nextUrl.search}`, request.url))
	}

	// console.log("am i here 5 ?", request.headers.has('referer'));

	if (request.headers.has('referer')) {
		const refererUrl = new URL(request.headers.get('referer') || '')
		const lngInReferer = languages.find((l) => refererUrl.pathname.startsWith(`/${l}`))
		console.log("lngInReferer", lngInReferer);
		const response = NextResponse.next({ headers: requestHeaders })
		if (lngInReferer) response.cookies.set(cookieName, lngInReferer)
		return response
	}

	return NextResponse.next({
		request: {
			// Apply new request headers
			headers: requestHeaders,
		}
	});
}
