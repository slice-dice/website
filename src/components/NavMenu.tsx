import { MenuIcon, X } from 'lucide-react'
import { createContext, useContext, useState, type ReactElement, type ReactNode } from 'react'
import { routeHref, type Route } from '@/data/routes'
import { CurrentPathContext } from '@/hooks/useActiveLink'
import { NavIcon } from './NavIcon'
import {
    NavMenuAccordion,
    NavMenuAccordionLink,
    NavMenuAccordionMenu,
    NavMenuAccordionTrigger,
    NavMenuLink,
} from './NavMenuLink'

type MenuContextType = {
    isMenuOpen: boolean
    toggleMenu: () => void
}

const MenuContext = createContext<MenuContextType>({
    isMenuOpen: false,
    toggleMenu: () => {},
})

function MenuProvider({ children }: { children: ReactNode }): ReactElement {
    //
    const [isMenuOpen, setIsMenuOpen] = useState<boolean>(false)
    const toggleMenu = () => setIsMenuOpen(!isMenuOpen)

    const values = {
        isMenuOpen,
        toggleMenu,
    }

    return <MenuContext.Provider value={values}>{children}</MenuContext.Provider>
}

function useMenu(): MenuContextType {
    const context = useContext(MenuContext)
    if (context === undefined) {
        throw new Error('useNavbarResponsive must be used within a NavbarResponsiveProvider')
    }
    return context
}

function MenuToggle(): ReactElement {
    const { toggleMenu, isMenuOpen } = useMenu()

    return (
        <button
            id="menu-toggle"
            className="transition-color focus:border-dotted-2 m-0 ml-auto flex items-center gap-2 p-4 text-left text-[1.0625rem] duration-300 ease-in-out hover:text-[#CC4A49] focus:ring-2 focus:ring-[#CC4A49] focus:outline-hidden lg:hidden"
            aria-label="Menu"
            onClick={toggleMenu}
        >
            {isMenuOpen ? (
                <X size={28} className="m-0 block align-top" />
            ) : (
                <MenuIcon size={28} className="m-0 block align-top" />
            )}
            <span className="hidden sm:inline-flex">Menu</span>
        </button>
    )
}

function Menu({ routes }: { routes: Route[] }) {
    const { isMenuOpen } = useMenu()

    return (
        <div className="mt-0.5 flex w-full lg:hidden">
            <nav
                id="menu"
                className={`w-full transition-all duration-500 ease-in-out ${
                    isMenuOpen ? 'max-h-500' : 'max-h-0'
                } overflow-hidden`}
            >
                <ul className="m-0 mt-6 flex flex-col gap-2 p-0">
                    {routes.map((route, index) => {
                        const { name, icon, items } = route

                        let Item

                        if (items && items.length > 0) {
                            Item = (
                                <NavMenuAccordion>
                                    <NavMenuAccordionTrigger>
                                        <NavIcon name={icon} size={22} />
                                        {name}
                                    </NavMenuAccordionTrigger>
                                    <NavMenuAccordionMenu>
                                        {items.map((item) => {
                                            return (
                                                <NavMenuAccordionLink key={item.url} href={routeHref(route, item)}>
                                                    {item.name}
                                                </NavMenuAccordionLink>
                                            )
                                        })}
                                    </NavMenuAccordionMenu>
                                </NavMenuAccordion>
                            )
                        } else {
                            Item = (
                                <NavMenuLink href={routeHref(route)}>
                                    <NavIcon name={icon} size={22} />
                                    {name}
                                </NavMenuLink>
                            )
                        }

                        return (
                            <li className={`relative m-0`} key={index}>
                                {Item}
                            </li>
                        )
                    })}
                </ul>
            </nav>
        </div>
    )
}

type NavMenuProps = {
    routes: Route[]
    currentPath: string
}

/** The mobile menu. A React island: it opens, and so do its sections. */
export function NavMenu({ routes, currentPath }: NavMenuProps): ReactElement {
    return (
        <CurrentPathContext.Provider value={currentPath}>
            <MenuProvider>
                <MenuToggle />
                <Menu routes={routes} />
            </MenuProvider>
        </CurrentPathContext.Provider>
    )
}
