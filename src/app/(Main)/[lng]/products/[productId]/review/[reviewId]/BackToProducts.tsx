"use client"
import { usePathname } from "next/navigation";
import Link from "next/link";
import Image from "next/image"

import { Helmet, HelmetProvider } from "@dr.pogodin/react-helmet"

// import {Metadata} from "next";
//
// NOT POSSIBLE inside client components
//
// export const generateMetadata = async (): Promise<Metadata> => {
// 	const pathname = usePathname();
// 	const [, , productId, , reviewId] = pathname.split("/");
// 	const {slug} = await params;
// 	return {
// 		title: "review-" + reviewId + "not-found"
// 	}
// }


export default function BackToProducts() {
	const pathname = usePathname();
	const [, , productId, , reviewId] = pathname.split("/");
	//WE CAN USE NEW WORKAROUND OF USING THAT HEADER WE SET IN MIDDLEWARE BUT WE KEEP THIS FOR EXAMPLE ONLY


	return (
		<>
			<HelmetProvider>
				<Helmet>
					<title>{"review-" + reviewId + "-not-found"}</title>
					<meta name="description" content={"review:" + reviewId + " is out of bound(max reviews are 100)"} />
					<meta name="author" content={process.env.NEXT_PUBLIC_APP_AUTHOR} />
				</Helmet>
				<Link
					className="flex items-center gap-2 hover:underline hover:underline-offset-4"
					href={`/products/${productId}`}
				>
					<Image
						aria-hidden
						src="/images/common/file.svg"
						alt="File icon"
						width={16}
						height={16}
					/>
					Navigate to Product
				</Link>

			</HelmetProvider>

		</>
	);
}
