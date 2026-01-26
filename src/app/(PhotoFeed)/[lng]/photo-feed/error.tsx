"use client"
import {startTransition} from "react";
import {useRouter} from "next/navigation";

import figlet from "figlet";

import standard from "figlet/importable-fonts/Standard";

figlet.parseFont("Standard", standard);

//This Error Boundary can't catch errors in sibling layout file. Use global-error.tsx for that
export default function DashboardErrorBoundary({error, reset}: { error: Error & { digest?: string }, reset: () => void }) {
	const errorFigletText = figlet.textSync(`!   Dashboard Error   !`);

	const router = useRouter();
	const reload = () => {
		startTransition(() => {
			router.refresh()
			reset()
		})
	}

	return (
		<>
			<main className="grow flex flex-col items-center justify-center gap-8">

				<div><pre className="ltr text-xs sm:text-sm md:text-base">{errorFigletText}</pre></div>
				<br />

				{error.message}

				<button onClick={() => {reload()}}>Try again</button>


			</main>
		</>
	);
}
