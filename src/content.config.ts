import { glob } from 'astro/loaders'
import { z } from 'astro/zod'
import { defineCollection } from 'astro:content'

const pageSchema = z.object({
    title: z.string().optional(),
    description: z.string().optional(),
})

/** `order` sorts a section in the menus and in Game Design 101's sequence. */
const sectionSchema = pageSchema.extend({
    title: z.string(),
    order: z.number().int(),
})

/** Stand-alone pages: the home's text, FAQ, contacts, Game Design 101's introduction. */
const pages = defineCollection({
    loader: glob({ base: './docs', pattern: '*.md' }),
    schema: pageSchema,
})

const systems = defineCollection({
    loader: glob({ base: './docs/sistemi-di-gioco', pattern: '*.md' }),
    schema: sectionSchema,
})

const graphs = defineCollection({
    loader: glob({ base: './docs/grafici-interattivi', pattern: '*.md' }),
    schema: sectionSchema,
})

const gameDesign101 = defineCollection({
    loader: glob({ base: './docs/game-design-101', pattern: '*.md' }),
    schema: sectionSchema.extend({
        categories: z.array(z.string()).default([]),
        /** The opening shown in the category pages; `description` is the short one, for search results. */
        excerpt: z.string(),
    }),
})

export const collections = { pages, systems, graphs, gameDesign101 }
