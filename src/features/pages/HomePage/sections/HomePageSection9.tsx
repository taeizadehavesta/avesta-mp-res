import { Trans } from 'react-i18next/TransWithoutContext'
import Image from "next/image";

import { getT } from '@core/i18n'
// import {useT} from '@core/i18n/client'


export default async function HomePageSection9() {
	const { t } = await getT('home-page')

	return (
		<section className="w-full h-full bg-no-repeat pz-4 px-0 text-center pt-60 pb-60">
			<div className="w-full px-7">

				<h2 className="text-center text-2xl sm:text-3xl md:text-4xl font-bold pb-15"><Trans i18nKey="homeSection9Title" t={t}><span className="text-app-orange">0</span>1<span className="text-app-orange">2</span>3</Trans></h2>

			</div>
		</section>
	);
}
