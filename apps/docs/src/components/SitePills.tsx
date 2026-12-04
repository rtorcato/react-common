import useDocusaurusContext from '@docusaurus/useDocusaurusContext'
import Pills from '@rtorcato/shared-docs/components/Pills'
import type { ReactElement } from 'react'

/** The intro's meta-pill row. Version and downloads come from `customFields` (set at build time in docusaurus.config.ts). */
export default function SitePills(): ReactElement {
	const { siteConfig } = useDocusaurusContext()
	const { version, downloads } = siteConfig.customFields as {
		version: string
		downloads: number | null
	}
	return (
		<Pills
			version={version}
			downloads={downloads}
			license="ISC"
			node=">=24"
			format="ESM"
			deps={16}
		/>
	)
}
