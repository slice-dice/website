# Guida ai contributi per Slice & Dice

Questa guida fornisce indicazioni su come formattare i contenuti inviati agli indirizzi di contatto del progetto SliceNDice.

> **Nota:** Per inviare il tuo contributo, usa il modulo di contatto sul sito o invia una email all'indirizzo specificato nella sezione contatti di Slice & Dice.

## Elementi di base

### Intestazioni

```markdown
# Titolo principale

## Sezione importante

### Sottosezione
```

- `# Titolo principale` - Usato solo per il titolo della pagina, in rosso grande
- `## Sezione importante` - Crea un'intestazione di sezione con sfondo verde scuro
- `### Sottosezione` - Crea una piccola intestazione con sfondo rosso

### Paragrafi e testo

```markdown
Questo è un paragrafo normale. Il testo verrà giustificato automaticamente.

> Questo è un blocco citazione. Utile per evidenziare regole importanti o note particolari.
```

### Collegamenti

```markdown
[Testo del link](https://esempio.com)

[QUI](/grafici-interattivi/nome-sistema)
```

- Usa `[Testo](https://esempio.com)` per i link esterni
- Per i link interni al sito, scrivi il percorso a partire da `/`, senza il dominio

## Blocchi speciali

I contenuti sono file Markdown (`.md`). I blocchi propri del sito si scrivono come **direttive**: `:::nome` apre un blocco e `:::` lo chiude, `::nome[testo]` è un elemento su una riga sola, `:nome[testo]` sta dentro una frase.

### Indice

```markdown
:::toc[Indice.]

- [Introduzione](#intro)
- [Meccaniche di gioco](#meccaniche)

:::
```

Posiziona l'indice all'inizio del documento, subito dopo il titolo principale.

### Ancore per la navigazione

```markdown
::anchor{#intro}

## Introduzione
```

Inserisci un'ancora prima di ogni sezione che hai elencato nell'indice: il testo dopo `#` è quello del link (`#intro`).

### Blocchi di immagini

```markdown
:::image
![Descrizione dell'immagine](./images/nome-immagine.jpg 'Titolo dell'immagine')

Testo della didascalia, eventualmente con un [link](/qualcosa).
:::
```

La prima riga è l'immagine, il paragrafo dopo (facoltativo) è la didascalia. Le immagini stanno nella cartella `images` della sezione (ad esempio `docs/sistemi-di-gioco/images/`) e si richiamano con `./images/...`: il sito le converte e le ridimensiona da sé. Per un'immagine rotonda:

```markdown
:::image{.rounded}
![Descrizione](./images/nome-immagine.jpg 'Titolo')
:::
```

Per il ritratto di un autore, con dimensioni fisse:

```markdown
:::image{.rounded .author src="./images/nome-autore.jpg" alt="Nome Autore" width="300" height="300"}
_Nome Autore_ in un disegno di...
:::
```

### Blocchi di testo centrati

```markdown
:::center
Questo testo sarà centrato e occuperà l'80% della larghezza disponibile. Utile per evidenziare concetti importanti o parti esplicative.
:::
```

### Tabelle

Le tabelle si scrivono in HTML, dentro `<div class="sd-table">`. Dentro l'HTML il Markdown non funziona: usa `<strong>`, `<em>` e `<a href="...">`. Non lasciare righe vuote dentro la tabella.

```html
<div class="sd-table">
    <table>
        <thead>
            <tr>
                <th>Intestazione 1</th>
                <th>Intestazione 2</th>
            </tr>
        </thead>
        <tbody>
            <tr>
                <td>Valore 1</td>
                <td>Valore 2</td>
            </tr>
            <tr>
                <td align="left"><strong>Allineamento a sinistra</strong></td>
                <td>Allineamento al centro</td>
            </tr>
        </tbody>
    </table>
</div>
```

Le celle sono centrate: per allinearle a sinistra usa `align="left"`.

### Caratteristiche di OpenD6

```markdown
:od6-strength[**FORZA**] 1d
```

Colorano il testo come le caratteristiche di OpenD6: `od6-strength`, `od6-agility`, `od6-intelligence`, `od6-charisma`.

### Link per acquisti

```markdown
::shopping-tips[Acquista su [Amazon](https://amazon.it/link-al-libro) (ITA)]
::shopping-tips[Acquista su [DriveThruRPG](https://drivethru.com/libro) (ENG)]
```

Posiziona questi link alla fine del documento.

## Struttura consigliata per un nuovo sistema

1. **Titolo** (`# Nome Sistema`)
2. **Indice** (`:::toc`)
3. **Introduzione** con ancora (`::anchor{#intro}`)
4. **Punti di forza e debolezza**
5. **Creazione del personaggio**
6. **Meccaniche di gioco**
7. **Distribuzione delle probabilità** (con grafico)
8. **Conflitti**
9. **Combattimento**
10. **Danni e guarigione**
11. **Accorgimenti per il play by chat**
12. **Link per gli acquisti** (`::shopping-tips`)

## Suggerimenti pratici

- Usa le immagini con dimensioni appropriate (non troppo pesanti)
- Mantieni la formattazione coerente con gli altri sistemi già presenti
- Usa i blocchi citazione (`>`) per evidenziare regole o punti importanti
- Sfrutta i blocchi centrati (`:::center`) per migliorare la leggibilità del testo
- Ogni sezione principale dovrebbe avere la sua ancora per la navigazione
- Verifica sempre che i link dell'indice corrispondano alle ancore nel testo

## Esempio minimo di struttura

```markdown
---
title: 'Nome del Sistema'
description: 'Una frase sul sistema, per i risultati di ricerca e le anteprime dei link: al massimo 155 caratteri.'
order: 10
---

# Nome del Sistema

:::toc[Indice.]

- [Introduzione](#intro)
- [Meccaniche di gioco](#meccaniche)

:::

::anchor{#intro}

## Introduzione

:::center
Questo sistema di gioco è stato creato per... ecc.
:::

:::image
![Illustrazione](./images/nome-immagine.jpg 'Titolo')

Descrizione dell'immagine e crediti.
:::

::anchor{#meccaniche}

## Meccaniche di gioco

> Regola principale: lancia i dadi e ottieni un successo se...

::shopping-tips[Acquista su [Amazon](https://amazon.it/link) (ITA)]
```

Salva il file con l'estensione `.md` nella cartella della sezione (ad esempio `docs/sistemi-di-gioco/`), con il nome del sistema in formato URL-friendly (tutto minuscolo, trattini invece di spazi): il nome del file è l'indirizzo della pagina. Nell'intestazione, `title` è il nome nei menu, `description` la frase mostrata da Google e nelle anteprime dei link, `order` la posizione. Gli articoli di Game Design 101 hanno anche `categories` ed `excerpt`, l'estratto mostrato nelle pagine di categoria.
