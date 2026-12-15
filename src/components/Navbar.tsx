import type { ReactElement } from 'react'
import { isActivePath, routeHref, type Route } from '@/data/routes'
import { CurrentPathContext } from '@/hooks/useActiveLink'
import { NavbarDropdown, NavbarDropdownItem, NavbarDropdownMenu, NavbarDropdownTrigger } from './NavbarDropdown'
import { NavbarLink } from './NavbarLink'
import { NavIcon } from './NavIcon'

type NavbarProps = {
    routes: Route[]
    currentPath: string
}

/** The desktop menu. A React island: its dropdowns open and close. */
export function Navbar({ routes, currentPath }: NavbarProps): ReactElement {
    return (
        <CurrentPathContext.Provider value={currentPath}>
            <div className="relative ml-auto hidden w-full items-center lg:flex lg:w-auto">
                <nav className="m-0 flex flex-wrap gap-8 p-0 text-lg lg:py-2">
                    {routes.map((route) => {
                        const { name, url, icon, items } = route

                        if (items && items.length > 0) {
                            const hasActiveLink = items.some((item) => {
                                return isActivePath(currentPath, routeHref(route, item))
                            })

                            return (
                                <NavbarDropdown key={url} hasActiveLink={hasActiveLink}>
                                    <NavbarDropdownTrigger>
                                        <NavIcon name={icon} size={22} />
                                        {name}
                                    </NavbarDropdownTrigger>
                                    <NavbarDropdownMenu>
                                        {items.map((item) => {
                                            return (
                                                <NavbarDropdownItem key={item.url} href={routeHref(route, item)}>
                                                    {item.name}
                                                </NavbarDropdownItem>
                                            )
                                        })}
                                    </NavbarDropdownMenu>
                                </NavbarDropdown>
                            )
                        }

                        return (
                            <NavbarLink key={url} href={routeHref(route)}>
                                <NavIcon name={icon} size={22} />
                                {name}
                            </NavbarLink>
                        )
                    })}
                </nav>
            </div>
        </CurrentPathContext.Provider>
    )
}
