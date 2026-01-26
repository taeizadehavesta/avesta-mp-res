import figlet from "figlet";
import BackToProducts from "./BackToProducts";
import MainHeader from "@/app/(Main)/[lng]/_components/MainHeader";

//
// NOT POSSIBLE inside NotFound
//
// export const metadata: Metadata = {
// 	title: process.env.APP_TITLE + " - " + "Review Not Found",
// 	description: "List of all Docs",
// };


export default async function ReviewNotFound() {

	const reviewNotFoundFigletText = figlet.textSync(`!   Review Not Found   !`);

	return (
		<>
			<MainHeader />
			<main className="grow flex flex-col items-center justify-center gap-8">

				<div><pre className="ltr text-xs sm:text-sm md:text-base">{reviewNotFoundFigletText}</pre></div>
				<br />

				<BackToProducts />

			</main>
		</>
	);
}
