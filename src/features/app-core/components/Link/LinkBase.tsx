import Link from 'next/link'
import { ReactNode } from 'react'
import { fallbackLng } from '@core/i18n/settings'

import type { ComponentProps } from 'react'

type NextLinkProps = ComponentProps<typeof import('next/link').default>

export const LinkBase = ({ lng = fallbackLng, href = '', children, ...rest }: Omit<NextLinkProps, 'href' | 'children'> & { lng?: string; href?: string; children: ReactNode }) => {
	return <Link href={`/${lng}${href}`} {...rest}>{children}</Link>
}
