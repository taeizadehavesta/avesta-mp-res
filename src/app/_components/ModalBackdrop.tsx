'use client'
import type {FC} from 'react'
import {useRouter} from "next/navigation";
import Link from "@core/components/Link/client";

interface ModalBackdropProps {
	className?: string
	route?: { href: string, title: string; }
}

const ModalBackdrop: FC<ModalBackdropProps> = ({className, route}) => {
	const router = useRouter()

	const handleClose = () => {
		if (document.body.classList.toString().indexOf("scroll-locked-by-modal") !== -1) {
			document.body.classList.remove("overflow-y-hidden", "scroll-locked-by-modal")
		}
		router.back()
	}

	document.body.classList.add("overflow-y-hidden", "scroll-locked-by-modal")

	if (route) {
		return <Link className={className} href={route.href}>{route.title}</Link>
	}

	return <div className={className} onClick={handleClose}>Close Modal</div>
}

export default ModalBackdrop
