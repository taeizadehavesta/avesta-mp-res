import createJsonResponse from "@/app/(API)/_Utils/createJsonResponse";

export async function GET() {
	return createJsonResponse(`{"hello":"mahpooya"}`)
}
