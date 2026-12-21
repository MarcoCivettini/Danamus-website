---
name: openspec-auto-flow
description: Flusso automatico OpenSpec per Danamus-website (sito Astro + Tailwind v4). Usala SEMPRE quando l'utente chiede una modifica al codice (feature, fix, refactor, performance): parte con l'explore fatto da un subagent Opus, risolve da sola i dubbi e chiede a Marco solo quelli troppo complicati (scelta multipla, consigliata per prima), poi lancia da sola propose e apply con Sonnet, apre la PR e si ferma per il test di Marco. Solo dopo il suo ok fa archive e merge; altrimenti raccoglie i feedback e continua.
---

Porta una change OpenSpec da richiesta a PR in modo automatico, con un solo punto di arresto: il test di Marco sulla PR. Vale per ogni modifica a `Danamus-website (sito Astro + Tailwind v4)` (feature, fix, refactor, performance). Sono escluse le modifiche banali (typo, configurazione locale) e i casi in cui Marco chiede di saltare il flusso.

```
explore (Opus) ─► dubbi ─► propose ─► apply ─► verifica ─► PR ─► STOP: Marco testa
                  (solo i                                         │
                   complicati)                    ok ─► archive + merge
                                                  feedback ─► correzioni ─► STOP
```

Modelli: l'**explore** gira sempre con **Opus**; **propose, apply, verifica e PR** con il modello del thread (**Sonnet**). Se il thread non è già su Sonnet, esegui quei passi in un subagent con `model: "sonnet"`.

> **Precedenza.** Questa skill sostituisce, per il flusso di sviluppo, i passi 1-4 di `CLAUDE.md`: la proposta **non** va fatta approvare prima di scrivere codice e l'archive avviene dopo l'ok di Marco sulla PR (non dopo la verifica manuale a monte).


## 1. Explore (Opus)

1. Lancia un subagent con lo strumento `Agent` (`subagent_type: "general-purpose"`, `model: "opus"`) che esegue la skill `openspec-explore` sulla richiesta di Marco. Nel prompt riporta la richiesta per intero, il contesto utile e questa consegna: *esplora codice, spec (`openspec/specs/`), `openspec/config.yaml`; non scrivere nulla, non fare domande a Marco; restituisci (a) una sintesi di cosa va fatto, (b) l'elenco delle decisioni prese in autonomia con motivazione, (c) l'elenco dei dubbi **troppo complicati** per essere risolti da solo, ciascuno con 2-4 opzioni, la consigliata per prima e il perché.*
2. **I dubbi li risolvi tu.** Tutto ciò che si può verificare nel repository o dedurre da spec, design e codice esistente lo decidi senza chiedere, e lo annoti per il `design.md`. Mai domande "procedo?" o "ti torna la proposta?".
3. **Solo i dubbi davvero complicati vanno a Marco**: decisioni di prodotto o di design con conseguenze importanti, compromessi senza una scelta chiaramente migliore, scelte difficili da cambiare dopo. Chiedili con domande **a scelta multipla**:
   - 2-4 opzioni concrete per domanda, fino a 4 domande per giro (raggruppa quelle collegate);
   - l'opzione **consigliata sempre per prima**, con la scritta "(Consigliata)" nel nome e il motivo nella descrizione;
   - risposta **libera sempre possibile**: `AskUserQuestion` aggiunge da sé "Other"; se usi `request_decision` (thread di progetto, che non ha il testo libero) aggiungi come ultima opzione "Altro: rispondo in chat" e aspetta la risposta scritta.
4. Se ci sono dubbi per Marco, chiedi e aspetta; se non ce ne sono, **non fermarti**. Se l'explore è pura discussione (nessuna modifica al codice), non avviare la catena.

## 2. Propose e Apply (Sonnet, automatici)

Appena i dubbi sono chiariti, senza chiedere conferma e senza far rivedere la proposta:

1. **Propose**: esegui la skill `openspec-propose` (`/opsx:propose`). Input: richiesta di Marco, sintesi dell'explore, risposte alle domande. Le decisioni prese (da te o da lui) vanno nel `design.md`.
2. **Branch**: se sei su `main` crea `feat/fix/<nome-change>` (`fix/` per i bug, `feat/` altrimenti). Se sei già su un branch con lavoro estraneo alla change, parti da un nuovo branch da `main`; non usare `git stash`.
3. **Apply**: esegui la skill `openspec-apply-change` (`/opsx:apply`) e implementa **tutti** i task, spuntandoli in `tasks.md`. Se trovi un'ambiguità scegli l'opzione più coerente con spec, design e codice e annotala nel `design.md`.
4. **Verifica**: `pnpm build` (e `pnpm astro check` se disponibile); per le modifiche visibili apri il sito con il dev server, controlla desktop e mobile e salva uno screenshot fuori dal repository. Se falliscono, correggi e riprova.

## 3. PR e stop

1. Commit solo dei file della change (codice e `openspec/`): messaggio in inglese `feat: …` / `fix: …`, con il corpo che elenca i punti principali. **Prima del push** fai la revisione di sicurezza richiesta da `CLAUDE.md` (skill `security-audit`, guidance mode, diff con `git diff $(git merge-base HEAD origin/main)...HEAD`), riporta i problemi nella PR e solo allora esegui `git rev-parse HEAD > .claude/.security-review-ok`: l'hook `pre-push-security.sh` blocca il push altrimenti e blocca anche il push via API GitHub (usa sempre `git push`). Ripeti la revisione a ogni nuovo commit di feedback e dopo il commit di archive.
2. `git push -u origin <branch>` e PR verso `main` con `gh api repos/MarcoCivettini/Danamus-website/pulls` (il titolo è un conventional commit in inglese, breve). Il corpo segue gli eventuali template del repo e contiene: cosa e perché, modifiche principali, decisioni prese in autonomia (dal `design.md`) e **come verificare a mano**. La change **non è ancora archiviata**: resta in `openspec/changes/<nome>/`.
3. **Fermati.** Avvisa Marco una sola volta con numero e link della PR, cosa è stato verificato in automatico e cosa deve provare a mano. Non fare merge e non attivare l'auto-merge.

## 4. Dopo il test di Marco

- **Marco dà l'ok** (nel thread o a parole): sul branch della PR esegui l'archive con la skill `openspec-archive-change` (`/opsx:archive`, con sync delle delta spec), committa (`chore: archive <nome>`) e pusha. Poi fai il **merge della PR** (`gh api -X PUT repos/MarcoCivettini/Danamus-website/pulls/<n>/merge -f merge_method=squash`; "chiudere la PR" significa merge) e conferma a Marco con una riga. L'archive non richiede una PR a parte: entra nella stessa.
- **Marco dà feedback o chiede altro**: raccoglilo, aggiorna `tasks.md` (e `design.md`/spec se la richiesta cambia i requisiti, con `openspec-update-change`), implementa sullo stesso branch, riesegui la verifica, pusha e fermati di nuovo per un nuovo test. Ripeti finché non arriva l'ok. Se il feedback è una richiesta del tutto nuova, parte un nuovo giro dall'explore.
- Il merge e l'archive li fai **solo** dopo un ok esplicito di Marco: il silenzio non è un ok.

## Regole

- L'explore parte sempre per primo e con Opus; nessun codice prima di propose.
- Il codice lo scrive solo la fase Apply (o le correzioni dopo il feedback).
- Mai force push, mai push diretto su `main`, mai merge senza ok.
- Lingua: codice, commit, titoli PR e artefatti OpenSpec in inglese; testi visibili all'utente in italiano.
