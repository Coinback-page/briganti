# Briganti — contratto tecnico (v1)

Questo file è il contratto tra motore, contenuti e interfaccia. Chi implementa una
parte **non cambia il contratto**: se trova un problema lo segnala nel suo rapporto.
Esempio completo e funzionante di contenuto: `tools/fixture.js`.

## File e proprietà

| File | Cosa | Globale |
|---|---|---|
| `js/engine.js` | motore puro, nessun DOM | `BRIGANTI.Engine` |
| `js/content.js` | contenuti del capitolo | `BRIGANTI.content` |
| `js/ui.js` | interfaccia DOM | — |
| `index.html`, `css/style.css` | pagina | — |
| `tools/validate.js` | validatore dei contenuti (node) | — |
| `tools/playtest.js` | percorre tutto il grafo col motore (node) | — |
| `tools/fixture.js` | contenuto d'esempio minimo | `BRIGANTI.content` |

Niente dipendenze, niente build, niente moduli ES: **script classici**, così la
pagina funziona anche aperta da `file://`. Ogni file js usa questo schema, per
funzionare sia nel browser sia in node:

```js
(function (root) {
  var B = (root.BRIGANTI = root.BRIGANTI || {});
  B.Engine = { /* ... */ };
  if (typeof module !== 'undefined' && module.exports) module.exports = B.Engine;
})(typeof window !== 'undefined' ? window : globalThis);
```

Ordine degli script in `index.html`: `engine.js`, `content.js`, `ui.js`.

## Contenuto

```
content = {
  meta:     { titolo, sottotitolo, capitolo, inizio: nodoId, versione: 1 },
  persone:  { [id]: { nome, chiamata, ruolo, legame_iniziale?: numero,
                      impressioni: { bassa, media, alta } } },
  tratti:   { [id]: { nome, descrizione } },
  archivio: { [id]: { titolo, etichetta: Etichetta, testo: Testo, fonti?: [string] } },
  nodi:     { [id]: Nodo }
}
```

- `id`: minuscole, cifre, `_`. L'id `io` è riservato (il giocatore).
- `chiamata`: il vocativo con cui Carmine chiama la persona («Donà»).
- `impressioni`: frase che descrive come la persona ti guarda; il motore sceglie
  `bassa` se legame ≤ −2, `alta` se ≥ 2, altrimenti `media`. Mai numeri a schermo.
- `Etichetta`: `'documentato' | 'controverso' | 'inventato'`.
- `Testo`: array di blocchi. Blocco = stringa (un paragrafo) oppure
  `{ se: Cond, testo: stringa }`. Marcatura interna ammessa: solo `*corsivo*`.
  Il parlato usa «caporali».

### Condizioni (`Cond`)

```
{ flag: 'x' }                          { tratto: 'x' }
{ legame: ['persona', op, n] }         op: '>=' '<=' '>' '<' '=='
{ fatto: ['nodoId', Fatto] }           Fatto: 'obbedito' | 'a_modo_tuo' | 'disobbedito'
{ detto: ['nodoId', Detto] }           Detto: 'verita' | 'mezza' | 'bugia'
{ scelto: ['nodoId', 'opzioneId'] }
{ assegna: { persona: compitoId } }    solo negli esiti di un ordine_dato; parziale
{ modo: { persona: modoId } }          idem
{ non: Cond }   { tutti: [Cond] }   { uno: [Cond] }
```

`assegna` e `modo` guardano l'ordine dato nel nodo corrente. Per interrogare un
ordine passato: `{ ordinato: ['nodoId', 'persona', 'compitoId'] }`.

### Effetti (`Effetto`)

```
{ flag: 'x' }   { togli_flag: 'x' }   { tratto: 'x' }
{ legame: ['persona', delta] }        { incontra: 'persona' }
{ archivio: 'id' }                    { memoria: 'frase breve' }
```

`memoria` aggiunge una riga a «Quel che ricordi». Le persone di `da` e di
`persone` risultano incontrate automaticamente.

### Prossimo nodo

`prossimo: 'id'` oppure `[ { se: Cond, vai: 'id' }, ..., { vai: 'id' } ]` (vince la
prima che vale; l'ultima senza `se`).

### Nodi

Campi comuni facoltativi: `luogo`, `anno`, `titolo`, `effetti` (applicati
all'ingresso nel nodo).

**`narrazione`** — `{ tipo, testo, prossimo }`

**`scelta`** — `{ tipo, testo, opzioni: [ { id, etichetta, se?, testo?, effetti?, prossimo? } ], prossimo }`
Fasi: `scelta` → (se l'opzione ha `testo`) `esito` → avanti. `prossimo`
dell'opzione, se presente, prevale su quello del nodo.

**`ordine_ricevuto`** — qualcuno ti dà un ordine.

```
{ tipo, da: personaId, testo, ordine: stringa,
  esecuzioni: [ { id, fatto: Fatto, etichetta, se?, testo, effetti? } ],
  rapporto?: { domanda: stringa,
               risposte: [ { id, detto: Detto, etichetta, se?, testo, effetti? } ] },
  prossimo }
```

Fasi: `ordine` (scegli come eseguire) → `esito` → `rapporto` (chi ha dato l'ordine
chiede conto; scegli cosa dire) → `risposta` → avanti. Senza `rapporto` si salta da
`esito` ad avanti. Il motore registra `fatti[nodoId]` e `detti[nodoId]`.

**`ordine_dato`** — sei tu a dare ordini.

```
{ tipo, testo,
  persone: [personaId | 'io'],
  compiti: [ { id, etichetta, frase, frase_io?, solo?: [persona], unico?: bool } ],
  modi?:   [ { id, etichetta, frase } ],
  obbligatori?: [compitoId],
  repliche?: { [persona]: { [compitoId]: stringa } },
  esiti: [ { se?, testo, effetti?, prossimo? } ],
  prossimo }
```

- Ogni persona di `persone` riceve **esattamente un** compito; il modo è facoltativo.
- `frase`: seconda persona singolare, minuscola, senza punto («tieni la corda»).
  `frase_io`: prima persona («entro in acqua»); obbligatoria se il compito può
  toccare a `io`.
- `solo`: chi può ricevere il compito (assente = tutti). `unico`: al massimo una
  persona. `obbligatori`: compiti che qualcuno deve avere.
- Il motore compone le battute: per una persona
  `«{chiamata}, tu {frase}[ — {modo.frase}].»`, per `io` `«Io {frase_io}.»`.
- `repliche`: cosa risponde la persona all'ordine ricevuto.
- `esiti`: vale il primo la cui `se` è vera; l'ultimo non ha `se`.

Fasi: `componi` → `esito` → avanti. Il motore registra `ordini[nodoId]`.

**`carte`** — le versioni in contrasto.

```
{ tipo, titolo, intro?: Testo,
  voci: [ { chi, fonte?, tono: 'indulgente'|'accusatorio'|'neutro'|'popolare',
            etichetta: Etichetta, testo } ],
  sblocca?: [archivioId], prossimo }
```

**`fine`** — `{ tipo, titolo?, testo }`

## Motore

```
Engine.nuovaPartita(content)          → stato
Engine.vista(content, stato)          → Vista
Engine.agisci(content, stato, azione) → nuovo stato   (non muta l'ingresso;
                                                       lancia Error se l'azione non vale)
```

`stato` è JSON puro (serializzabile con `JSON.stringify`):

```
{ v: 1, nodo, fase, flags: {}, tratti: [], legami: {}, incontrati: [],
  fatti: {}, detti: {}, scelte: {}, ordini: {}, archivio: [], memorie: [],
  episodi: [],                             // v2.1, vedi «Mappa degli episodi»
  ultimo: null | { ... dati della fase corrente ... } }
```

Azioni:

```
{ tipo: 'continua' }
{ tipo: 'scegli', id }
{ tipo: 'ordina', assegnazioni: { [persona]: { compito: id, modo?: id } } }
```

`Vista` (tutto già risolto: condizioni valutate, testi filtrati):

```
{ nodo, tipo, fase, luogo?, anno?, titolo?,
  testo: [stringa],                       // paragrafi della fase corrente
  parlante?: { id, nome },                // chi dà l'ordine / fa la domanda
  battuta?: stringa,                      // l'ordine, o la domanda del rapporto
  opzioni?: [ { id, etichetta } ],        // → azione 'scegli'
  continua?: true,                        // → azione 'continua'
  componi?: { persone: [ { id, nome, chiamata } ],   // 'io' ha nome «Io»
              compiti: [ { id, etichetta, frase, frase_io?, solo?, unico? } ],
              modi:    [ { id, etichetta, frase } ],
              obbligatori: [id] },        // → azione 'ordina'
  ordini_detti?: [stringa],               // battute composte, in fase esito
  repliche?: [ { persona, nome, testo } ],
  voci?: [ { chi, fonte?, tono, etichetta, testo: [stringa] } ],
  sbloccate?: [ { id, titolo, etichetta } ],  // voci d'archivio appena sbloccate
  fine?: true,
  scheda: { tratti:   [ { id, nome, descrizione } ],
            persone:  [ { id, nome, ruolo, legame, impressione } ],   // solo incontrate
            memorie:  [stringa],
            archivio: [ { id, titolo, etichetta, testo: [stringa], fonti: [stringa] } ] } }
```

In ogni fase la vista ha **o** `opzioni`, **o** `continua`, **o** `componi`, **o** `fine`.

## Interfaccia

- Mostra la vista e manda azioni; non contiene regole di gioco.
- Stato: tenuto con `window.claude?.hot?.snapshot(() => stato)` e ripreso con
  `window.claude?.hot?.ready ? window.claude.hot.ready(start) : start(window.claude?.hot?.data ?? {})`;
  in più `localStorage` (chiave `briganti.v1`) in `try/catch`. Pulsante «Ricomincia»
  con conferma costruita nella pagina (niente `alert`/`confirm`/`prompt`).
- Nessun numero a schermo per legami e qualità: solo parole e tratti. I numeri stanno solo
  nelle righe del conto (capitoli, carte, nomi…).

## Immagini (v1.1)

Ogni nodo e ogni voce d'archivio può avere un campo facoltativo:

```
immagine: { src, alt, didascalia?, credito? }
```

- `src`: percorso relativo a `index.html`, sempre sotto `img/` (`img/vignette/…`
  per le illustrazioni disegnate per il gioco, `img/epoca/…` per le immagini
  d'epoca). Formati: svg, png, jpg, webp.
- `alt`: obbligatorio, descrive l'immagine a chi non la vede.
- `didascalia`: testo mostrato sotto. `credito`: autore, anno, fonte, licenza.
- Un'immagine d'epoca in un nodo o in archivio porta sempre `credito`.

Il motore copia il campo così com'è: `Vista.immagine` per il nodo corrente (in
tutte le sue fasi) e `immagine` in ogni voce di `Vista.scheda.archivio`. L'elenco
delle immagini disponibili, con descrizione e crediti, è `docs/immagini.md`.

## Forme verbali negli ordini (v1.2)

Quando il giocatore compone un ordine, i pulsanti mostrano il verbo **coniugato**,
mai l'infinito: sotto «Donà, tu…» si legge «entri in acqua», «tieni la corda»
(`frase`); sotto «Io…» si legge «entro in acqua» (`frase_io`). Per questo
`Vista.componi.compiti` porta anche `frase` e `frase_io`, e `modi` porta `frase`.
`etichetta` (all'infinito) serve solo per i messaggi su ciò che manca
(«Qualcuno deve entrare in acqua»).

## Schede dei nomi (v1.3)

I nomi di persone, luoghi e cose che compaiono nei testi sono cliccabili e aprono
una piccola scheda. Nuova sezione facoltativa del contenuto:

```
schede: { [id]: { nome, tipo: 'persona' | 'luogo' | 'cosa',
                  nomi: [stringa],          // le forme con cui compare nei testi
                  etichetta: Etichetta,     // che cosa si sa di lui/lei/esso
                  testo: [stringa],         // due o tre frasi, senza condizioni
                  immagine?: { src, alt, didascalia?, credito? } } }
```

- `nomi`: le forme esatte usate nei testi («don Vincenzo», «il signor C.»). Il
  confronto distingue maiuscole e minuscole, vale solo su parole intere e, se più
  forme si sovrappongono, vince la più lunga. Forme troppo generiche («il padre»,
  «lo zio») non vanno messe.
- Le illustrazioni delle schede stanno in `img/schede/<id>.svg` (quadrate,
  `viewBox="0 0 800 800"`, carboncino come le vignette). Un ritratto o una veduta
  d'invenzione lo dichiara in `didascalia` («Disegno d'invenzione»); un'immagine
  d'epoca sotto `img/epoca/` porta `credito`.
- `etichetta` riguarda la persona o il luogo (documentato / controverso /
  inventato), non il disegno.
- Il motore passa le schede così come sono in `Vista.schede` (stessa forma, sempre
  presente, `{}` se il contenuto non ne ha). Non c'è stato di gioco: aprire una
  scheda non è un'azione.
- L'interfaccia collega i nomi nei testi di scena, nelle battute, negli esiti,
  nelle voci delle carte e nei testi dell'archivio; non dentro i pulsanti. In ogni
  schermata collega solo la **prima** comparsa di ciascuna scheda.

## Scelte e fonti (v1.4)

Ogni cosa che il giocatore può scegliere dichiara che rapporto ha con le fonti.
Campi facoltativi su ogni voce di `opzioni` (nodi `scelta`), `esecuzioni` e
`rapporto.risposte` (nodi `ordine_ricevuto`):

```
storia?: Etichetta        // 'documentato' | 'controverso' | 'inventato'
storia_nota?: stringa     // una riga: «Così nell'autobiografia», «Invenzione del gioco»
```

- `documentato`: è ciò che accadde secondo fonti indipendenti. `controverso`: è
  ciò che racconta una fonte sola (di solito Crocco) o su cui le fonti discordano.
  `inventato`: è una possibilità che il gioco offre e che nessuna fonte riporta.
- Il motore copia i due campi in ogni voce di `Vista.opzioni`
  (`{ id, etichetta, storia?, storia_nota? }`). Attenzione al nome: `etichetta` in
  un'opzione è il testo del pulsante, `storia` è il rapporto con le fonti.
- L'interfaccia mostra `storia` sul pulsante con lo stesso segno usato per le
  etichette dell'archivio, e `storia_nota` in piccolo.

## Avanzamento nel capitolo (v1.5)

Il lettore deve sapere a che punto è del capitolo. Il motore aggiunge alla vista:

```
Vista.avanzamento = { passo, passi }
```

- `passi`: lunghezza in nodi del percorso più lungo da `meta.inizio` a un nodo
  `fine`. `passo`: `passi` meno la lunghezza del percorso più lungo dal nodo
  corrente a un `fine`, più uno. All'inizio vale 1, su un nodo `fine` vale `passi`,
  e non torna mai indietro. È una proprietà del grafo, non dello stato: le
  condizioni dei `prossimo` si ignorano (si considerano tutti i rami).
- Se il grafo ha un ciclo il campo non compare.
- L'interfaccia lo mostra come un cursore, senza numeri a schermo.

### Il cursore sono le orme

Il cursore è un tratturo appena accennato su cui restano le orme di chi cammina:
un paio di orme per ogni passo già fatto, niente davanti. Nel primo capitolo sono
piedi scalzi di ragazzo; nei capitoli successivi potranno cambiare (scarpe
chiodate, ferri di cavallo) con `meta.orme?: 'scalzo' | 'scarpa' | 'cavallo'`
(predefinito `scalzo`), che il motore copia in `Vista.orme`.

## Più capitoli (v2.0)

Il gioco ha nove capitoli. Ogni capitolo è un file a sé; il contenuto che motore e
interfaccia vedono resta **un solo oggetto**, ottenuto unendoli.

### File

- `js/capitoli/c1.js` … `c9.js`: ciascuno chiama

  ```js
  BRIGANTI.registra({
    capitolo: { id: 'c2', numero: 2, titolo, sottotitolo?, periodo: '1849–1852',
                inizio: nodoId, orme?: 'scalzo' | 'scarpa' | 'cavallo' },
    persone: {…}, tratti: {…}, archivio: {…}, schede: {…}, nodi: {…}
  });
  ```

- `js/content.js`: definisce `BRIGANTI.registra` e `BRIGANTI.content`, l'unione:

  ```
  { meta: { titolo, sottotitolo, versione: 2, inizio, capitoli: [capitolo…] },
    persone, tratti, archivio, schede, nodi }
  ```

  `meta.capitoli` è ordinato per `numero`; `meta.inizio` è l'inizio del primo.
  Nel browser i capitoli sono `<script>` dopo `content.js` (ordine in
  `index.html`: `engine.js`, `content.js`, i capitoli, `ui.js`); in node
  `require('./js/content.js')` carica da sé i file `js/capitoli/c*.js` presenti e
  restituisce il contenuto unito. Un capitolo non ancora scritto semplicemente manca.

### Identificatori

- Tutti gli id sono **unici in tutto il gioco**. Dal capitolo 2 in poi i nodi, le
  voci d'archivio, i flag e le schede proprie del capitolo portano il prefisso
  `cN_` (`c2_caserma`, `c2_arch_diserzione`). Gli id del capitolo 1 restano come sono.
- Persone e tratti che tornano usano lo **stesso id** e si definiscono solo nel
  capitolo in cui compaiono la prima volta. Registrare un id già presente è un
  errore. L'elenco di ciò che esiste già è in `docs/BIBBIA.md`.

### Passaggio da un capitolo all'altro

- Un nodo `fine` può avere `capitolo_successivo: 'c2'`. In quel caso la vista ha
  `fine: true` e `prossimo_capitolo: { id, numero, titolo, periodo }`, e vale
  l'azione `{ tipo: 'vai_capitolo', id }`: lo stato resta tutto (tratti, legami,
  incontrati, flag, fatti, detti, scelte, ordini, archivio, memorie) e il nodo
  diventa l'`inizio` del capitolo.
- `Engine.nuovaPartita(content, { capitolo: 'c3' })` comincia da quel capitolo
  con lo stato vuoto (per l'indice dei capitoli).
- `Vista.capitolo = { id, numero, titolo, periodo }` è il capitolo del nodo
  corrente; `Vista.capitoli` è l'elenco di tutti, per l'indice. `Vista.orme` viene
  dal capitolo. `Vista.avanzamento` si calcola dentro il capitolo corrente.

### Ciò che un capitolo eredita

Un capitolo può leggere tratti, legami, flag, `fatto`, `detto`, `scelto`,
`ordinato` dei capitoli precedenti, ma **deve funzionare anche se mancano tutti**
(chi comincia dall'indice). Quindi le condizioni su cose ereditate stanno solo
nei blocchi di testo, oppure su opzioni e `prossimo` che hanno comunque
un'alternativa senza condizione. Il playtest prova ogni capitolo dal suo inizio
con lo stato vuoto: `node tools/playtest.js [contenuto] [idCapitolo]`, tutti se
l'id manca.

### Regole per chi scrive: tenere basso il numero di stati

Il playtest distingue due stati solo se cambia il risultato di una condizione che
si può ancora incontrare da quel nodo alla fine del capitolo. Dalla v2.2 le condizioni
che scelgono solo un paragrafo non contano, se quel testo ne ha almeno uno senza
condizione: non cambiano i percorsi. Contano quelle di `prossimo`, opzioni, esiti ed
episodi. Quindi:

1. Ogni fatto indipendente riletto più avanti può raddoppiare gli stati finché
   non viene letto per l'ultima volta: rileggilo presto. Costano di più i fatti
   dell'inizio riletti nei `fine`: non più di 10–12 insieme.
2. Flag, memorie, archivio e `incontra` che nessuno legge non costano niente.
3. I legami costano se una condizione li legge: leggine pochi per capitolo.
4. In un `ordine_dato` gli ordini possibili sono circa compiti^persone ×
   (modi+1)^persone. Con 4 persone: al massimo 4 compiti, `solo`/`unico` dove
   hanno senso, un modo o nessuno.
5. Per ricordare un ordine più avanti, metti un flag nell'esito o usa un solo
   `ordinato`, non uno per ogni persona e compito.
6. Mentre scrivi: `node tools/playtest.js js/content.js c5`. Prima di consegnare,
   senza id: girano anche partite intere a caso attraverso i capitoli.


## Mappa degli episodi (v2.1)

Un nodo `mappa` è un albero di episodi brevi: il giocatore sceglie che cosa
raccontare e in che ordine, poi esce. Esempio completo: `c2_mappa` in `tools/fixture.js`.

```
{ tipo: 'mappa', luogo?, anno?, titolo?, immagine?, effetti?,
  testo: Testo,                       // la cornice
  episodi: [ { id,                    // unico in tutto il gioco (dal capitolo 2: cN_…)
               titolo, nota?,         // breve; la nota è una riga
               vai: nodoId,           // il primo nodo dell'episodio
               obbligato?: true,      // va raccontato prima di poter uscire
               dopo?: [episodioId],   // si apre quando questi sono fatti: fa la forma dell'albero
               se?: Cond } ],         // se è falsa l'episodio non esiste per questa partita
  esci: stringa,                      // il testo del bottone d'uscita
  prossimo }                          // dove si va uscendo, come negli altri nodi
```

- Un episodio finisce con un nodo il cui `prossimo` è l'id della mappa.
- Condizione `{ episodio: 'id' }`: vera se l'episodio è stato raccontato. Vale ovunque.
- Stato: `episodi: []`, gli id nell'ordine in cui si sono cominciati (si segnano
  entrando). Una partita salvata senza il campo si carica come se fosse vuoto.
- Azioni: `{ tipo: 'episodio', id }`, solo se l'episodio è aperto; `{ tipo: 'esci' }`,
  solo se tutti gli obbligati che esistono sono fatti.
- Vista, fase `mappa`: `episodi: [ { id, titolo, nota?, stato: 'fatto' | 'aperto' |
  'chiuso', obbligato, dopo } ]`, `puo_uscire`, `esci`, `saltati` (i titoli di quelli
  non ancora raccontati). In questa fase `episodi` sta al posto di `opzioni`,
  `continua`, `componi` e `fine`.
- Un `dopo` che indica un episodio inesistente in questa partita non conta (e nella
  vista non c'è). Un episodio già raccontato resta sull'albero anche se la sua `se`
  smette di valere.
- Gli `effetti` della mappa valgono solo la prima volta, non a ogni ritorno.

### Le orme

Nel conto dei `passi` una mappa vale uno più il numero dei suoi episodi; i nodi degli
episodi non contano. Sulla mappa e dentro gli episodi `passo` è la posizione della
mappa più gli episodi cominciati: ogni episodio lascia un'orma, e uscendo prima si
salta in avanti. I capitoli senza mappa contano come prima (v1.5).

### Come si vede

- L'albero segue `dopo`: ogni episodio pende dal **primo** della sua lista. Gli altri
  padri non hanno un tratto: finché mancano, il bottone dice «Prima racconta …».
- Su schermo stretto è un albero a rientri; su quello largo i rami si affiancano,
  fino a cinque colonne.
- Tornando alla mappa la vignetta non si ripete, così l'albero è subito in vista.
- Gli obbligati portano un asterisco. Se si può uscire e restano episodi, una riga
  avvisa delle pagine bianche; non c'è conferma.

### Regole per chi scrive

1. Un episodio può dare per letti solo quelli che stanno nel suo `dopo` (e prima di
   quelli). Per gli altri usa un blocco `{ se: { episodio: … } }`.
2. Ogni strada che parte da `vai` torna alla mappa o arriva a un `fine`, senza girare
   in tondo e senza passare per un'altra mappa. Un obbligato deve poter tornare.
3. La cornice si rilegge a ogni ritorno: falla breve e cambiala con `{ episodio }`.
4. Quattro livelli di profondità al massimo: sul telefono ogni livello stringe i bottoni.
   Titolo di due o tre parole, nota di una riga.
5. `titolo` e `nota` si leggono anche quando l'episodio è chiuso: non svelano il finale.
6. Stati nel playtest: l'ordine non conta, conta quali episodi sono fatti. Con *n*
   episodi liberi sono 2ⁿ insiemi, moltiplicati per i fatti riletti dopo. `dopo` li
   riduce molto; oltre otto o dieci episodi, controlla con `node tools/playtest.js
   js/content.js cN`. Ciò che si rilegge solo dentro un episodio smette di costare
   quando l'episodio è raccontato.

## Le qualità (v2.2)

Il senso è in `docs/BIBBIA.md` §8: non sono misure oggettive, è come il vecchio si vede.
Cinque id fissi: `paura` (la paura che facevo), `banda` (i miei uomini), `testa`, `cuore`,
`ombra` (quanto il racconto si è allontanato dalle carte).

### Contratto

```
meta.qualita: { [id]: { nome, livelli: { bassa, media, alta }, su, giu } }   // js/content.js
stato.qualita: { paura: 0, banda: 0, testa: 0, cuore: 0, ombra: 0 }          // interi, 0…20
effetto:    { qualita: ['paura', 1] }          // delta intero, dovunque stanno gli effetti
condizione: { qualita: ['paura', '>=', 4] }    // >= <= > <, dovunque stanno le condizioni
```

- `livelli`: la frase del vecchio per ogni livello. `su` e `giu`: la riga che compare
  quando una scelta sposta la qualità. Si ritoccano in `js/content.js`.
- Sotto 0 e sopra 20 non si va: ciò che avanza si perde. Una partita salvata senza il
  campo si carica con tutti zeri.
- `Vista.scheda.qualita: [ { id, nome, valore, livello, descrizione } ]`, sempre nell'ordine
  qui sopra. Vuota se il contenuto non ha `meta.qualita`.
- `Vista.spostamenti: [ { id, nome, verso: 'su' | 'giu' } ]`: ciò che ha mosso l'ultima
  azione, al netto, prima le qualità mosse di più. Manca se non si è mosso niente. Dopo
  un'opzione senza `testo` compare nel nodo seguente.

### Misura, nel capitolo numero N

| | Condizione | cap. 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 |
|---|---|---|---|---|---|---|---|---|---|---|
| alta | `>= N + 1` | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 |
| bassa | `<= (N − 1) / 2`, per difetto | 0 | 0 | 1 | 1 | 2 | 2 | 3 | 3 | 4 |

Fra le due è `media`. `livello` si calcola sul capitolo in corso: entrando in un capitolo
nuovo una qualità può scendere di livello senza che il suo valore cambi.

### Regole per chi scrive

1. In un capitolo ogni qualità si muove al netto, lungo un percorso, fra −2 e +3; `ombra`
   fra 0 e +3. Di solito si sposta di 1; di 2 solo la scelta che segna il capitolo.
2. Solo le due soglie della tabella. `> N` vale `>= N + 1`, e `< N + 1` vale «non alta».
3. Chi comincia da qui ha tutti zeri: ogni condizione su una qualità ha un'alternativa. Mai
   un episodio obbligato dietro una qualità (salvo due obbligati che si completano, uno
   per «alta» e uno per «non alta»); mai un nodo in cui resta solo un'opzione che la richiede.
4. Ogni opzione, esecuzione, risposta ed esito sposta una qualità, oppure apre o chiude
   qualcosa, oppure è riletto più avanti. Un flag che nessuno rilegge non basta.
5. `ombra` sale quando il vecchio ingrandisce, tace, sposta la colpa o dice che c'era;
   subito dopo la carta o l'archivio dice che cosa risulta dalle fonti.
6. A schermo vanno due righe di spostamento al massimo: una scelta che muove tre qualità
   ne mostra solo due.

### Controlli

- `tools/validate.js`. Errori: id sconosciuto, delta non intero o zero, operatore non
  ammesso, `meta.qualita` incompleta, episodio obbligato o ultima uscita di un nodo che una
  qualità può togliere. Avvisi: soglia fuori misura, delta oltre 2, scelta che non cambia
  niente, uscita dubbia (dipende da flag o legami che il validatore non può conoscere: decide il playtest).
- `tools/playtest.js` esplora ogni capitolo da tre profili: tutte a zero, tutte a `N + 1`, tutte
  a zero con `ombra` a `N + 1`. Dice che cosa compare «solo con qualità ereditate» e, nelle partite
  intere a caso, di quanto si è mossa ogni qualità in ogni capitolo.
- Stati: una qualità costa solo finché si può ancora leggere una sua soglia, e solo se i
  delta che restano prima di quella lettura bastano a scavalcarla. In quel caso conta il
  valore esatto; altrimenti conta solo da che parte sta. Nei blocchi di testo leggerle è gratis (vedi «tenere
  basso il numero di stati»). Costano quelle lette da `prossimo`, opzioni, esiti ed
  episodi: leggile presto, e per scegliere la chiusura di un capitolo usane una o due, non cinque.

### Come si vedono

- «Il conto» si apre con «L'ombra»: un uomo la cui ombra a terra si allunga con `ombra`, poi
  le altre quattro con un tratto e la frase del livello. Nessun numero; il livello è detto
  a parole nel testo alternativo.
- Sotto il testo, dopo una scelta, `su` o `giu` in corsivo.
- La linguetta «Il conto» e il bottone «Taccuino» portano il segno delle novità quando una
  qualità cambia livello, finché non si guarda la pagina.

## Taccuino ad agenda (v2.1)

Il taccuino (`#scheda`) è una finestra a forma di agenda. Le parti (Il conto, Di te,
Chi hai incontrato, Nomi, Quel che ricordi, Archivio) sono pagine, una alla volta, e si
cambiano coi segnaposti: `tablist`, frecce, Home e Fine. Si riapre sull'ultima pagina
guardata (`localStorage`, chiave `briganti.pagina.v1`, non è stato di gioco). Il segno
delle novità sta sulla linguetta dell'archivio finché non la si apre.
