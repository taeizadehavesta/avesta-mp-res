import Link from "next/link";
import {headers} from "next/headers";
import Image from "next/image";
import {twMerge} from "tailwind-merge";
import {HeaderItem, LinkHeaderItem} from "@core/@types/headerLinks";


const links: HeaderItem[] = [
	// {
	// 	type: "link",
	// 	name: "Home",
	// 	path: "/",
	// },
];


export default async function PhotoFeedHeader({backLink} : {backLink?: LinkHeaderItem}) {
	const headersList = await headers();
	const headerURL = headersList.get('x-url') || "";
	const currentURL = new URL(headerURL);
	const pathname = currentURL.pathname;

	backLink ??= {
		type: "link",
		name: "back to Home",
		path: "/",
	}

	return <header className="flex flex-row gap-8 justify-between items-center py-2 ps-2 pe-2 md:py-4 md:ps-4 md:pe-4 max-sm:w-screen-dvw sm:w-xl md:w-3xl lg:w-5xl xl:w-7xl 2xl:w-8xl 3xl:w-10xl max-w-screen-dvw">
		<div className="flex flex-row gap-8 justify-center items-center"><Link className="self-start" href={backLink.path} key={"home"}>← {backLink.name}</Link></div>
		<div className="flex flex-row gap-8 justify-center items-center">
			{links.map((link, index) => {
					return link.type === "link" ?
						<Link className={twMerge("flex flex-row gap-2 ", (pathname === link.path) ? "underline" : "")} href={link.path} key={index}>
							{link.iconPath &&
								<Image
									aria-hidden
									src={link.iconPath}
									alt="File icon"
									width={16}
									height={16}
								/>
							}
							{link.name}
						</Link>
						:
						<div className="grow key={index}"></div>
				}
			)}
		</div>
	</header>


}
