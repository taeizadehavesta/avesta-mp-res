import figlet from "figlet";
import MainHeader from "@/app/(Main)/[lng]/_components/MainHeader";


export default async function Home() {
	const loading = figlet.textSync(`Loading   ...`);

	return (
		<>
			<MainHeader />
			<main className="grow flex flex-col items-center justify-center gap-8">

				<div><pre className="ltr text-xs sm:text-sm md:text-base">{loading}</pre></div>


			</main>
		</>
	);
}
