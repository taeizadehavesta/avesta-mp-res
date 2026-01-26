import { headers } from "next/headers";

import { twMerge } from 'tailwind-merge'
import Link from "@core/components/Link";
import Image from "next/image";

import MainFooter from "@/app/(Main)/[lng]/_components/MainFooter";


export default async function AuthTemplate({ children, }: Readonly<{ children: React.ReactNode; }>) {


	// p-8 pb-20 sm:p-20
	return (
		<div className={twMerge("grid grid-rows-[1fr] items-center justify-items-center min-h-screen-dvh p-0")}>
			<div className="flex flex-col justify-center items-center w-full max-w-screen-dvw">
				<div className="flex flex-col justify-center items-center gap-4 row-start-1 row-end-4 min-h-screen-dvh max-sm:w-screen-dvw sm:w-xl md:w-2xl lg:w-4xl xl:w-5xl 2xl:w-6xl 3xl:w-7xl max-w-screen-dvw">
					{children}
				</div>
				<MainFooter />
			</div>
		</div>
	);
}
