import applicationJsonContentType from "./applicationJsonContentType";

export default function createJsonResponse(content: any, responseStatusCode?: number, responseStatusText?: string): Response {
	return typeof content === "string" ?
		new Response(content, {
			status: responseStatusCode,
			statusText: responseStatusText,
			headers: {
				...applicationJsonContentType.headers,
			},
		})
		:
		Response.json(content, { status: responseStatusCode, statusText: responseStatusText })
}
