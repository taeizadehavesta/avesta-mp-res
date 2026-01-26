import createJsonResponse from "@/app/(API)/_Utils/createJsonResponse";
import { comments } from "../route";//import from router so that we change data in ram

export async function GET(request: Request, { params }: { params: Promise<{ id: string; }> }) {
	const { id } = await params;
	const comment = comments.find((comment) => comment.id === parseInt(id));
	if (comment === undefined) {
		return createJsonResponse({ error: "comment not found" }, 404, "comment not found")
	}
	return createJsonResponse(comment)
}

export async function PATCH(request: Request, { params }: { params: Promise<{ id: string; }> }) {
	const { id } = await params;
	const body = await request.json();
	console.log("body", body);
	if (!body || !body.content) {
		return createJsonResponse({ error: "Invalid body" }, 406, "Invalid request body")
	}
	const commentIndex = comments.findIndex((comment) => comment.id === parseInt(id));
	if (commentIndex === -1) {
		return createJsonResponse({ error: "comment not found" }, 404, "comment not found")
	}

	comments[commentIndex].content = body.content;

	return createJsonResponse(comments[commentIndex])
}

export async function DELETE(request: Request, { params }: { params: Promise<{ id: string; }> }) {
	const { id } = await params;
	const commentIndex = comments.findIndex((comment) => comment.id === parseInt(id));
	if (commentIndex === -1) {
		return createJsonResponse({ error: "comment not found" }, 404, "comment not found")
	}

	delete comments[commentIndex];

	return createJsonResponse({}, 410, "comment deleted")
}
