import createJsonResponse from "@/app/(API)/_Utils/createJsonResponse";
import comments from "./data";

export async function GET() {
	return createJsonResponse(comments)
}

export async function POST(request: Request) {
	let newComment = await request.json();
	newComment = {
		id: comments.length,
		...newComment,
	}
	comments.push(newComment)

	return createJsonResponse(newComment)
}

export { comments };
