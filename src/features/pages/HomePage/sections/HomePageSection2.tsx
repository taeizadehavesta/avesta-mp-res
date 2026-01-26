'use client'

import { useState, useEffect } from 'react'

import { Trans } from 'react-i18next/TransWithoutContext'
import Image from "next/image";

// import {getT} from '@core/i18n'
import { useT } from '@core/i18n/client'

import { servicesContents, servicesContent } from "@core/@types/serviceContents";

import { useQuery } from '@tanstack/react-query';
import { BoxComponent } from "@pages/HomePage/sections/HomePageSection6";


async function fetchApi(input: RequestInfo | URL, init?: RequestInit) {
	return window.fetch(input, {
		// We want to make sure that the referrer is not sent to other domains.
		...init
	});
}

export const useServices = () => {
	return useQuery({
		queryKey: ['services'],
		queryFn: async () => {
			const response = await fetchApi('/api/v1/avesta/service', {
				headers: {
					"Content-Type": "application/json"
				}
			});

			if (!response.ok) {
				throw new Error('Failed to fetch services');
			}

			return response.json();
		},
		staleTime: 5 * 60 * 1000,
	});
};

export default function HomePageSection2() {
	const { t } = useT('home-page')
	// const {t} = await getT('home-page')

	const [curServicesSelected, setCurServicesSelected] = useState(0)

	const { data: servicesContentsData = [], isLoading, isError } = useServices();

	/*
	// const servicesContents = await fetch('/api/v1/avesta/service')
	const [servicesContents, setServicesContents] = useState<servicesContents>([])

	useEffect(() => {
		fetchApi('/api/v1/avesta/service', {
			headers: {
				"Content-Type": "application/json"
			}
		}).then((res) => res.json()).then((result) => {
			// console.log("result", result);
			setServicesContents(result)
		});
	}, [])
	*/

	console.log("servicesContentsData", servicesContentsData);


	return (
		<section className="w-full h-full bg-no-repeat pz-4 px-0 text-center bg-app-50 dark:bg-app-100 rounded-xl pt-32 pb-10 overflow-hidden">
			<div className="w-full px-7">

				<h2 className="text-center text-xl sm:text-2xl md:text-3xl font-bold pb-20"><Trans i18nKey="homeSection2Title" t={t}>0<span className="text-app-orange">1</span>2</Trans></h2>

				<div className="flex flex-row px-5 py-2">
					<div className={`flex flex-col gap-4 items-start min-w-[37%] max-w-[37%]`}>
						{(isLoading) && <div role="status" className="w-full animate-pulse">
							<div className="w-full flex flex-row justify-center items-center">
								<div className="w-2 h-8 bg-neutral-quaternary rounded-full mb-4 ml-2"></div>
								<div className="w-full h-2.5 bg-neutral-quaternary rounded-full mb-4"></div>
							</div>
							{[...Array(6).keys()].map((pid) => {
								return <div className="w-full flex flex-row justify-center items-center" key={pid} >
									<div className="w-2 h-8 bg-neutral-quaternary rounded-full mb-4 ml-2"></div>
									<div className="w-full h-2.5 bg-neutral-quaternary rounded-full mb-4"></div>
								</div>
							})}
						</div>}
						{(isError) && <div>Error loading services</div>}

						{servicesContentsData.map((service: servicesContent, key: number) => (
							// key === curServicesSelected ?
							<div className={`inline-flex flex-col items-start border-s-5 ${key === curServicesSelected ? 'border-orange-400' : ''} ps-3 justify-center`} key={key} data-content-index={key} onClick={() => {setCurServicesSelected(key)}}>
								<div className={"inline-flex flex-row text-center  mt-1 text-xs sm:text-sm md:text-base"}>
									<Image
										aria-hidden
										src="/images/common/home/ServiceIcon.svg"
										alt="Service icon"
										width={45}
										height={37}
										className={`${key !== curServicesSelected ? 'max-w-[0] max-h-[0]' : 'max-w-max max-h-max'} pb-7 transition-all transition-shrinking overflow-hidden`}
									/>
									<span className="inline-flex flex-row text-base sm:text-lg md:text-xl font-bold ps-3 mt-1">{service.title}</span>
								</div>
								<p className={`text-justify ps-3 mt-1 text-xs sm:text-sm md:text-base ${key !== curServicesSelected ? 'max-w-[0] max-h-[0]' : 'max-w-max max-h-max'} transition-all transition-shrinking overflow-hidden`}>{service.subtitle}</p>
							</div>
							// :
							// <div className="inline-flex flex-col items-center justify-center" key={key} onClick={() => {setCurServicesSelected(key)}}>
							// 	<span className="text-center border-s-5 ps-3 mt-1 text-xs sm:text-sm md:text-base">{t('homeListItemTitle2')}</span>
							// </div>
						))}


					</div>
					<div className="flex flex-col grow items-center justify-center">
						<Image
							aria-hidden
							src="/images/common/home/ServicesImage.svg"
							alt="Services icon"
							width={693}
							height={510}
							className="mb-[-109px]"
						/>

					</div>
				</div>


			</div>
		</section>
	);
}
