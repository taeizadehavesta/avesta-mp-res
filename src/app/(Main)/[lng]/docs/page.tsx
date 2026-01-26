import Link from "next/link";
import Image from "next/image";

import { makeDocsData } from "@core/utils/makeData";
import type { Concept, DocData } from "@core/utils/makeData";
import type { Metadata } from "next";
import Form from "next/form";
import MainHeader from "@/app/(Main)/[lng]/_components/MainHeader";
import figlet from "figlet";

export const metadata: Metadata = {
	title: process.env.APP_TITLE + " - " + "Docs list",
	description: "List of all Docs",
};

export default async function Docs({ searchParams }: { searchParams: Promise<{ filter: string }> }) {
	const docsListFigletText = figlet.textSync(`!   Docs   list   !`);

	let { filter } = await searchParams;
	filter ??= "";

	const docsData: DocData[] = makeDocsData();

	return (
		<>
			<MainHeader />
			<main className="grow flex flex-col items-center justify-center gap-8">
				<div><pre className="ltr text-xs sm:text-sm md:text-base">{docsListFigletText}</pre></div>
				<Form action="/docs" className="flex flex-row gap-4">
					<input name="filter" className="border border-solid border-black/[.08] dark:border-white/[.145]" />
					<button type="submit">filter</button>
				</Form>
				{docsData.map((feature, fIndex) => {
					return feature.concepts.filter((concept: Concept) => {
						return filter === "" || (concept.Name.indexOf(filter) !== -1)
					}).length > 0 ?
						<div key={fIndex}>
							<div className="flex items-center gap-2">
								<Image
									aria-hidden
									src="/images/common/window.svg"
									alt="Product icon"
									width={16}
									height={16}
								/>
								{feature.Name}
							</div>
							{feature.concepts.filter((concept: Concept) => {
								return filter === "" || (concept.Name.indexOf(filter) !== -1)
							}).map((concept: Concept, cIndex) => {
								return <Link
									className="flex items-center gap-2 hover:underline hover:underline-offset-4"
									href={`/docs/feature/${fIndex}/concept/${fIndex}`}
									key={cIndex}
								>
									<Image
										aria-hidden
										src="/images/common/file.svg"
										alt="Product icon"
										width={16}
										height={16}
									/>
									Docs {concept.DocName} ({concept.DocHumanReadableSize})
								</Link>


							})}
						</div>
						:
						null
				})}


			</main>
		</>
	)
}
