import { headers } from "next/headers";
import Image from "next/image";

import Link from "@core/components/Link";
import { FooterItem } from "@core/@types/footerLinks";
import { getT } from "@core/i18n";

import { twMerge } from "tailwind-merge";


async function getFooterLinks(t: Function) {
	const links: FooterItem[] = [
		{
			type: "link",
			name: t('MenuItem1'),
			path: "/",
		},
		{
			type: "link",
			name: t('MenuItem2'),
			path: "/blog",
		},
		{
			type: "link",
			name: t('MenuItem3'),
			path: "/blog",
		},
		{
			type: "link",
			name: t('MenuItem4'),
			path: "/blog",
		},
		{
			type: "link",
			name: t('MenuItem5'),
			path: "/photo-feed",
		},
		{
			type: "link",
			name: t('MenuItem6'),
			path: "/photo-feed",
		},
		{
			type: "link",
			name: t('MenuItem7'),
			path: "/photo-feed",
		},
/*
		{
			type: "link",
			name: t('MenuItem2'),
			path: "/products",
		},
		{
			type: "link",
			name: t('MenuItem3'),
			path: "/docs",
		},
		{
			type: "link",
			name: t('MenuItem4'),
			path: "/metas",
		},
		{
			type: "link",
			name: t('MenuItem5'),
			path: "/blog",
		},
		{
			type: "link",
			name: t('MenuItem6'),
			path: "/dashboard",
		},
		{
			type: "link",
			name: t('MenuItem7'),
			path: "/photo-feed",
		},
*/

	];
	return links;
}


export default async function MainFooter() {
	const { t } = await getT('footer')

	const headersList = await headers();
	const headerURL = headersList.get('x-url') || "";
	const currentURL = new URL(headerURL);
	const pathname = currentURL.pathname;

	const links = await getFooterLinks(t);

	return <footer className="row-start-3 flex flex-col gap-6 pb-4 pt-4 px-50 min-w-full">
		<div className="flex gap-3 min-w-3xs max-w-2xs min-w-full">
			<Image
				aria-hidden
				src="/images/common/LogoContainerDark.svg"
				alt="logo"
				width={143}
				height={76}
				className="hidden dark:block"
			/>
			<Image
				aria-hidden
				src="/images/common/LogoContainerLight.svg"
				alt="logo"
				width={143}
				height={76}
				className="dark:hidden"
			/>
		</div>
		<div className="flex flex-row gap-2 flex-wrap min-w-3xs max-w-2xs min-w-full">
			<div className="flex flex-col gap-3 min-w-[20%] max-w-[20%]">
				<div className="text-lg text-app-orange pb-2">{t('MenusTitle')}</div>
				{links.map((link, index) => {
						return link.type === "link" ?
							<Link className={twMerge("flex flex-row gap-2 ", (pathname === link.path) ? "underline underline-offset-4" : "")} href={link.path} key={index}>
								{link.name}
							</Link>
							:
							<div className="grow" key={index}></div>
					}
				)}
			</div>
			<div className="flex flex-col gap-3 min-w-[20%] max-w-[20%]">
				<div className="text-lg text-app-orange pb-2">{t('Address1Title')}</div>
				{t('Address1SubTitle').split("\n").map((l: string, key: number) => {return <h5 className="pb-1" key={key}>{l}</h5> })}
			</div>
			<div className="flex flex-col gap-3 min-w-[20%] max-w-[20%]">
				<div className="text-lg text-app-orange pb-2">{t('Address2Title')}</div>
				{t('Address2SubTitle').split("\n").map((l: string, key: number) => {return <h5 className="pb-1" key={key}>{l}</h5> })}
			</div>
			<div className="flex flex-col grow gap-3 min-w-3xs text-center">
				<div className="text-app-orange pb-40">{t('Office1')}</div>
				<div className="text-app-orange">{t('Office2')}</div>
			</div>
		</div>
	</footer>
}
