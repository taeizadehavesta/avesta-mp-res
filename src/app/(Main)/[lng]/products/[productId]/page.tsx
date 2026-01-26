import Image from "next/image";
import Link from "next/link";
import { Metadata } from "next";
import MainHeader from "@/app/(Main)/[lng]/_components/MainHeader";

type Props = { params: Promise<{ productId: string }> };

export const generateMetadata = async ({ params }: Props): Promise<Metadata> => {
	const { productId } = await params;
	return {
		title: "Product " + productId
	}
}

export default async function ProductsDetails({ params }: Props) {
	const { productId } = await params;

	return (
		<>
			<MainHeader />
			<main className="grow flex flex-col items-center justify-center gap-8">
				<div>Product Details for {productId}</div>
				<div>
					{[...Array(3).keys()].map((rid) => {
						return <Link
							className="flex items-center gap-2 hover:underline hover:underline-offset-4"
							href={`/products/${productId}/review/${rid + 1}`}
							key={rid}
						>
							<Image
								aria-hidden
								src="/images/common/window.svg"
								alt="Product icon"
								width={16}
								height={16}
							/>
							Review {rid + 1}
						</Link>

					})}

				</div>
			</main>
		</>
	)
}
