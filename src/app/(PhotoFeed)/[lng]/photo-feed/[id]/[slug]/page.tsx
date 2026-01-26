import type {Metadata} from "next";
import {EldenRingBoss, EldenRingBosses} from "@/app/(PhotoFeed)/[lng]/photo-feed/EldenRingBosses";
import Image from "next/image";

type Props = { params: Promise<{ id: number; slug: string }> };

export const generateMetadata = async ({params}: Props): Promise<Metadata> => {
	const {slug} = await params;
	return {
		title: slug
	}
}

export default async function ProductsDetails({params}: Props) {
	const {id} = await params;

	const EldenRingBoss: EldenRingBoss = EldenRingBosses[id]

	return (
		<div className="h-screen-dvh w-screen-dvw mx-auto px-0 py-0 md:px-4 md:py-4">
			<div className="max-sm:w-screen-dvw sm:w-xl md:w-3xl lg:w-5xl xl:w-7xl 2xl:w-(--container-8xl) 3xl:w-(--container-10xl) max-w-screen-dvw mx-auto flex flex-col">
			{/*<div className="w-xl md:w-3xl lg:w-5xl xl:w-7xl max-w-screen-dvw mx-auto flex flex-col">*/}
				<div>
					<h1 className="text-center text-3xl folt-bold my-4">{EldenRingBoss.name}</h1>
				</div>
				<div className="text-center flex flex-col md:flex-row">
					<Image
						src={EldenRingBoss.photo}
						alt={EldenRingBoss.name}
						className="w-full object-cover aspect-square"
					/>
					<div className="w-full bg-white dark:bg-gray-900 py-4">
						<h3>Artist : {EldenRingBoss.artist}</h3>
						<h3>Location : {EldenRingBoss.location}</h3>
					</div>
				</div>
			</div>
		</div>
	);
}
