import { Metadata } from "next";
import MainHeader from "@/app/(Main)/[lng]/_components/MainHeader";

type Props = { params: Promise<{ slug: string[] }> };

export const generateMetadata = async ({ params }: Props): Promise<Metadata> => {
	const { slug } = await params;
	return {
		title: "docs" + (slug && slug[0] === "feature" && slug[1] ? `-feature-${slug[1]}` : '') + (slug && slug[2] === "concept" && slug[3] ? `-concept-${slug[3]}` : '')
	}
}

export default async function Docs({ params }: Props) {
	const { slug } = await params;

	return (
		<>
			<MainHeader />
			<main className="grow flex flex-col items-center justify-center gap-8">
				<div>Viewing docs{slug && slug[0] === "feature" && slug[1] ? ` for feature ${slug[1]}` : ''} {slug && slug[2] === "concept" && slug[3] ? ` and concept ${slug[3]}` : ''}</div>
				<div>this page doesn&apos;t capture /meta links. that have dedicated page.</div>
			</main>
		</>
	)
}
