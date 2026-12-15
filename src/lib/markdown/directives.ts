/**
 * The directives of slicendice.it's Markdown, for the Sätteri processor.
 *
 * - `:::center` a narrower, centred block of text;
 * - `:::image` an image block: the image, then an optional caption. `{.rounded}`
 *   crops it to a circle; `{src alt width height}` gives an image of a fixed size,
 *   as for an author's portrait;
 * - `::shopping-tips[text]` the green "buy it" label;
 * - `::anchor{#id}` a link target with an id of its own, kept for old links;
 * - `:od6-strength[text]` and the other OpenD6 attributes, coloured text.
 *
 * Registered ahead of JAAMD's directive fallback, which turns the directives
 * nobody claims into a plain `<div>` or back into text.
 */

import type { MdastPluginDefinition, MdastVisitorContext } from 'satteri'

type ContainerDirective = Parameters<NonNullable<MdastPluginDefinition['containerDirective']>>[0]
type LeafDirective = Parameters<NonNullable<MdastPluginDefinition['leafDirective']>>[0]
type TextDirective = Parameters<NonNullable<MdastPluginDefinition['textDirective']>>[0]
type Directive = ContainerDirective | LeafDirective | TextDirective

const OD6_ATTRIBUTES = new Set(['od6-strength', 'od6-agility', 'od6-intelligence', 'od6-charisma'])

/** mdast `data` that renders a node as the given element. */
function renderAs(
    ctx: MdastVisitorContext,
    node: Directive | ContainerDirective['children'][number],
    tagName: string,
    properties: Record<string, unknown> = {},
): void {
    ctx.setProperty(node, 'data', { ...node.data, hName: tagName, hProperties: properties })
}

/** The classes written on a directive, `{.rounded .author}`, as a list. */
function classesOf(node: Directive): string[] {
    const written = node.attributes?.class

    if (!written) {
        return []
    }

    return written.split(/\s+/).filter(Boolean)
}

function isImageParagraph(child: ContainerDirective['children'][number]): boolean {
    if (child.type !== 'paragraph') {
        return false
    }

    const content = child.children.filter((phrase) => {
        return !(phrase.type === 'text' && phrase.value.trim() === '')
    })

    return content.length === 1 && content[0]?.type === 'image'
}

function renderImageBlock(node: ContainerDirective, ctx: MdastVisitorContext): void {
    const classes = classesOf(node)
    const figureClasses = classes.includes('rounded') ? ['sd-figure', 'sd-figure-rounded'] : ['sd-figure']
    const captionClasses = classes.includes('author') ? ['sd-caption', 'sd-caption-author'] : ['sd-caption']

    const blockClasses = classes.includes('author') ? ['sd-image-block', 'sd-image-author'] : ['sd-image-block']

    renderAs(ctx, node, 'div', { className: blockClasses })

    const source = node.attributes?.src

    // A portrait of a fixed size: the image comes from the attributes.
    if (source) {
        const alt = node.attributes?.alt ?? ''
        ctx.prependChild(node, {
            type: 'paragraph',
            data: { hName: 'figure', hProperties: { className: figureClasses } },
            children: [
                {
                    type: 'image',
                    url: source,
                    alt,
                    title: alt,
                    data: {
                        hProperties: {
                            width: node.attributes?.width,
                            height: node.attributes?.height,
                            loading: 'lazy',
                            decoding: 'async',
                        },
                    },
                },
            ],
        })
    }

    for (const child of node.children) {
        if (!source && isImageParagraph(child)) {
            renderAs(ctx, child, 'figure', { className: figureClasses })
            continue
        }

        if (child.type === 'paragraph') {
            renderAs(ctx, child, 'figcaption', { className: captionClasses })
        }
    }
}

export function slicendiceDirectives(): MdastPluginDefinition {
    return {
        name: 'slicendice-directives',

        containerDirective(node, ctx) {
            if (node.name === 'center') {
                renderAs(ctx, node, 'div', { className: ['sd-center'] })
                return
            }

            if (node.name === 'image') {
                renderImageBlock(node, ctx)
            }
        },

        leafDirective(node, ctx) {
            if (node.name === 'shopping-tips') {
                renderAs(ctx, node, 'h3', { className: ['sd-shopping-tips'] })
                return
            }

            if (node.name === 'anchor') {
                // Hidden, as the target of the table of contents' links.
                renderAs(ctx, node, 'a', { id: node.attributes?.id, className: ['sd-anchor'] })
            }
        },

        textDirective(node, ctx) {
            if (OD6_ATTRIBUTES.has(node.name)) {
                renderAs(ctx, node, 'span', { className: [`sd-${node.name}`] })
            }
        },
    }
}
