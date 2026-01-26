import type { Metadata } from "next";
import MainHeader from "@/app/(Main)/[lng]/_components/MainHeader";

import { makeBlogData } from "@core/utils/makeData";
import type { Comment, BlogData } from "@core/utils/makeData";
import { formatDate } from "@/app/_utils/Utils";

type Props = { params: Promise<{ slug: string[] }> };

export const generateMetadata = async ({ params }: Props): Promise<Metadata> => {
	const { slug } = await params;
	const postSlug = slug && slug[0] === "post" && slug[1] ? slug[1] : ""

	return {
		title: postSlug.split("-").join(" "),
		description: "List of all Blog",
	}
}

//{params}: Props
export default async function BlogPost() {

	const blogData: BlogData[] = makeBlogData(1);

	return (
		<>
			<MainHeader />
			<main className="grow flex flex-col items-center justify-center gap-8">
				{blogData.map((post: BlogData, pIndex: number) =>
					<div key={pIndex} className="flex flex-col gap-2">
						<div key={post.id} className="flex flex-col gap-2 p-4 bg-white dark:bg-app-200 shadow-lg rounded-lg max-sm:w-screen-dvw sm:w-screen-dvw md:w-screen-dvw lg:w-screen-dvw xl:w-198/200 2xl:w-198/200 3xl:w-198/200 max-w-screen-dvw h-full">
							<h1 className="text-2xl font-bold text-black dark:text-white">{post.Title}</h1>
							{post.Content.map((contentParagraph: string, cpIndex: number) =>
								<p className="grow text-gray-600 dark:text-gray-300" key={cpIndex}>{contentParagraph}</p>
							)}
							<h2 className="text-sm text-gray-500 dark:text-gray-400 text-end">{post.Author} 🕰️ {formatDate(post.PublishedDate)}{(post.comments.length ? ` 💬 ${post.comments.length} comments` : '')}</h2>
						</div>

						{post.comments.map((comment: Comment) => {
							return <div key={comment.id} className="p-4 bg-white dark:bg-app-100 shadow-lg rounded-lg max-sm:w-screen-dvw sm:w-screen-dvw md:w-screen-dvw lg:w-screen-dvw xl:w-198/200 2xl:w-198/200 3xl:w-198/200 max-w-screen-dvw">
								<h3 className="text-2xl font-bold text-black dark:text-white">{comment.CommenterName} ({comment.CommenterEmail})</h3>
								<p className="max-w-full md:max-w-3xl lg:max-w-4xl xl:max-w-5xl mt-2 text-gray-600 dark:text-gray-300">{comment.Content}</p>
								<p className="mt-4 text-sm text-gray-500 dark:text-gray-400">{formatDate(comment.PublishedDate)}</p>
							</div>
						})}
					</div>
				)}


			</main>
		</>
	)
}
