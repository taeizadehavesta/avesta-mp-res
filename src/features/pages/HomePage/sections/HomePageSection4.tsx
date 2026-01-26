import { Trans } from 'react-i18next/TransWithoutContext'
import Image from "next/image";

import { getT } from '@core/i18n'
import { IconComponent } from "@pages/HomePage/sections/HomePageSection1";

// import {useT} from '@core/i18n/client'


export function InfoComponent({ title, num, cls }: { title: string, num: string, cls?: string }) {
	return (
		<div className={`inline-flex flex-col items-center justify-center ${cls ?? ''}`}>
			<span className="text-center mt-1 text-lg sm:text-xl md:text-2xl font-bold ltr">{num}</span>
			<span className="text-center mt-1 text-base sm:text-lg md:text-xl">{title}</span>
		</div>
	);

}

export default async function HomePageSection4() {
	const { t } = await getT('home-page')

	return (
		<section className="w-full h-full bg-no-repeat pz-4 px-0 text-center pt-10 pb-16">
			<div className="w-full px-7">


				<div className="flex flex-row px-5 py-10">
					<div className="flex flex-col items-start justify-center min-w-[10%] max-w-[10%]">
						<InfoComponent
							title={t('homeStatsItemTitleSub2')}
							num={t('homeStatsItemTitle2')}
							cls="pb-15"
						/>
						<InfoComponent
							title={t('homeStatsItemTitleSub5')}
							num={t('homeStatsItemTitle5')}
						/>


					</div>
					<div className="flex flex-col gap-3 items-start pe-5 min-w-[45%] max-w-[45%]">
						<InfoComponent
							title={t('homeStatsItemTitleSub1')}
							num={t('homeStatsItemTitle1')}
							cls="pb-10 ps-10"
						/>
						<InfoComponent
							title={t('homeStatsItemTitleSub3')}
							num={t('homeStatsItemTitle3')}
							cls="pb-10 ps-30"
						/>
						<InfoComponent
							title={t('homeStatsItemTitleSub4')}
							num={t('homeStatsItemTitle4')}
							cls="ps-10"
						/>

					</div>
					<div className="flex flex-col grow gap-3 items-start py-0">
						<h2 className="text-start text-xl sm:text-2xl md:text-3xl font-bold pb-10"><Trans i18nKey="homeSection4Title" t={t}>0<span className="text-app-orange">1</span>2</Trans></h2>
						{t('homeSection4SubTitle').split("\n").map((l: string, key: number) => {return <p className="text-justify text-base sm:text-lg md:text-xl pb-3" key={key}>{l}</p> })}
					</div>
				</div>


			</div>
		</section>
	);
}
