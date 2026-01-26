import React from 'react'
import { getT } from '@core/i18n'
import { LinkBase } from './LinkBase'

import type { ComponentProps } from 'react'

type NextLinkProps = ComponentProps<typeof import('next/link').default>

export default async function Link({ href, children, ...rest }: Omit<NextLinkProps, 'href' | 'children'> & {
	href?: string;
	children?: React.ReactNode;
}) {
	// eslint-disable-next-line react-hooks/rules-of-hooks
	const { i18n } = await getT()
	return <LinkBase lng={i18n.resolvedLanguage} href={href} {...rest}>{children}</LinkBase>
}
