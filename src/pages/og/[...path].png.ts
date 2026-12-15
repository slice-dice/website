import type { APIRoute, GetStaticPaths } from 'astro'
import { renderOgImage } from '@/lib/og-image'
import { getOgPages, type OgPage } from '@/lib/seo'

export const getStaticPaths = (async () => {
    const pages = await getOgPages()

    return pages.map((page) => {
        return { params: { path: page.path }, props: { page } }
    })
}) satisfies GetStaticPaths

export const GET: APIRoute<{ page: OgPage }> = async ({ props }) => {
    const image = await renderOgImage(props.page)

    return new Response(new Uint8Array(image), { headers: { 'Content-Type': 'image/png' } })
}
