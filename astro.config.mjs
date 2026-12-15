import { fileURLToPath } from 'node:url'
// @ts-check
import { satteri } from '@astrojs/markdown-satteri'
import react from '@astrojs/react'
import sitemap from '@astrojs/sitemap'
import jaamd from '@jaamd/astro'
import tailwindcss from '@tailwindcss/vite'
import { defineConfig, fontProviders } from 'astro/config'
import { slicendiceDirectives } from './src/lib/markdown/directives.ts'

export default defineConfig({
    site: 'https://slicendice.it',

    // URLs without a trailing slash, as on the Next site: `/faq`, not `/faq/`.
    // Cloudflare serves `faq/index.html` at `/faq` (`html_handling` in wrangler.jsonc).
    trailingSlash: 'never',
    build: { format: 'directory' },

    // Every link is prefetched on hover, the default with the ClientRouter.
    prefetch: {
        prefetchAll: true,
    },

    markdown: {
        // Smart punctuation stays off: the content was written for straight quotes and apostrophes.
        processor: satteri({
            mdastPlugins: [slicendiceDirectives()],
            features: { smartPunctuation: false },
        }),
    },

    fonts: [
        {
            provider: fontProviders.google(),
            name: 'Barlow',
            cssVariable: '--font-barlow',
            weights: [400, 600, 700],
            // Next loaded no italic: the browser slants the regular face, and the text was laid out that way.
            styles: ['normal'],
            subsets: ['latin'],
        },
    ],

    integrations: [
        jaamd({
            // The site keeps its own look: JAAMD's styles apply to `.jaamd-content`,
            // which the pages do not use. The client script still enhances the articles.
            selector: '.sd-article',
            defaultVariables: false,
            features: {
                headingLinks: false,
                lightbox: false,
                copyButtons: false,
                tables: false,
            },
            labels: { toc: 'Indice' },
        }),
        react(),
        sitemap({
            // Game Design 101's categories are kept out of search results.
            filter: (page) => {
                return !page.includes('/game-design-101/category/')
            },
        }),
    ],

    vite: {
        plugins: [tailwindcss()],
        resolve: {
            alias: {
                '@': fileURLToPath(new URL('./src', import.meta.url)),
            },
        },
    },
})
