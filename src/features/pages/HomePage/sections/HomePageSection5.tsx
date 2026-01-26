import { Trans } from 'react-i18next/TransWithoutContext'
import Image from "next/image";

import { getT } from '@core/i18n'

// import {useT} from '@core/i18n/client'


export function BoxComponent({ title, subtitle, icon, alt, cls }: { title: string, subtitle: string, icon: string, alt: string, cls?: string }) {
	return (
		<div className={`inline-flex flex-col items-center justify-center bg-app-50 dark:bg-transparent dark:bg-radial-[#45187D66,#0A011F66] rounded-xl pt-7 pb-15 border-s-1 border-app-purple w-1/4 ${cls ?? ''}`}>
			<Image
				aria-hidden
				src={icon}
				alt={alt}
				width={78}
				height={78}
				className="bg-white dark:bg-transparent rounded-full p-1"
			/>
			<span className="text-center mt-1 text-base sm:text-lg md:text-xl pb-5 pt-2">{title}</span>
			<span className="text-center mt-1 text-base sm:text-lg md:text-xl px-10">{subtitle}</span>
		</div>
	);

}

export default async function HomePageSection5() {
	const { t } = await getT('home-page')

	return (
		<section className="w-full h-full bg-no-repeat pz-4 px-0 text-center pt-30 pb-50">
			<div className="w-full px-7">

				<h2 className="text-center text-xl sm:text-2xl md:text-3xl font-bold pb-10"><Trans i18nKey="homeSection5Title" t={t}><span className="text-app-orange">0</span>1<span className="text-app-orange">2</span>3</Trans></h2>
				{t('homeSection5SubTitle').split("\n").map((l: string, key: number) => {return <p className="text-center sm:text-lg md:text-xl font-bold pb-3" key={key}>{l}</p> })}

				<div className="flex flex-row-reverse gap-4 pt-23">
					<BoxComponent
						icon="/images/common/home/ProductivityAndProduction1.svg"
						alt=""
						title={t('homeWhyUsItemTitle1')}
						subtitle={t('homeWhyUsItemTitleSub1')}
					/>
					<BoxComponent
						icon="/images/common/home/ProductivityAndProduction2.svg"
						alt=""
						title={t('homeWhyUsItemTitle2')}
						subtitle={t('homeWhyUsItemTitleSub2')}
					/>
					<BoxComponent
						icon="/images/common/home/ProductivityAndProduction3.svg"
						alt=""
						title={t('homeWhyUsItemTitle3')}
						subtitle={t('homeWhyUsItemTitleSub3')}
					/>
					<BoxComponent
						icon="/images/common/home/ProductivityAndProduction4.svg"
						alt=""
						title={t('homeWhyUsItemTitle4')}
						subtitle={t('homeWhyUsItemTitleSub4')}
					/>
				</div>

			</div>
		</section>
	);
}
