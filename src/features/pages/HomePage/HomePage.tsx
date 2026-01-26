import { getT } from '@core/i18n'

import HomePageSection1 from "./sections/HomePageSection1";
import HomePageSection2 from "./sections/HomePageSection2";
import HomePageSection3 from "./sections/HomePageSection3";
import HomePageSection4 from "./sections/HomePageSection4";
import HomePageSection5 from "./sections/HomePageSection5";
import HomePageSection6 from "./sections/HomePageSection6";
import HomePageSection7 from "./sections/HomePageSection7";
import HomePageSection8 from "./sections/HomePageSection8";
import HomePageSection9 from "./sections/HomePageSection9";
import figlet from "figlet";

import ReactQueryProvider from "@core/components/Providers/ReactQueryProvider";

export default async function HomePage() {
	const { t } = await getT('home-page')

	const homeFigletText = figlet.textSync(`AWESOME`);


	return (
		<div className="grow z-3 relative">
			<main className="flex flex-col items-center justify-center gap-8 w-s-m">

				{/*<div><pre className="ltr text-xs sm:text-sm md:text-base">{homeFigletText}</pre></div>*/}

				<HomePageSection1 />
				<ReactQueryProvider>
					<HomePageSection2 />
				</ReactQueryProvider>
				<HomePageSection3 />
				<HomePageSection4 />
				<HomePageSection5 />
				<HomePageSection6 />
				<HomePageSection7 />
				<HomePageSection8 />
				<HomePageSection9 />

				{/*<ClientComp />*/}
				{/*<br />*/}
				{/*{t('fff')}*/}

			</main>
		</div>
	);
}
