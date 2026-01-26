import ModalButton from "@/app/_components/ModalButton";
import ModalBackdrop from "@/app/_components/ModalBackdrop";


export function Modal({children, title, subtile, backdropClose, route}: { children: React.ReactNode; title?: string; subtile?: string; backdropClose?: boolean; route?: { href: string, title: string; } }) {

	return <div className="fixed inset-0 bg-gray-600/25 overflow-y-auto h-screen-dvh w-screen-dvw flex flex-col justify-center">
		{backdropClose && <ModalBackdrop className="grow min-h-12 -indent-999999999999" route={route} />}
		<div className="flex flex-row justify-center">
			{backdropClose && <ModalBackdrop className="grow -indent-999999999999" route={route} />}
			<div className="px-0 py-0 md:px-4 md:py-4 overflow-x-hidden border-y sm:border-x md:border-x border-solid border-black/35 dark:border-white/35 max-sm:w-screen-dvw sm:w-xl md:w-3xl lg:w-5xl xl:w-7xl 2xl:w-(--container-8xl) 3xl:w-(--container-10xl) max-w-screen-dvw mx-auto shadow-lg rounded-md bg-white dark:bg-gray-950">
				<div className="text-center">
					{title && <h3 className="text-2xl font-bold text-gray-900">{title}</h3>}
					{subtile && <div className="mt-2 px-7 py-3">
						<p className="text-lg text-gray-500">{subtile}</p>
					</div>}
					<div className={"flex flex-col md:flex-row justify-center" + (title || subtile ? " mt-2" : "")}>
						{children}
						{/* Navigates back to the base URL - closing the modal */}
						{/*{route && <Link*/}
						{/*	href={route.href}*/}
						{/*	className="px-4 py-2 bg-blue-500 text-white text-base font-medium rounded-md shadow-sm hover:bg-gray-400 focus:outline-none focus:ring-2 focus:ring-gray-300"*/}
						{/*>*/}
						{/*	{route.title}*/}
						{/*</Link>}*/}
						{!backdropClose && <ModalButton route={route} />}

					</div>
				</div>
			</div>
			{backdropClose && <ModalBackdrop className="grow -indent-999999999999" route={route} />}
		</div>
		{backdropClose && <ModalBackdrop className="grow min-h-12 -indent-999999999999" route={route} />}
	</div>


}
