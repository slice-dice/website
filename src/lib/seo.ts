import { getCollection } from 'astro:content'
import { getSortedEntries } from '@/lib/content'

export const SITE_NAME = 'Slice & Dice'
export const SITE_TAGLINE = 'Regole e sistemi per il tuo gioco di ruolo'

/** The social image of the site as a whole: the home's. */
export const DEFAULT_OG_IMAGE = '/og/index.png'

/** What the social image of a page shows. */
export type OgPage = {
    /** The page's path without the leading slash; `index` for the home. */
    path: string
    title: string
    /** The section above the title; none on pages outside a section. */
    section?: string | undefined
}

/** A step of a page's breadcrumb trail; the page itself comes last. */
export type Breadcrumb = {
    name: string
    path: string
}

/** The social image generated for a page, by src/pages/og/[...path].png.ts. */
export function ogImagePath(pathname: string): string {
    const path = decodeURI(pathname).replace(/\/+$/, '')

    if (path === '') {
        return DEFAULT_OG_IMAGE
    }

    return `/og${path}.png`
}

/** Every page with a social image of its own: all of them but the 404. */
export async function getOgPages(): Promise<OgPage[]> {
    const pages: OgPage[] = [
        { path: 'index', title: SITE_TAGLINE },
        { path: 'game-design-101', title: 'Game Design 101' },
    ]

    const standalone = await getCollection('pages')

    for (const page of standalone) {
        if (page.id === 'about' || page.id === 'game-design-101') {
            continue
        }

        pages.push({ path: page.id, title: page.data.title ?? page.id })
    }

    for (const system of await getSortedEntries('systems')) {
        pages.push({ path: `sistemi-di-gioco/${system.id}`, title: system.data.title, section: 'Sistemi di gioco' })
    }

    for (const graph of await getSortedEntries('graphs')) {
        pages.push({
            path: `grafici-interattivi/${graph.id}`,
            title: graph.data.title,
            section: 'Grafici interattivi',
        })
    }

    const articles = await getSortedEntries('gameDesign101')
    const categories = new Set<string>()

    for (const article of articles) {
        pages.push({ path: `game-design-101/${article.id}`, title: article.data.title, section: 'Game Design 101' })

        for (const category of article.data.categories) {
            categories.add(category)
        }
    }

    for (const category of categories) {
        pages.push({
            path: `game-design-101/category/${category}`,
            title: `Categoria: ${category}`,
            section: 'Game Design 101',
        })
    }

    return pages
}

/** The home's structured data: the site and who publishes it. */
export function siteStructuredData(site: URL): object[] {
    return [
        {
            '@context': 'https://schema.org',
            '@type': 'WebSite',
            name: SITE_NAME,
            description: SITE_TAGLINE,
            url: site.href,
            inLanguage: 'it-IT',
        },
        {
            '@context': 'https://schema.org',
            '@type': 'Organization',
            name: SITE_NAME,
            url: site.href,
            logo: new URL('/icon-256.png', site).href,
        },
    ]
}

/** A page's breadcrumb trail, from the home. */
export function breadcrumbStructuredData(site: URL, trail: Breadcrumb[]): object {
    const steps = [{ name: 'Home', path: '/' }, ...trail]

    return {
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: steps.map((step, index) => {
            return {
                '@type': 'ListItem',
                position: index + 1,
                name: step.name,
                item: new URL(step.path, site).href,
            }
        }),
    }
}
