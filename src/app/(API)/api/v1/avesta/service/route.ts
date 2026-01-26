import createJsonResponse from "@/app/(API)/_Utils/createJsonResponse";

import { getT } from '@core/i18n'
import { servicesContents } from "@core/@types/serviceContents";

export async function GET() {
	const { t } = await getT('home-page')

	let i = 0;

	const servicesContents: servicesContents = [
		{
			id: i++,
			title: t('homeListItemTitle1'),
			subtitle: t('homeListItemSubTitle1'),
			icon: "/images/common/home/ServiceIcon.svg",
		},
		{
			id: i++,
			title: t('homeListItemTitle2'),
			subtitle: t('homeListItemSubTitle2'),
			icon: "/images/common/home/ServiceIcon.svg",
		},
		{
			id: i++,
			title: t('homeListItemTitle3'),
			subtitle: t('homeListItemSubTitle3'),
			icon: "/images/common/home/ServiceIcon.svg",
		},
		{
			id: i++,
			title: t('homeListItemTitle4'),
			subtitle: t('homeListItemSubTitle4'),
			icon: "/images/common/home/ServiceIcon.svg",
		},
		{
			id: i++,
			title: t('homeListItemTitle5'),
			subtitle: t('homeListItemSubTitle5'),
			icon: "/images/common/home/ServiceIcon.svg",
		},
		{
			id: i++,
			title: t('homeListItemTitle6'),
			subtitle: t('homeListItemSubTitle6'),
			icon: "/images/common/home/ServiceIcon.svg",
		},
	]

	return createJsonResponse(JSON.stringify(servicesContents))
}
