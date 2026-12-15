import type { APIRoute } from 'astro'

export const GET: APIRoute = ({ site }) => {
    const sitemap = new URL('/sitemap-index.xml', site)
    const lines = ['User-agent: *', 'Allow: /', '', `Sitemap: ${sitemap.href}`, '']

    return new Response(lines.join('\n'), { headers: { 'Content-Type': 'text/plain; charset=utf-8' } })
}
