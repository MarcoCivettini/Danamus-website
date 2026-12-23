# Danamus — sito vetrina

Landing page di [Danamus](https://github.com/marcocivettini/danamus): Astro (output statico) + Tailwind CSS v4, pnpm.

## Comandi

```bash
corepack enable          # attiva pnpm (versione in package.json)
pnpm install
pnpm dev                 # avvia il server in background (indirizzo nel messaggio)
pnpm astro dev stop      # lo ferma
pnpm build               # sito statico in dist/
pnpm build:preview       # dist-preview/ con URL relativi (anteprima privata)
pnpm check:media-rights  # fallisce se ci sono riprese non autorizzate
pnpm check:legal         # avvisa se privacy e termini sono bozze; fallisce se draft è false ma mancano dati
```

Per provare la build sotto un sotto-percorso (per un hosting diverso da danamus.com):

```bash
SITE_BASE=/Danamus-website/ pnpm build
```

## Dove sono le cose

| Cosa | Dove |
|---|---|
| Testi del sito, per lingua | `src/i18n/messages/<lingua>.ts` (l'italiano `it.ts` è la fonte) |
| Struttura delle sezioni | `src/components/sections/` |
| Link di download per piattaforma (`href: null` → "In arrivo") | `src/site.config.ts` |
| Piani e prezzi della pagina `/prezzi` | `src/site.config.ts` (`plans`) |
| Dati del titolare per privacy e termini | `src/site.config.ts` (`legal`) |
| Informativa privacy e termini di servizio, per lingua | `src/legal/privacy/<lingua>.astro`, `src/legal/terms/<lingua>.astro` |
| Token di colore, spaziature, movimento | `src/styles/tokens.css` (copiati dall'app) |
| Logo e favicon (kit ufficiale, non modificare) | `public/brand/`, `public/` |
| Elenco di screenshot e video | `src/data/media.ts` |
| Screenshot (PNG originali, ottimizzati in build) | `src/assets/media/<piattaforma>/` |
| Video (MP4 già codificati) | `public/media/` |
| Animazioni (CSS, senza librerie) | `src/styles/global.css` (classe `rise`), stili dei componenti, `src/scripts/editor-demo.ts` (demo nell'hero), `src/scripts/clips.ts` (video) |

## Lingue

Il sito è in italiano, inglese (US), tedesco, francese, spagnolo, portoghese (Brasile), polacco, giapponese, coreano e cinese semplificato. L'italiano resta agli indirizzi di sempre (`/`, `/prezzi/`), le altre lingue hanno gli stessi percorsi sotto un prefisso (`/en/`, `/de/prezzi/`, `/zh/privacy/`). L'elenco delle lingue è in `src/i18n/locales.ts`.

- **Prima visita**: chi arriva su una pagina italiana viene portato alla sua lingua in base alla lingua del browser (inglese se la sua non c'è). Non succede se arriva da un'altra pagina del sito, se è un motore di ricerca, o se ha già scelto una lingua. Le pagine con prefisso non reindirizzano mai.
- **Scelta manuale**: il menu lingua nel footer porta alla stessa pagina nell'altra lingua e ricorda la scelta nel browser (`localStorage`, chiave `danamus.locale`).
- **Aggiungere o cambiare un testo**: si modifica `src/i18n/messages/it.ts` e la stessa chiave in tutte le altre lingue. Se una lingua non ha la chiave, la build si ferma con "Incomplete translations" e l'elenco delle chiavi mancanti.
- **Privacy e termini** hanno un file per lingua in `src/legal/`. Le traduzioni dicono in cima che prevale la versione italiana: quando cambi `it.astro`, aggiorna anche le altre.
- **Conteggio dei download**: ogni lingua ha la sua pagina di download, quindi Web Analytics conta separatamente `/download/<id>/` e `/<lingua>/download/<id>/`. Per il totale filtra i percorsi che finiscono con `/download/<id>/`. I link `/download/<id>/file` restano unici.

## Privacy e termini

Le pagine `/privacy` e `/termini` sono bozze da far rivedere a un legale. Nome, indirizzo, email, partita IVA del titolare e data di aggiornamento stanno in `legal` dentro `src/site.config.ts`: finché `draft` è `true` le pagine vengono **pubblicate come bozze**, con l'avviso "Bozza" e i segnaposto tra parentesi quadre, e `pnpm check:legal` mostra nel riepilogo della run di GitHub un avviso per ogni dato mancante. Attenzione: in questo stato l'informativa pubblica non dice chi è il titolare, quindi va completata presto. Quando metti `draft: false` il controllo diventa rigido e **il deploy si ferma** se manca anche un solo dato. Le anteprime private funzionano comunque. Se la partita IVA non c'è, lascia `vat: ""`.

Il sito non usa cookie, analytics né risorse di terze parti, quindi non serve un banner di consenso. Se in futuro se ne aggiunge una, va aggiornata l'informativa (e, se serve, aggiunto il consenso) nella stessa change.

L'informativa descrive anche l'app com'è oggi: nessuna connessione di rete, nessuna telemetria. Va aggiornata **prima** che l'app introduca funzioni che inviano dati (account, pagamenti del piano Pro, caricamento su YouTube, aggiornamenti automatici).

## Screenshot e video

Ogni media è dichiarato in `src/data/media.ts` con id, file, piattaforma, testo alternativo, dimensioni, data di cattura e provenienza delle riprese. La build si ferma se un file manca o ha dimensioni diverse da quelle dichiarate.

Per sostituire una cattura basta sovrascrivere il file con lo stesso nome e aggiornare dimensioni e data nel manifest.

Le riprese sono della partita **«Ben vs Ben H»** di BenSucksAtPingPong (https://www.youtube.com/watch?v=2IschurXDoQ), licenza CC BY: il credito nel footer va tenuto finché il sito le mostra. Il file `public/media/match.mp4` è il ritaglio dell'area video dell'anteprima App Store dell'app (`docs/app-store/previews/`), i poster e le miniature sono suoi fotogrammi. La demo nell'hero usa gli orari degli scambi in `src/data/demo-project.json`; `how.mp4` è composto dagli screenshot App Store (con il segno del tocco) e dall'anteprima. `public/og.jpg` è l'immagine di anteprima social (1200×630).

```bash
ffmpeg -i preview-it-886x1920-silent.mp4 -vf "crop=792:436:47:522" -an -c:v libx264 -preset slow -crf 26 -g 15 \
  -pix_fmt yuv420p -movflags +faststart public/media/match.mp4
```

Se una ripresa non può andare online, mettila a `cleared: false`: `pnpm check:media-rights` fallisce finché non la sostituisci. Le riprese di trasmissioni TV non si usano.

## Pubblicazione su Cloudflare Pages

Il sito è su `https://danamus.com/`, pubblicato da Cloudflare Pages collegato a questo repository:

- ogni push su `main` va in produzione su `danamus.com`;
- ogni pull request ha un'anteprima con il suo link (lo posta Cloudflare sulla PR), visibile solo al proprietario dopo il login con Cloudflare Access;
- se la build o un controllo fallisce, resta online la versione precedente.

Impostazioni del progetto Pages (una sola volta, in Cloudflare → Workers & Pages):

| Impostazione | Valore |
|---|---|
| Branch di produzione | `main` |
| Comando di build | `pnpm check:media-rights && pnpm check:legal && pnpm build` |
| Cartella di output | `dist` |
| Variabili | `SITE_BASE=/`, `SITE_URL=https://danamus.com`, `NODE_VERSION=22` |
| Anteprime | Settings → "Enable access policy" sulle preview, solo la tua email |

Dominio (zona `danamus.com` su Cloudflare): `danamus.com` aggiunto come Custom domain del progetto, record `www` proxato con la regola "Redirect from WWW to root", e "Always Use HTTPS" attivo.

### Statistiche di visita

Le visite si contano con Cloudflare Web Analytics (Analytics & Logs → Web Analytics, sito `danamus.com`, modalità "Enable with JS Snippet installation", quindi senza inserimento automatico). Lo snippet è in `src/layouts/Base.astro` e compare solo quando la build gira con `CF_PAGES_BRANCH=main`, cioè nella produzione di Cloudflare Pages: le anteprime e le build locali non mandano nulla. Il token pubblico è `webAnalyticsToken` in `src/site.config.ts`.

### Feedback dall'app

L'app Danamus chiede ogni tanto "Com'è andata questa sessione?" e manda la risposta, anonima, a `POST https://danamus.com/api/feedback`. La riceve la Pages Function `functions/api/feedback.ts`, che la salva nel database Cloudflare D1 `danamus-feedback` (tabella definita in `db/feedback.sql`). Non vengono salvati IP, user agent o identificativi.

Impostazione (una sola volta):

1. Cloudflare → Storage & databases → D1 → Create database: nome `danamus-feedback`, location Western Europe.
2. Nel database appena creato apri **Console**, incolla il contenuto di `db/feedback.sql` ed esegui. In **Explore data** compare la tabella `feedback`, vuota.
3. Workers & Pages → progetto del sito → Settings → Bindings → Add → D1 database: nome variabile `FEEDBACK_DB`, database `danamus-feedback`, solo per **Production**. Le anteprime restano senza database e rispondono 503.
4. Zona `danamus.com` → Security → WAF → Rate limiting rules → Create rule: URI Path equals `/api/feedback`, 5 richieste ogni 10 secondi per IP, azione Block per 10 secondi.
5. Fai un nuovo deploy (merge su `main` o "Retry deployment") perché il binding entri in funzione.

Prova dopo il deploy (deve rispondere `204` e comparire una riga in Explore data, che poi puoi cancellare):

```sh
curl -i -X POST https://danamus.com/api/feedback \
  -H 'Content-Type: application/json' \
  -d '{"rating":"good","trigger":"editing","version":"test","os":"macos"}'
```

Per leggere i feedback: D1 → `danamus-feedback` → **Explore data** (tabella `feedback`, esportabile in CSV), oppure la **Console** con queste query:

```sql
-- Gli ultimi 50
SELECT created_at, rating, text, trigger, version, os FROM feedback ORDER BY id DESC LIMIT 50;
-- Solo i "Male" con un commento
SELECT created_at, text, trigger, version, os FROM feedback WHERE rating = 'bad' AND text IS NOT NULL ORDER BY id DESC;
-- Quanti per risposta, settimana per settimana
SELECT strftime('%Y-%W', created_at) AS settimana, rating, COUNT(*) AS n FROM feedback GROUP BY settimana, rating ORDER BY settimana DESC;
-- Una volta l'anno: cancella quelli più vecchi di 24 mesi (come da informativa)
DELETE FROM feedback WHERE created_at < datetime('now', '-24 months');
```

### Redirect

I redirect HTTP si dichiarano in `public/_redirects` (una regola per riga: `<da> <a> [301|302]`), copiato nella build e applicato da Cloudflare al deploy successivo. Servirà per i link di download dell'app (per esempio `/download/mac`).

## Sviluppo

Le modifiche passano da OpenSpec (`/opsx:propose`, `/opsx:apply`, `/opsx:archive`) e prima di ogni push c'è un controllo di sicurezza. Vedi `CLAUDE.md`.
