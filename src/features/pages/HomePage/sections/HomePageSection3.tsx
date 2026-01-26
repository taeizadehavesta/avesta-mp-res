import { Trans } from 'react-i18next/TransWithoutContext'
import Image from "next/image";

import { getT } from '@core/i18n'
// import {useT} from '@core/i18n/client'


export default async function HomePageSection3() {
	const { t } = await getT('home-page')

	return (
		<section className="w-full h-full bg-no-repeat pz-4 px-0 text-center pt-25 pb-43">
			<div className="w-full px-7">


				<div className="flex flex-row px-5 py-2">
					<div className="flex flex-col gap-3 items-start min-w-[61%] max-w-[61%] pe-5">
						<h2 className="text-start text-xl sm:text-2xl md:text-3xl font-bold pb-10"><Trans i18nKey="homeSection3Title" t={t}>0<span className="text-app-orange">1</span>2</Trans></h2>
						{t('homeSection3SubTitle').split("\n").map((l: string, key: number) => {return <p className="text-justify text-base sm:text-lg md:text-xl pb-1" key={key}>{l}</p> })}
						<Image
							aria-hidden
							src="/images/common/home/LinerImage.svg"
							alt=""
							width={767}
							height={59}
							className="mt-10"
						/>
					</div>
					<div className="flex flex-col grow items-center justify-center">
						<Image
							aria-hidden
							src="/images/common/home/AboutUsImage.svg"
							alt="About Us"
							width={436}
							height={584}
						/>

					</div>
				</div>


			</div>
		</section>
	);
}
