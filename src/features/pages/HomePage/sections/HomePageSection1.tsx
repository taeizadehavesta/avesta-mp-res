import { Trans } from 'react-i18next/TransWithoutContext'
import Image from "next/image";

import { getT } from '@core/i18n'

// import {useT} from '@core/i18n/client'


export function IconComponent({ title, icon, alt, cls, cls2 }: { title: string, icon: string, alt: string, cls?: string, cls2?: string }) {
	return (
		<div className={`inline-flex flex-col items-center justify-center ${cls ?? ''}`}>
			<div className={`inline-flex flex-col items-center justify-center rounded-xl border-1 size-[90px] mb-2 ${cls2 ?? ''}`}>
				<Image
					aria-hidden
					src={icon}
					alt={alt}
					width={64}
					height={64}
				/>
			</div>
			<span className="text-center mt-1 text-xs sm:text-sm md:text-base font-bold">{title}</span>
		</div>
	);

}

export default async function HomePageSection1() {
	const { t } = await getT('home-page')

	return (
		<section className="w-full h-full bg-no-repeat pz-4 px-0 text-center pt-35 pb-7">
			<div className="w-full px-7">

				<h1 className="text-center text-3xl sm:text-4xl md:text-5xl font-bold pb-10"><Trans i18nKey="homeSection1TitleLine1" t={t}>0<span className="text-app-orange">1</span></Trans></h1>
				<h2 className="text-center text-2xl sm:text-3xl md:text-4xl font-bold pb-8">{t('homeSection1TitleLine2')}</h2>

				<h2 className="text-center text-xs sm:text-sm md:text-base font-bold pb-8 text-app-blue">{t('homeSection1SubTitleLine1')}</h2>
				<h3 className="text-center text-2xs sm:text-xs md:text-sm font-bold pb-8 text-app-orange">{t('homeSection1SubTitleLine2')}</h3>

				<div className="flex flex-row py-2">
					<div className="flex flex-col justify-between">
						<IconComponent
							icon="/images/common/home/ShipIcon.svg"
							alt="Ship icon"
							title={t('homeIcon1')}
							cls2="px-2 py-2"
						/>
						<IconComponent
							icon="/images/common/home/TruckIcon.svg"
							alt="Truck icon"
							title={t('homeIcon2')}
							cls2="px-2 py-2"
						/>
					</div>
					<div className="flex flex-col grow items-center justify-center">
						<Image
							aria-hidden
							src="/images/common/home/HomeSection1.svg"
							alt="Connections"
							width={967}
							height={295}
						/>

					</div>
					<div className="flex flex-col justify-between">
						<IconComponent
							icon="/images/common/home/AirplaneIcon.svg"
							alt="Airplane icon"
							title={t('homeIcon3')}
							cls2="px-2 py-2"
						/>
						<IconComponent
							icon="/images/common/home/TrainIcon.svg"
							alt="Train icon"
							title={t('homeIcon4')}
							cls2="px-2 py-6"
						/>

					</div>
				</div>
				<IconComponent
					icon="/images/common/home/AiIcon.svg"
					alt="Ai icon"
					title={t('homeIcon5')}
					cls2="px-2 py-2"
				/>

			</div>
		</section>
	);

}
