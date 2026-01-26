import { Trans } from 'react-i18next/TransWithoutContext'
import Image from "next/image";

import { getT } from '@core/i18n'
import Link from "next/link";

// import {useT} from '@core/i18n/client'


export function BoxComponent({ cls }: { cls?: string }) {
	return (
		<div className={`inline-flex flex-col items-center justify-center w-full ${cls ?? ''}`}>
			<span className="bg-app-300 dark:bg-app-300 w-full h-3">&nbsp;</span>
			<span className="bg-app-400 dark:bg-app-400 w-full h-42">&nbsp;</span>
		</div>
	);

}

export default async function HomePageSection6() {
	const { t } = await getT('home-page')

	return (
		<section className="w-full h-full bg-no-repeat pz-4 px-0 text-center pt-45 pb-20">
			<div className="w-full px-7 bg-app-100 dark:bg-app-100 rounded-xl pt-33 pb-27 overflow-hidden">
				<div className="w-full px-7">

					<div className="pz-4 px-0 text-center bg-app-200 dark:bg-app-200 rounded-xl pt-25 overflow-hidden">
						<div className="flex flex-row ps-30 pb-27">
							<div className="flex flex-col gap-3 items-start min-w-[54%] max-w-[54%] pe-5">
								<h3 className="text-start text-lg sm:text-xl md:text-2xl font-bold pb-10">{t('homeSection6Title')}</h3>
								{t('homeSection6SubTitle').split("\n").map((l: string, key: number) => {return <p className="text-justify text-base sm:text-lg md:text-xl pb-1" key={key}>{l}</p> })}
							</div>
							<div className="flex flex-col grow items-center justify-center">
								<Image
									aria-hidden
									src="/images/common/home/ServicesImage.svg"
									alt="Lisence icon"
									width={693}
									height={510}
									className="mb-[-150px]"
								/>
							</div>
						</div>

						<div className="flex flex-row gap-1">
							{[...Array(9).keys()].map((pid) => {
								return <BoxComponent
									key={pid}
								/>
							})}
						</div>
					</div>

				</div>
			</div>
		</section>
	);
}
