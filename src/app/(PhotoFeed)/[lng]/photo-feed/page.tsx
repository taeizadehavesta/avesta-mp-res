import type {Metadata} from "next";

import figlet from "figlet";
import PhotoFeedHeader from "@/app/(PhotoFeed)/[lng]/_components/PhotoFeedHeader";
import {EldenRingBosses} from "@/app/(PhotoFeed)/[lng]/photo-feed/EldenRingBosses";
import Link from "next/link";
import Image from "next/image";
// import ClientComp from "@/app/_components/ClientComp";

export const metadata: Metadata = {
	title: "PhotoFeed",
	description: "PhotoFeed Page of our website",
};

export default async function PhotoFeed() {
	const dashboardFigletText = figlet.textSync(`!  Photos   !`);

	return (
		<div className="flex flex-col justify-center items-center gap-4 max-sm:w-screen-dvw sm:w-xl md:w-3xl lg:w-5xl xl:w-7xl 2xl:w-8xl 3xl:w-10xl max-w-screen-dvw">
			<PhotoFeedHeader />
			<div><pre className="ltr text-xs sm:text-sm md:text-base">{dashboardFigletText}</pre></div>
			<div className="grid grid-cols-1 md:grid-cols-3 xl:grid-cols-5 gap-4">
				{EldenRingBosses.map((boss) => (
					<Link href={`/photo-feed/${boss.id}/${boss.slug}`} key={boss.id}>
						<Image
							src={boss.photo}
							alt={boss.name}
							width="256"
							height="256"
							className="w-full object-cover aspect-square"
						/>
					</Link>
				))}
			</div>
		</div>
	);
}
