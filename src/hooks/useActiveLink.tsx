import { createContext, useContext } from 'react'
import { isActivePath } from '@/data/routes'

/** The path of the page, given by Astro to the menu islands. */
export const CurrentPathContext = createContext<string>('/')

type UseActiveLink = {
    isActiveLink: boolean
}

export function useActiveLink(href: string): UseActiveLink {
    const currentPath = useContext(CurrentPathContext)

    return { isActiveLink: isActivePath(currentPath, href) }
}
