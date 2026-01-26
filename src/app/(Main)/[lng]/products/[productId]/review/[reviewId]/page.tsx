import { notFound } from "next/navigation";
import type { Metadata } from "next";
import Link from "next/link";
import MainHeader from "@/app/(Main)/[lng]/_components/MainHeader";

export const metadata: Metadata = {
	title: {
		absolute: "Product Review"
	},
	description: "Review for Product",
};

export default async function ProductsReview({ params }: { params: Promise<{ productId: string, reviewId: string }> }) {
	const { productId, reviewId } = await params;

	if (parseInt(reviewId) < 1 || parseInt(reviewId) > 10) {
		notFound()
	}
	// if(Math.floor(Math.random() * 30) < 15){
	// 	throw new Error("You have no chance to view this review")
	// }


	return (
		<>
			<MainHeader />
			<main className="grow flex flex-col items-center justify-center gap-8">
				<Link href={`/products/${productId}/review/${parseInt(reviewId) - 1}`} replace>Prev Review</Link>
				<div>Review {reviewId} for Product {productId}</div>
				<Link href={`/products/${productId}/review/${parseInt(reviewId) + 1}`} replace>Next Review</Link>
			</main>
		</>
	)
}
