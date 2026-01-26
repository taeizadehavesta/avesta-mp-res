import { Trans } from 'react-i18next/TransWithoutContext'
import Image from "next/image";

import { getT } from '@core/i18n'
// import {useT} from '@core/i18n/client'


export default async function HomePageSection8() {
	const { t } = await getT('home-page')

	return (
		<section className="w-full h-full bg-no-repeat pz-4 px-0 text-center pt-27 pb-27">
			<div className="w-full px-7">

				<h2 className="text-center text-xl sm:text-2xl md:text-3xl font-bold pb-15"><Trans i18nKey="homeSection8Title" t={t}>0<span className="text-app-orange"></span>1<span className="text-app-orange">2</span>3</Trans></h2>

				<div className="flex flex-row py-2">
					<div className="flex flex-col items-center justify-center">
						<div className="h-full flex flex-col justify-between min-h-100 max-h-100 writing-mode-sideways-lr rounded-r-2xl bg-app-100 dark:bg-app-violet">
							<span className="text-center px-5 py-5 text-base sm:text-lg md:text-xl">{t('homeSee1Title')}</span>
						</div>

					</div>
					<div className="flex flex-row grow items-center min-h-125 max-h-125 justify-center">
						<div className="h-full flex flex-col rounded-2xl min-w-[40%] max-w-[40%]">
						</div>
						<div className="h-full flex flex-col items-center rounded-2xl min-w-[25%] max-w-[25%] px-5 py-15 bg-app-100 dark:bg-app-violet2">
							<span className="text-start text-lg sm:text-xl md:text-2xl pb-5">{t('homeSee2Title')}</span>
							<span className="text-justify text-xs sm:text-sm md:text-sm py-5 border-t-3">{t('homeSee2SubTitle')}</span>
							<button className="w-max text-center text-xs sm:text-sm md:text-base px-3 py-2 border-1 rounded-full">{t('homeSeeFull')}</button>
						</div>

					</div>
					<div className="flex flex-col items-center justify-center">
						<div className="h-full flex flex-col justify-between min-h-100 max-h-100 writing-mode-sideways-lr rounded-l-2xl bg-app-100 dark:bg-app-violet">
							<span className="text-center px-5 py-5 text-base sm:text-lg md:text-xl">{t('homeSee3Title')}</span>
						</div>


					</div>
				</div>

			</div>
		</section>
	);
}
