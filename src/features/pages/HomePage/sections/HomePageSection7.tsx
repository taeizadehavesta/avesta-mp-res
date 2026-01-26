import { Trans } from 'react-i18next/TransWithoutContext'
import Image from "next/image";

import { getT } from '@core/i18n'

// import {useT} from '@core/i18n/client'


export async function BoxComponent({ titleLine1, titleLine2key, subtitle, cls }: { titleLine1: string, titleLine2key: string, subtitle: string, cls?: string }) {
	const { t } = await getT('home-page')

	return (
		<div className={`w-full inline-flex flex-col items-center justify-center bg-app-50 dark:bg-transparent dark:bg-radial-[#45187D80,#1B123080] rounded-xl pt-5 pb-10 px-4 border-s-1 border-app-light w-1/3 ${cls ?? ''}`}>
			<div className={`w-full inline-flex flex-col items-start justify-center rounded-full pt-0 ps-25 pe-5 border-s-1 border-app-light`}>
				<span className="text-start text-xs sm:text-sm md:text-base pb-7">{titleLine1}</span>
				<span className="text-start text-xs sm:text-sm md:text-base"><Trans i18nKey={titleLine2key} t={t}>0<span className="text-app-orange">1</span></Trans></span>
			</div>
			<span className="text-justify text-xs sm:text-sm md:text-base px-6 pt-10">{subtitle}</span>
		</div>
	);

}

export default async function HomePageSection7() {
	const { t } = await getT('home-page')

	return (
		<section className="w-full h-full bg-no-repeat pz-4 px-0 text-center pt-10 pb-10">
			<div className="w-full px-7">

				<h2 className="text-center text-xl sm:text-2xl md:text-3xl font-bold pb-15"><Trans i18nKey="homeSection7Title" t={t}><span className="text-app-orange"></span>0<span className="text-app-orange">1</span>3</Trans></h2>

				<div className="flex flex-row-reverse gap-4 py-2">
					<BoxComponent
						titleLine1={t('homeRecommendation1TitleLine1')}
						titleLine2key={'homeRecommendation1TitleLine2'}
						subtitle={t('homeRecommendation1SubTitle')}
					/>
					<BoxComponent
						titleLine1={t('homeRecommendation2TitleLine1')}
						titleLine2key={'homeRecommendation2TitleLine2'}
						subtitle={t('homeRecommendation2SubTitle')}
					/>
					<BoxComponent
						titleLine1={t('homeRecommendation3TitleLine1')}
						titleLine2key={'homeRecommendation3TitleLine2'}
						subtitle={t('homeRecommendation3SubTitle')}
					/>

				</div>

			</div>
		</section>
	);
}
