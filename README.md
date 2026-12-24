# Briganti

Un gioco narrativo-gestionale sul brigantaggio postunitario, che segue la vita di Carmine Crocco (Rionero in Vulture, 1830 – Portoferraio, 1905), con Ninco Nanco come luogotenente nei capitoli successivi. Il giocatore gioca il racconto che Crocco, vecchio e in carcere, fa della propria vita, e le versioni in contrasto di ogni episodio importante restano affiancate, senza una verità imposta.

## Come si gioca

Aprire `index.html` in un browser. Non serve un server né una connessione: il gioco funziona anche da `file://`.

## Struttura

- `index.html`, `css/` — la pagina e lo stile
- `js/engine.js` — il motore di gioco, puro, senza DOM
- `js/content.js` — i contenuti del capitolo
- `js/ui.js` — l'interfaccia
- `tools/` — controlli e strumenti di sviluppo
- `docs/` — design e contratto tecnico

## Controlli

Due comandi, entrambi con Node, senza dipendenze:

- `node tools/validate.js [percorso]` — controlla staticamente il contenuto (per default `js/content.js`): riferimenti, tipi, condizioni ed effetti. Esce con codice 1 se trova errori.
- `node tools/playtest.js` — percorre il grafo del gioco col motore.

## Documentazione

- `docs/DESIGN.md` — idee di design, tono e struttura del capitolo
- `docs/SPEC.md` — il contratto tra motore, contenuti e interfaccia, con la forma dei dati

## Licenza

Il gioco (codice, testi e disegni) è distribuito con licenza GNU Affero General Public License, versione 3: vedi `LICENSE`.

I libri nella cartella `fonti/` sono opere di pubblico dominio. Gli EPUB sono edizioni digitali di lettura delle Edizioni coinback.page, ricavate dal testo delle copie a stampa dell'epoca.
