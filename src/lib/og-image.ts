import type { OgPage } from '@/lib/seo'
import { readFile } from 'node:fs/promises'
import { createRequire } from 'node:module'
import path from 'node:path'
import satori from 'satori'
import sharp from 'sharp'

/** The size social networks expect: 1.91:1. */
const WIDTH = 1200
const HEIGHT = 630

/** The hero keeps its 1440×300 proportions across the top. */
const HERO_HEIGHT = 250

const RED = '#CC4A49'
const GREEN = '#094f56'
const TEXT = '#171717'

const require = createRequire(import.meta.url)

type Assets = {
    fonts: { name: string; data: Buffer; weight: 600 | 700; style: 'normal' }[]
    hero: string
}

let assets: Promise<Assets> | undefined

function readFont(weight: 600 | 700): Promise<Buffer> {
    return readFile(require.resolve(`@fontsource/barlow/files/barlow-latin-${weight}-normal.woff`))
}

/** Fonts and hero, read once for all the images of a build. */
function loadAssets(): Promise<Assets> {
    assets ??= (async () => {
        // Run from the project's root, as `astro build` is.
        const heroFile = path.join(process.cwd(), 'src/assets/images/hero.png')
        const hero = await sharp(heroFile).resize({ width: WIDTH }).png().toBuffer()

        return {
            fonts: [
                { name: 'Barlow', data: await readFont(600), weight: 600, style: 'normal' },
                { name: 'Barlow', data: await readFont(700), weight: 700, style: 'normal' },
            ],
            hero: `data:image/png;base64,${hero.toString('base64')}`,
        }
    })()

    return assets
}

/** A satori element: the shape of a React element, without React. */
type Node = {
    type: string
    props: Record<string, unknown> & { style?: Record<string, unknown>; children?: unknown }
}

function element(type: string, style: Record<string, unknown>, children?: unknown, props = {}): Node {
    return { type, props: { ...props, style, children } }
}

/** The title shrinks as it grows longer, so that it fits in two lines. */
function titleSize(title: string): number {
    if (title.length <= 24) {
        return 76
    }

    if (title.length <= 40) {
        return 64
    }

    return 54
}

/** The social image of a page, as PNG. */
export async function renderOgImage(page: OgPage): Promise<Buffer> {
    const { fonts, hero } = await loadAssets()

    const sectionLabel = page.section
        ? element('div', { fontSize: 34, fontWeight: 600, color: RED, marginBottom: 12 }, page.section)
        : null

    const title = element(
        'div',
        { fontSize: titleSize(page.title), fontWeight: 700, color: TEXT, lineHeight: 1.15 },
        page.title,
    )

    const domain = element('div', { fontSize: 28, fontWeight: 600, color: GREEN }, 'slicendice.it')

    const body = element(
        'div',
        {
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
            flexGrow: 1,
            padding: '44px 64px 36px',
            backgroundColor: '#ffffff',
            borderBottom: `14px solid ${GREEN}`,
        },
        [element('div', { display: 'flex', flexDirection: 'column' }, [sectionLabel, title]), domain],
    )

    const root = element('div', { display: 'flex', flexDirection: 'column', width: WIDTH, height: HEIGHT }, [
        element('img', { width: WIDTH, height: HERO_HEIGHT }, undefined, {
            src: hero,
            width: WIDTH,
            height: HERO_HEIGHT,
        }),
        body,
    ])

    // satori reads the element tree the same way it reads JSX.
    const svg = await satori(root as Parameters<typeof satori>[0], { width: WIDTH, height: HEIGHT, fonts })

    return sharp(Buffer.from(svg)).png({ compressionLevel: 9 }).toBuffer()
}
