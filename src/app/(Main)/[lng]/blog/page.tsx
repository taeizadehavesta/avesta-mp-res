import Link from "next/link";

import type { Metadata } from "next";
import Form from "next/form";
import MainHeader from "@/app/(Main)/[lng]/_components/MainHeader";

import { makeBlogData } from "@core/utils/makeData";
import type { BlogData } from "@core/utils/makeData";
import { formatDate } from "@/app/_utils/Utils";
import figlet from "figlet";


export const metadata: Metadata = {
	title: "Blog",
	description: "List of all Blog",
};

export default async function Blog({ searchParams }: { searchParams: Promise<{ filter: string }> }) {
	const blogFigletText = figlet.textSync(`!   Blog   !`);

	let { filter } = await searchParams;
	filter ??= "";

	const blogData: BlogData[] = makeBlogData();

	return (
		<>
			<MainHeader />
			<main className="grow flex flex-col items-center justify-center gap-8">
				<div><pre className="ltr text-xs sm:text-sm md:text-base">{blogFigletText}</pre></div>
				<Form action="/blog" className="flex flex-row gap-4">
					<input name="filter" className="border border-solid border-black/[.08] dark:border-white/[.145]" />
					<button type="submit">filter</button>
				</Form>
				<div className="grid max-xl:grid-cols-1 xl:grid-cols-2 gap-4">
					{blogData.filter((post) => {
						return filter === "" || (post.Title.indexOf(filter) !== -1)
					}).map((post, pIndex) =>
						<div key={pIndex}>
							<div key={post.id} className="flex flex-col gap-2 p-4 bg-white dark:bg-app-200 shadow-lg rounded-lg max-sm:w-screen-dvw sm:w-screen-dvw md:w-screen-dvw lg:w-screen-dvw xl:w-198/200 2xl:w-198/200 3xl:w-198/200 max-w-screen-dvw h-full">
								<Link className="hover:underline hover:underline-offset-4" href={`/blog/post/${post.Title.toLowerCase().split(" ").join("-")}`}>
									<h1 className="text-2xl font-bold text-black dark:text-white">{post.Title}</h1>
								</Link>
								<p className="grow text-gray-600 dark:text-gray-300">{post.Summary}</p>
								<h2 className="text-sm text-gray-500 dark:text-gray-400 text-end">{post.Author} 🕰️ {formatDate(post.PublishedDate)}{(post.comments.length ? ` 💬 ${post.comments.length} comments` : '')}</h2>
							</div>
						</div>
					)}
				</div>


			</main>
		</>
	)
}
