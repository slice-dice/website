import type { NavIconName } from '@/data/routes'
import type { ReactElement } from 'react'
import { BookText, CircleHelp, Home, LineChart, List, Quote, type LucideIcon } from 'lucide-react'

// Islands receive serialisable props only: the menus pass icon names, not components.
const ICONS: Record<NavIconName, LucideIcon> = {
    home: Home,
    faq: CircleHelp,
    book: BookText,
    chart: LineChart,
    list: List,
    quote: Quote,
}

export function NavIcon({ name, size }: { name: NavIconName; size: number }): ReactElement {
    const Icon = ICONS[name]

    return <Icon size={size} />
}
