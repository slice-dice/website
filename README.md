# Slice & Dice

> _To slice and dice is to break a body of information down into smaller parts or to examine it from different viewpoints so that you can understand it better._

Questo è **Slice & Dice**, una piccola directory di sistemi di gioco per gli aspiranti gestori di PBC.

## Stack Tecnologico

- **Astro 7** - Sito statico
- **Markdown** con **[JAAMD](https://docs.jaamd.org)** - Per i contenuti e le direttive (`:::center`, `:::toc`, ...)
- **React 19** - Isole interattive: menu e grafici
- **Recharts** - Per la visualizzazione dei dati
- **Tailwind CSS** - Per lo styling
- **TypeScript** - Per la type safety
- **Cloudflare Workers** - Hosting degli asset statici

## Come Iniziare

Serve Node.js 22.23.4 o successivo: con [mise](https://mise.jdx.dev) basta `mise install` (`mise.toml`). `.node-version` dà la stessa versione alle build di Cloudflare.

1. Clona il repository
2. Installa le dipendenze:

```sh
pnpm install
```

3. Avvia il server di sviluppo:

```sh
pnpm dev
```

4. Build per la produzione, in `dist/`:

```sh
pnpm build
```

5. Prova la build come la servirà Cloudflare:

```sh
pnpm preview
```

## Struttura del Progetto

- [`docs`](docs) - I contenuti, in Markdown: una cartella per sezione. Come scriverli: [CONTRIBUTING.md](CONTRIBUTING.md)
- [`src/pages`](src/pages) - Le pagine e i loro indirizzi
- [`src/components`](src/components) - Componenti Astro e isole React (menu, grafici)
- [`src/lib/markdown/directives.ts`](src/lib/markdown/directives.ts) - Le direttive proprie del sito
- [`src/styles/global.css`](src/styles/global.css) - Gli stili, compresi quelli dei contenuti
- [`public`](public) - Asset statici

## Sviluppo

- `pnpm lint` esegue oxlint, `pnpm fmt` formatta con oxfmt (i contenuti in `docs/` restano come sono scritti)
- `pnpm check` esegue il type checking di Astro

## Deploy

Il sito è un Worker di Cloudflare senza codice, che serve solo i file di `dist/` ([`wrangler.jsonc`](wrangler.jsonc)). Con Workers Builds:

- **Build command:** `pnpm build`
- **Deploy command:** `pnpm exec wrangler deploy`

Il nome del Worker nella dashboard deve corrispondere a `name` in `wrangler.jsonc`.

## Un blog con JAAB

Un blog su `/blog` si aggiunge con [JAAB](https://docs.jaamd.org/jaab) e la sua opzione `layout`: un layout del blog che avvolge `src/layouts/Base.astro`, il cui slot `head` accoglie già i metadati di JAAB. JAAB configura JAAMD da sé: quando lo si aggiunge, va tolto `jaamd()` da `astro.config.mjs`.

## Contributi

- Per i **Grafici Interattivi** è stato preso come riferimento il progetto [Rpgchart](https://github.com/sam-sepi/Rpgchart) di [sam-sepi](https://github.com/sam-sepi).
