import textHtmlContentType from "./textHtmlContentType";

export default function createResponse(content: any, responseStatusCode?: number, responseStatusText?: string): Response {
	return new Response(content, {
		status: responseStatusCode,
		statusText: responseStatusText,
		headers: {
			...textHtmlContentType.headers,
		},
	});
}
