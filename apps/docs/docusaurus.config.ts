import { readFileSync } from 'node:fs'
import type * as Preset from '@docusaurus/preset-classic'
import type { Config } from '@docusaurus/types'
import {
	footerAbout,
	footerCopyright,
	projectFamilyItems,
	versionChip,
} from '@rtorcato/shared-docs'
import { fetchMonthlyDownloads } from '@rtorcato/shared-docs/npm'
import { themes as prismThemes } from 'prism-react-renderer'

// The @rtorcato open-source family — single source of truth in @rtorcato/shared-docs.
// Surfaced as a navbar "Projects" dropdown (Docusaurus renders navbar items in the
// mobile menu too) and in the footer, so every sibling site cross-links to the rest.
const GITHUB_PROFILE = 'https://github.com/rtorcato'
const PROJECT_FAMILY = projectFamilyItems()

// The published @rtorcato/shadcn-ui version, for the navbar chip and the intro's meta pills.
const { version: PACKAGE_VERSION } = JSON.parse(
	readFileSync(new URL('../../packages/shadcn-ui/package.json', import.meta.url), 'utf8')
) as { version: string }

// The html-valued helpers (version chip, footer about) bypass Docusaurus's link
// rewriting, so they need the base URL spelled out.
const BASE_URL = '/react-common/'

const config = async (): Promise<Config> => ({
	title: 'react-common',
	tagline: 'A React component library built on shadcn/ui, Radix UI, and Tailwind CSS v4.',
	favicon: 'img/favicon.svg',

	url: 'https://docs.torcato.dev',
	baseUrl: BASE_URL,

	organizationName: 'rtorcato',
	projectName: 'react-common',

	// Build-time npm figure for the intro's downloads pill; null (pill hidden) on any failure.
	customFields: {
		version: PACKAGE_VERSION,
		downloads: await fetchMonthlyDownloads('@rtorcato/shadcn-ui'),
	},

	onBrokenLinks: 'warn',

	markdown: {
		format: 'detect',
		hooks: {
			onBrokenMarkdownLinks: 'warn',
		},
	},

	i18n: {
		defaultLocale: 'en',
		locales: ['en'],
	},

	headTags: [
		{
			tagName: 'link',
			attributes: { rel: 'preconnect', href: 'https://fonts.googleapis.com' },
		},
		{
			tagName: 'link',
			attributes: {
				rel: 'preconnect',
				href: 'https://fonts.gstatic.com',
				crossorigin: 'anonymous',
			},
		},
	],

	presets: [
		[
			'classic',
			{
				docs: {
					sidebarPath: './sidebars.ts',
					// Docs live under /docs so the marketing landing (src/pages/index.tsx) owns '/'.
					routeBasePath: '/docs',
					showLastUpdateTime: true,
					editUrl: 'https://github.com/rtorcato/react-common/edit/main/apps/docs/',
				},
				blog: false,
				theme: {
					customCss: './src/css/custom.css',
				},
			} satisfies Preset.Options,
		],
	],

	plugins: [
		// `torcato.dev /` navbar breadcrumb + `← torcato.dev` drawer row. The footer
		// row comes from footerCopyright() below.
		'@rtorcato/shared-docs/docusaurus',
		[
			// Generates the API reference under docs/api on every build, so it can't
			// go stale. One page per module (hook/util/provider) — mirror the barrel
			// in packages/react-common/src/index.ts when the public surface changes.
			// shadcn-ui coverage stays a follow-up (primitives are documented upstream
			// at ui.shadcn.com; TypeDoc on 50+ forwardRef components is noisy).
			'docusaurus-plugin-typedoc',
			{
				entryPoints: [
					'../../packages/react-common/src/hooks/use-click-outside.ts',
					'../../packages/react-common/src/hooks/use-copy.ts',
					'../../packages/react-common/src/hooks/use-debounce.ts',
					'../../packages/react-common/src/hooks/use-has-mounted.ts',
					'../../packages/react-common/src/hooks/use-local-storage.ts',
					'../../packages/react-common/src/hooks/use-media-query.ts',
					'../../packages/react-common/src/hooks/use-mobile.ts',
					'../../packages/react-common/src/hooks/use-previous.ts',
					'../../packages/react-common/src/hooks/use-toggle.ts',
					'../../packages/react-common/src/lib/utils.ts',
					'../../packages/react-common/src/providers/theme-provider.tsx',
				],
				tsconfig: '../../packages/react-common/tsconfig.json',
				out: 'docs/api',
				readme: 'none',
				includeVersion: false,
				excludePrivate: true,
				excludeInternal: true,
				excludeExternals: true,
				sort: ['source-order'],
				outputFileStrategy: 'modules',
				sidebar: { autoConfiguration: false },
			},
		],
		[
			'@easyops-cn/docusaurus-search-local',
			{
				hashed: true,
				indexDocs: true,
				indexBlog: false,
				docsRouteBasePath: '/docs',
				highlightSearchTermsOnTargetPage: true,
				searchBarShortcutHint: false,
			},
		],
	],

	themeConfig: {
		image: 'img/social-card.png',
		colorMode: {
			defaultMode: 'dark',
			respectPrefersColorScheme: true,
		},
		navbar: {
			// The logo is the tile mark only (light + dark); the package name is the title.
			title: 'react-common',
			logo: {
				alt: 'react-common',
				src: 'img/logo.svg',
				srcDark: 'img/logo-dark.svg',
				width: 26,
				height: 26,
			},
			items: [
				{ to: '/docs', position: 'left', label: 'Docs' },
				{ to: '/docs/hooks', position: 'left', label: 'Hooks' },
				{
					type: 'dropdown',
					label: 'Projects',
					position: 'left',
					items: [{ label: 'All on GitHub →', href: GITHUB_PROFILE }, ...PROJECT_FAMILY],
				},
				{
					type: 'html',
					position: 'right',
					value: versionChip(PACKAGE_VERSION, `${BASE_URL}docs/changelog`),
				},
				{
					// Built into the docs site by the `build` script (apps/docs/package.json).
					href: 'pathname:///react-common/storybook/',
					label: 'Storybook',
					position: 'right',
				},
				{
					href: 'https://github.com/rtorcato/react-common',
					label: 'GitHub',
					position: 'right',
				},
				{
					href: 'https://www.npmjs.com/package/@rtorcato/shadcn-ui',
					label: 'npm',
					position: 'right',
				},
			],
		},
		footer: {
			style: 'dark',
			links: [
				{
					className: 'jt-footer-about',
					items: [
						{
							html: footerAbout({
								name: 'react-common',
								description:
									'A React component library built on shadcn/ui, Radix UI, and Tailwind CSS v4.',
								logo: `${BASE_URL}img/logo-dark.svg`,
							}),
						},
					],
				},
				{
					title: 'Documentation',
					items: [
						{ label: 'Getting started', to: '/docs/getting-started' },
						{ label: 'Tailwind setup', to: '/docs/tailwind-setup' },
						{ label: 'Theming', to: '/docs/theming' },
						{ label: 'Hooks', to: '/docs/hooks' },
						{ label: 'Components', to: '/docs/components' },
					],
				},
				{
					title: 'Resources',
					items: [
						{ label: 'GitHub', href: 'https://github.com/rtorcato/react-common' },
						{
							label: 'npm',
							href: 'https://www.npmjs.com/package/@rtorcato/shadcn-ui',
						},
						{ label: '@rtorcato', href: GITHUB_PROFILE },
					],
				},
				{
					title: 'Projects',
					className: 'jt-footer-projects',
					items: PROJECT_FAMILY,
				},
			],
			copyright: footerCopyright(),
		},
		prism: {
			theme: prismThemes.github,
			darkTheme: prismThemes.vsDark,
			additionalLanguages: ['bash', 'json', 'typescript', 'tsx'],
		},
	} satisfies Preset.ThemeConfig,
})

export default config
