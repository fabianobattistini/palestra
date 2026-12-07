# Scheda Palestra: app installabile (PWA)

## Cosa c'è in questa cartella
| File | A cosa serve |
|---|---|
| `index.html` | l'app |
| `manifest.webmanifest` | nome, icona e colori per l'installazione su Android |
| `sw.js` | fa funzionare l'app offline e gestisce gli aggiornamenti |
| `*.woff2`, `fonts.css` | i caratteri, salvati in locale (niente internet richiesto) |
| `icon-*.png`, `icon.svg`, `apple-touch-icon.png` | le icone dell'app |
| `.nojekyll` | serve a GitHub Pages, non toccarlo |

L'app deve stare su un sito **https**: aperta come file dal telefono non si installa.

## Pubblicarla gratis con GitHub Pages (10 minuti, dal computer)
1. Crea un account su https://github.com (se non ce l'hai).
2. In alto a destra **+ → New repository**. Nome: `palestra`. Lascialo **Public** e premi **Create repository**.
3. Nella pagina del repository clicca **uploading an existing file**.
4. Seleziona **tutti i file** di questa cartella (Ctrl+A / Cmd+A), trascinali nella pagina di GitHub e premi **Commit changes**. Non ci sono sottocartelle.
   - Il file `.nojekyll` è nascosto: su Mac premi Cmd+Shift+. per vederlo, su Windows attiva "Elementi nascosti". Se non riesci a caricarlo l'app funziona lo stesso.
5. Vai su **Settings → Pages**. In "Branch" scegli `main` e la cartella `/ (root)`, poi **Save**.
6. Dopo 1-2 minuti l'app è su `https://TUO-NOME-UTENTE.github.io/palestra/`.

Nota: un repository pubblico rende visibile il codice dell'app, non i tuoi dati. Pesi e allenamenti restano solo sul telefono.

## Installarla su Android
1. Apri l'indirizzo con **Chrome**.
2. Tocca **Installa** nel riquadro in alto nell'app, oppure menu ⋮ → **Installa app** / **Aggiungi a schermata Home**.
3. Trovi l'icona con i dischi nella Home: si apre a schermo intero e funziona anche senza rete.

## Consigli per il timer
- In **Scheda → Timer e suoni** premi **Prova timer 5 s** con le cuffie.
- Attiva **Notifica a fine recupero**: se esci dall'app per un attimo (musica, messaggi), ti arriva la notifica.
- Se il suono non arriva con lo schermo bloccato: Impostazioni Android → App → Chrome → Batteria → **Senza restrizioni**.

## I tuoi dati
Restano **solo sul telefono**. In **Scheda → Backup** usa **Esporta backup** ogni tanto: il file finisce nei Download.
Per cambiare telefono, o se cancelli i dati di Chrome, usa **Importa backup**.

## Aggiornare l'app in futuro
1. Sostituisci i file modificati nel repository.
2. In `sw.js` aumenta il numero in `VERSION = 'palestra-v2'` (es. `'palestra-v3'`) (e così via a ogni modifica).
3. Alla prossima apertura l'app mostra **"Nuova versione disponibile → Aggiorna"**. I tuoi dati restano.
