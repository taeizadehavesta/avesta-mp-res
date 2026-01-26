import figlet from "figlet";

export async function GET() {
	const homeFigletText = figlet.textSync(`!   I WON   !`);

	return new Response(`${homeFigletText}`)
}
