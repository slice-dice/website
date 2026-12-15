import { getCollection, type CollectionEntry } from 'astro:content'
import { routeDefinitions, type Route } from '@/data/routes'

type SectionCollection = 'systems' | 'graphs' | 'gameDesign101'

/** A section's entries, in their `order`. */
export async function getSortedEntries<C extends SectionCollection>(collection: C): Promise<CollectionEntry<C>[]> {
    const entries = await getCollection(collection)

    return entries.toSorted((a, b) => {
        return a.data.order - b.data.order
    })
}

/** The main menu, with each section's sub-pages. Plain data: it is passed to React islands. */
export async function getRoutes(): Promise<Route[]> {
    const routes: Route[] = []

    for (const definition of routeDefinitions) {
        const { collection, ...route } = definition

        if (!collection) {
            routes.push(route)
            continue
        }

        const entries = await getSortedEntries(collection)
        const items = entries.map((entry) => {
            return { name: entry.data.title, url: entry.id }
        })

        routes.push({ ...route, items })
    }

    return routes
}
