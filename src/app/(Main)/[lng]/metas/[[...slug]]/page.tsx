import MainHeader from "@/app/(Main)/[lng]/_components/MainHeader";

export default async function Docs({ params }: { params: Promise<{ slug: string[] }> }) {
	const { slug } = await params;

	return (
		<>
			<MainHeader />
			<main className="grow flex flex-col items-center justify-center gap-8">
				<div>Viewing metas{slug && slug[0] === "feature" && slug[1] ? ` for feature ${slug[1]}` : ''} {slug && slug[2] === "concept" && slug[3] ? ` and concept ${slug[3]}` : ''}</div>
				<div>this page capture /meta links too. without any more slugs. so this route can&apos;t have list (or the list must be rendered here when slug.length is 0)</div>
			</main>
		</>
	)
}
