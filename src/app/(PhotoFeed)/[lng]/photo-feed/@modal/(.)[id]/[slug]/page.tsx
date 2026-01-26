import type {Metadata} from "next";
import {EldenRingBoss, EldenRingBosses} from "@/app/(PhotoFeed)/[lng]/photo-feed/EldenRingBosses";
import Image from "next/image";
import {Modal} from "@/app/_components/Modal";

type Props = { params: Promise<{ id: number; slug: string }> };

export const generateMetadata = async ({params}: Props): Promise<Metadata> => {
	const {slug} = await params;
	return {
		title: slug
	}
}

export default async function PhotoModal({params}: Props) {
	const {id} = await params;

	const EldenRingBoss: EldenRingBoss = EldenRingBosses[id]

	return (
		<Modal backdropClose>
			<div className="flex flex-col md:flex-row">
				<Image
					src={EldenRingBoss.photo}
					alt={EldenRingBoss.name}
					className="max-sm:w-screen-dvw sm:w-xl md:w-3xl-1/2 lg:w-5xl-1/2 xl:w-7xl-1/2 2xl:w-8xl-1/2 3xl:w-10xl-1/2 max-w-screen-dvw max-sm:h-screen-dvh sm:h-xl md:h-3xl-1/2 lg:h-5xl-1/2 xl:h-7xl-1/2 2xl:h-8xl-1/2 3xl:h-10xl-1/2 max-h-screen-dvh object-cover aspect-square"
				/>
				<div className="max-sm:w-screen-dvw sm:w-xl md:w-3xl-1/2 lg:w-5xl-1/2 xl:w-7xl-1/2 2xl:w-8xl-1/2 3xl:w-10xl-1/2 max-w-screen-dvw max-sm:h-screen-dvh sm:h-xl md:h-3xl-1/2 lg:h-5xl-1/2 xl:h-7xl-1/2 2xl:h-8xl-1/2 3xl:h-10xl-1/2 max-h-screen-dvh bg-white dark:bg-gray-900 py-4 text-center">
					<h2 className="text-xl folt-semibold">{EldenRingBoss.name}</h2>
					<h3>Artist : {EldenRingBoss.artist}</h3>
					<h3>Location : {EldenRingBoss.location}</h3>
				</div>
			</div>
		</Modal>
	);
}
