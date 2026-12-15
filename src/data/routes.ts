/** Names of the icons the menus can show, resolved in `components/NavIcon.tsx`. */
export type NavIconName = 'home' | 'faq' | 'book' | 'chart' | 'list' | 'quote'

export type SubRoute = {
    name: string
    url: string
}

export type Route = {
    name: string
    /** Path below the site root, without slashes; empty for the home. */
    url: string
    icon: NavIconName
    items?: SubRoute[]
}

/** The main menu. The sections with sub-pages get them from their content collection. */
export type RouteDefinition = Route & {
    collection?: 'systems' | 'graphs'
}

export const routeDefinitions: RouteDefinition[] = [
    { name: "Cos'è Slice & Dice?", url: '', icon: 'home' },
    { name: 'FAQ', url: 'faq', icon: 'faq' },
    { name: 'Sistemi di gioco', url: 'sistemi-di-gioco', icon: 'book', collection: 'systems' },
    { name: 'Grafici interattivi', url: 'grafici-interattivi', icon: 'chart', collection: 'graphs' },
    { name: 'Glossario', url: 'glossario', icon: 'list' },
    { name: 'Game Design 101', url: 'game-design-101', icon: 'quote' },
]

/** The href of a route, or of one of its sub-pages. */
export function routeHref(route: Route, item?: SubRoute): string {
    if (item) {
        return `/${route.url}/${item.url}`
    }

    return `/${route.url}`
}

/** A path without its trailing slash: Astro serves `/faq/`, the links say `/faq`. */
function withoutTrailingSlash(path: string): string {
    const trimmed = path.replace(/\/+$/, '')

    return trimmed === '' ? '/' : trimmed
}

/** Whether a link points at the page being shown. */
export function isActivePath(currentPath: string, href: string): boolean {
    return withoutTrailingSlash(currentPath) === withoutTrailingSlash(href)
}
