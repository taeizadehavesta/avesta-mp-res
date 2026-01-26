"use client";

import {startTransition} from "react";
import {useRouter} from "next/navigation";

import figlet from "figlet";
import standard from "figlet/importable-fonts/Standard";

import {Geist, Geist_Mono} from "next/font/google";
import "@/app/globals.css";
import {twMerge} from "tailwind-merge";

figlet.parseFont("Standard", standard);

const geistSans = Geist({
	variable: "--font-geist-sans",
	subsets: ["latin"],
});

const geistMono = Geist_Mono({
	variable: "--font-geist-mono",
	subsets: ["latin"],
});

//Note: this global error only work in production (run build and start)
//This Error Boundary can't catch errors in sibling layout file. Use global-error.tsx for that
export default function GlobalErrorBoundary({error, reset}: { error: Error & { digest?: string }, reset: () => void }) {
	const errorFigletText = figlet.textSync(`!   Something Went Wrong   !`);

	const router = useRouter();
	const reload = () => {
		startTransition(() => {
			router.refresh()
			reset()
		})
	}

	return (
		<html lang="en">
		<body
			className={`${geistSans.variable} ${geistMono.variable} antialiased`}
			suppressHydrationWarning
		>
		<div className={twMerge("grid grid-rows-[1fr] items-center justify-items-center min-h-screen-dvh p-0")}>
			<div className="flex flex-col justify-center items-center gap-4 row-start-1 row-end-4 min-h-screen-dvh max-sm:w-screen-dvw sm:w-xl md:w-2xl lg:w-4xl xl:w-5xl 2xl:w-6xl 3xl:w-7xl max-w-screen-dvw">
				<main className="grow flex flex-col items-center justify-center gap-8">

					<div><pre className="ltr text-xs sm:text-sm md:text-base">{errorFigletText}</pre></div>
					<br />

					<h3>{error.message}</h3>

					<button className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 border border-blue-700 rounded" onClick={() => {reload()}}>
						Try again
					</button>


				</main>
			</div>
		</div>
		</body>
		</html>
);
}
