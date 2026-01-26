import { headers } from "next/headers";
import Image from "next/image";

import Link from "@core/components/Link";
import { HeaderItem } from "@core/@types/headerLinks";
import { getT } from "@core/i18n";

import { twMerge } from "tailwind-merge";


async function getHeaderLinks(t: Function) {
	const links: HeaderItem[] = [
		{
			type: "logo",
			iconPath: "/images/common/LogoContainerDark.svg",
			cls: "hidden dark:block",
		},
		{
			type: "logo",
			iconPath: "/images/common/LogoContainerLight.svg",
			cls: "dark:hidden",
		},
		{
			type: "link",
			name: t('HeaderItem1'),
			path: "/",
		},
		{
			type: "link",
			name: t('HeaderItem2'),
			path: "/blog",
		},
		{
			type: "link",
			name: t('HeaderItem3'),
			path: "/blog",
		},
		{
			type: "link",
			name: t('HeaderItem4'),
			path: "/blog",
		},
		{
			type: "link",
			name: t('HeaderItem5'),
			path: "/photo-feed",
		},
		{
			type: "link",
			name: t('HeaderItem6'),
			path: "/photo-feed",
		},
		{
			type: "link",
			name: t('HeaderItem7'),
			path: "/photo-feed",
		},
		/*
				{
					type: "link",
					name: "Products",//Products
					path: "/products",
					iconPath: "/images/common/file.svg",
				},
				{
					type: "link",
					name: "Documentations",
					path: "/docs",
					iconPath: "/images/common/file.svg",
				},
				{
					type: "link",
					name: "Metas",
					path: "/metas",
					iconPath: "/images/common/file.svg",
				},
				{
					type: "link",
					name: "Blog",
					path: "/blog",
					iconPath: "/images/common/file.svg",
				},
				{
					type: "link",
					name: "Dashboard",
					path: "/dashboard",
					iconPath: "/images/common/file.svg",
				},
				{
					type: "link",
					name: "Gallary",
					path: "/photo-feed",
					iconPath: "/images/common/file.svg",
				},
				{
					type: "separator",
				},
				{
					type: "link",
					name: "Login",
					path: "/login",
					iconPath: "/images/common/window.svg",
				},
				{
					type: "link",
					name: "Register",
					path: "/register",
					iconPath: "/images/common/file.svg",
				},
		*/
	];
	return links;
}


export default async function MainHeader() {
	const { t } = await getT('header')

	const headersList = await headers();
	const headerURL = headersList.get('x-url') || "";
	const currentURL = new URL(headerURL);
	const pathname = currentURL.pathname;

	const links = await getHeaderLinks(t);

	return <header className="flex flex-row gap-10 items-center bg-app-header dark:bg-app-header rounded-full mt-5 py-3 ps-10 pe-10 md:py-5 md:ps-15 md:pe-15 max-sm:w-screen-dvw sm:w-xl md:w-2xl lg:w-4xl xl:w-5xl 2xl:w-6xl 3xl:w-7xl max-w-screen-dvw">
		{links.map((link, index) => {
				return link.type === "link" ?
					<Link className={twMerge("flex flex-row gap-2 ", (pathname === link.path) ? "underline underline-offset-4" : "")} href={link.path} key={index}>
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
					link.type === "logo" ?
						<Image
							aria-hidden
							src={link.iconPath}
							alt="logo"
							width={68}
							height={36}
							key={index}
							className={link.cls ?? undefined}
						/>
						:
						<div className="grow" key={index}></div>
			}
		)}
	</header>


}
