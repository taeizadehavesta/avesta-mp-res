'use client'

import { LinkBase } from './LinkBase'
import { useT } from '@core/i18n/client'

import type { ComponentProps } from 'react'

type NextLinkProps = ComponentProps<typeof import('next/link').default>

export default function Link({ href, children, ...rest }: Omit<NextLinkProps, 'href' | 'children'> & {
	href?: string;
	children?: React.ReactNode;
}) {
	const { i18n } = useT()
	return <LinkBase lng={i18n.resolvedLanguage} href={href} {...rest}>{children}</LinkBase>
}
