# Portfolio Gianluca d'Ottavio

Sito statico (HTML/CSS/JS) pubblicato su Vercel. Ogni commit su `main` viene pubblicato in automatico.

## Come modificare il sito da GitHub
1. Apri il file su GitHub, clicca la matita (Edit), modifica, poi **Commit changes**.
2. Dopo circa 30 secondi Vercel pubblica la nuova versione.

## Aggiungere un progetto (`portfolio.html`)
- Copia un blocco `<a class='card'>...</a>`, imposta `data-cat`, titolo, categoria e immagine.
- I testi italiani sono quelli visibili; la versione inglese sta nell'attributo `data-en`.
- Carica le immagini nella cartella `img/` da GitHub (Add file > Upload files).

## Peso dei file (piano Vercel Hobby)
- Immagini: WebP, circa 100-200 KB.
- Video: MP4 H.264 sotto 5 MB.

## Struttura
- `index.html` home, `portfolio.html` progetti, `cv.html` percorso e CV
- `files/Gianluca-dOttavio-CV.pdf` CV scaricabile
- `logos/` loghi clienti, `menu.js` menu, `i18n.js` cambio lingua IT/EN, `config.js` link prenotazione ed email


## Progetti Product: pagina di dettaglio
Ogni progetto di prodotto digitale ha una card nel portfolio con il tasto "Mostra dettagli" che porta a una pagina dedicata.
1. Duplica `progetto-prodotto.html` e rinominala (es. `progetto-wayla.html`).
2. Nella pagina cambia titolo, cliente, anno, ruolo, descrizione e le liste; sostituisci il logo (`logos/`, meglio WebP o SVG nero su trasparente: il sito lo inverte in bianco) e i blocchi `.ph` della galleria con `<img src='...' alt='...' loading='lazy'>` (immagini in WebP, max 1600 px di larghezza).
3. In `portfolio.html` duplica una card `.card.pc`, cambia titolo e punta entrambi i link alla nuova pagina.
4. Togli `<meta name='robots' content='noindex'>` dalla nuova pagina e aggiungila a `sitemap.xml`.
