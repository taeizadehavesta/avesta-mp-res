'use client'

import figlet from "figlet";
// figlet.preloadFonts(["Standard", "Ghost"]);

import standard from "figlet/importable-fonts/Standard";
import {useRouter} from "next/navigation";

figlet.parseFont("Standard", standard);

export default function ClientComp() {
	const router = useRouter()

	// eslint-disable-next-line @typescript-eslint/no-unused-vars
	const handleClick = (event: React.MouseEvent<HTMLPreElement, MouseEvent>): void => {
		router.push("/docs") // goto
		// router.replace("/docs") // redirect
	}


	const homeFigletText = figlet.textSync(`Client!`);

	return (
		<div><pre className="ltr text-xs sm:text-sm md:text-base" onClick={handleClick}>{homeFigletText}</pre></div>
	);
}
