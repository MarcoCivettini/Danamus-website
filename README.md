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
| Animazioni (GSAP, ScrollTrigger, SplitText, scroll fluido Lenis) | `src/scripts/motion.ts`; stati iniziali in `src/styles/global.css` |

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

La landing mostra solo tre dispositivi: la demo dell'editor nell'hero (estratto `demo-match.mp4`, vedi sotto), la clip del Mac e `ios/editor.png` nella sezione "Sul telefono o sul computer". Queste, più `fullscreen.png` per l'anteprima social, sono le uniche obbligatorie (`requiredMedia`). Le altre restano nel manifest e nel repository ma la pagina non le usa: le altre sezioni sono disegnate in codice (timeline, icone, schema privacy).

Catture attuali (12 nov 2026, Danamus 0.1.0 `5517d29`):

- iOS, simulatore iPhone 13 (1170×2532): `ios/picker.png`, `area.png`, `analysis.png`, `editor.png`, `export.png`, `projects.png`, `fullscreen.png` (2532×1170, usata per l'anteprima social)
- macOS (14 nov 2026, build di produzione, finestra intera 1280×800 a 1x, libreria demo): `macos/editor.png`. La clip `public/media/macos-editor.mp4` (14,5 s, poster in `macos/posters/editor.png`), mostrata nella sezione Piattaforme, è stata registrata di nuovo il 16 nov 2026 sul progetto "KIM KUM YONG vs CHRISTINA KALLBERG", con una libreria temporanea che conteneva solo quel progetto
- Windows: ancora segnaposto (`windows/editor.png`)
- Video (720×1558, max 15 s, registrati di nuovo il 14 nov 2026 con la barra di stato forzata a 9:41): `public/media/analysis.mp4`, `editing.mp4`, `preview.mp4`, con i poster estratti dal primo fotogramma in `ios/posters/`

Da rifare quando possibile: le catture macOS a 2x su uno schermo Retina, e una cattura Windows.

Comandi utili sul Mac. Per non avere notifiche nelle catture: su iOS registra solo lo schermo del simulatore (`simctl`), sul Mac registra solo la finestra dell'app (`screencapture -l` o lo script `record-window.swift`), mai lo schermo intero.

```bash
xcrun simctl status_bar booted override --time 9:41 --batteryLevel 100 --batteryState charged \
  --cellularBars 4 --wifiBars 3 --dataNetwork wifi
xcrun simctl io booted screenshot editor.png
xcrun simctl io booted recordVideo --codec h264 clip.mov      # Ctrl+C per fermare

screencapture -o -l<windowid> home.png                         # una sola finestra, senza ombra
swiftc -O scripts/capture/record-window.swift -o /tmp/record-window   # compila una volta
/tmp/record-window --list                                      # id delle finestre aperte
/tmp/record-window <windowid> 20 editor.mov                    # solo quella finestra, alla densità dello schermo
```

Catture desktop con una libreria demo (così nella barra laterale non compaiono progetti privati):

1. Chiudi Danamus e rinomina `~/Library/Application Support/com.danamus.app` in `com.danamus.app.backup-before-captures`.
2. Riapri l'app (parte vuota), crea il progetto demo con il video ITTF, analizza, cattura.
3. Chiudi l'app, sposta altrove la cartella demo e rinomina il backup in `com.danamus.app`.

Se ffmpeg non è installato, va bene anche quello incluso nella build dell'app (`../Danamus/src-tauri/target/release/ffmpeg`).

Codifica dei video (H.264, senza audio, max 15 s, ~2 MB):

```bash
ffmpeg -i clip.mov -t 12 -vf "scale=720:1558,fps=30" -c:v libx264 -crf 26 -preset slow \
  -pix_fmt yuv420p -an -movflags +faststart public/media/editing.mp4
```

### Demo dell'editor (hero) e timeline

La demo interattiva nell'hero e la timeline della sezione "Perché" usano un progetto vero dell'app, con i segmenti rifiniti a mano: "KIM KUM YONG vs CHRISTINA KALLBERG". Per rigenerarli dopo aver cambiato i segmenti nell'app:

```bash
pnpm make:demo   # opzioni: --project "<nome>" --start 0 --end 140 --db <percorso> --ffmpeg <percorso>
```

Lo script legge il database dell'app in sola lettura (`~/Library/Application Support/com.danamus.app/danamus.db`) e il video originale indicato dal progetto, poi scrive:

- `src/data/demo-project.json`: tutti i segmenti (per la timeline) e quelli dell'estratto (per la demo)
- `public/media/demo-match.mp4`: estratto 0–140 s, 640×360, H.264 senza audio, massimo 3 MB
- `src/assets/media/demo/poster.jpg`: un fotogramma del primo scambio

I tre file vanno committati: la build non dipende dal Mac né dall'app. Usa l'ffmpeg incluso nell'app (`../Danamus/src-tauri/binaries/`) se presente.

### Segnaposto

Finché le catture non ci sono, ogni voce del manifest ha `placeholder: true` e punta a un'immagine "SEGNAPOSTO" generata da:

```bash
pnpm make:placeholders   # crea solo i file mancanti; --force per rigenerarli (serve ffmpeg)
```

Quando arriva una cattura reale: sovrascrivi il file, togli `placeholder: true`, metti `footage: ITTF` (o la fonte vera) e la data di cattura.

### Diritti delle riprese

Le catture mostrano una trasmissione ITTF/WTT (Doha 2025). Il 12 nov 2026 il proprietario del sito ha deciso di pubblicarle, quindi sono `cleared: true`. Se una ripresa non può andare online, mettila a `cleared: false`: il deploy pubblico si ferma (`pnpm check:media-rights`) finché non la sostituisci.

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
