"use client"
import { startTransition } from "react";
import { useRouter } from "next/navigation";

import figlet from "figlet";
import standard from "figlet/importable-fonts/Standard";

figlet.parseFont("Standard", standard);

//if you put this to upper directories and if you have layout.tsx in this directory, errors flow to that nearest error.tsx in upper directories but layout.tsx of this directory is not rendered in that case. so try to put error.tsx close to page.tsx
export default function ReviewErrorBoundary({ error, reset }: { error: Error & { digest?: string }, reset: () => void }) {
	const errorFigletText = figlet.textSync(`!   Review Error   !`);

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

				<button onClick={() => {
					reload()
				}}>Try again
				</button>


			</main>
		</>
	);
}
