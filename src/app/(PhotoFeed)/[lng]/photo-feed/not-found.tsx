import Link from "next/link";
import Image from "next/image";

import figlet from "figlet";

export default function NotFound() {
	const notFoundFigletText = figlet.textSync(`!   404 Not Found   !`);

	return (
		<>
			<main className="grow flex flex-col items-center justify-center gap-8">

				<div><pre className="ltr text-xs sm:text-sm md:text-base">{notFoundFigletText}</pre></div>
				<br />

				<Link
					className="flex items-center gap-2 hover:underline hover:underline-offset-4"
					href="/"
				>
					<Image
						aria-hidden
						src="/images/common/file.svg"
						alt="File icon"
						width={16}
						height={16}
					/>
					Navigate to Home
				</Link>

			</main>
		</>
	);
}
