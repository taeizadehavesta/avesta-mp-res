import Link from "next/link";
import Image from "next/image";
import type { Metadata } from "next";
import MainHeader from "@/app/(Main)/[lng]/_components/MainHeader";

export const metadata: Metadata = {
	title: "Products",
	description: "Products list",
};

export default function Products() {
	return (
		<>
			<MainHeader />
			<main className="grow flex flex-col items-center justify-center gap-8">
				<div>Products list</div>
				{[...Array(7).keys()].map((pid) => {
					return <Link
						className="flex items-center gap-2 hover:underline hover:underline-offset-4"
						href={`/products/${pid + 1}`}
						key={pid}
					>
						<Image
							aria-hidden
							src="/images/common/window.svg"
							alt="Product icon"
							width={16}
							height={16}
						/>
						Products {pid + 1}
					</Link>

				})}


			</main>
		</>
	)
}
