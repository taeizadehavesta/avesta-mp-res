import { getT } from '@core/i18n'

import MainHeader from "@/app/(Main)/[lng]/_components/MainHeader";
import HomePage from "@pages/HomePage/HomePage";

export async function generateMetadata() {
	// const { t } = await getT()
	return {
		// title: t('title'),
		title: "Home",
		description: "Home Page of our website",
	}
}

export default async function Home() {

	const { t } = await getT()

	// await new Promise((resolve) => {
	// 	setTimeout(() => {
	// 		resolve("intentional delay")
	// 	}, 5000)
	// })
	// await new Promise((resolve, reject) => {
	// 	setTimeout(() => {
	// 		reject("I am the master of all errors")
	// 	}, 5000)
	// })
	// if(Math.floor(Math.random() * 30) < 15){
	// 	throw new Error("You have no chance")
	// }


	return (
		<>
			<MainHeader />
			<HomePage />
		</>
	);
}
