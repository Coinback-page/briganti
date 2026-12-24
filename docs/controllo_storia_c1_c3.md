# Controllo della storia, capitoli 1–3

Rapporto di sola lettura, riportato com'era, con l'esito della correzione accanto a ogni voce. Numeri di riga e citazioni del gioco sono quelli di **prima** delle correzioni.

## Rettifica al rapporto: il 16 aprile

Il rapporto (n. 11 e cronologia) dava per buona una «ribellione» del 16 aprile 1860 con più di dieci uomini. È quasi certamente un errore di data. Il verdetto trascritto da Del Zio (p. 217) scrive 1860, ma l'accusa corrispondente (p. 211) parla di «regie truppe con la Guardia Nazionale», di «reazioni del Melfese» e di Crocco e Summa al comando: è l'aprile 1861. Se il refuso sia della stampa o dell'OCR non si è potuto controllare. Lo scontro è stato tolto dal c3; il dubbio è spiegato in `c3_arch_sessanta`. Per il 1860 resta «altri due compagni» (Crocco, 1872), contro la «prima banda» di Del Zio, p. 122.

## Corretto oltre le 27 voci

- `tre_tomoli`: don Ferdinando voleva regalare i duecento scudi, e fu Carmine a rifiutare (autobiografia, p. web 21).
- `arch_quarantotto`: etichetta «controverso», perché la fonte è solo Wikipedia.

## Rapporto

**VERDETTO.** I capitoli 1–3 reggono su date, citazioni e capi d'accusa. Non ho trovato errori «gravi». Restano 12 problemi medi, quasi tutti di tre tipi: episodi saltabili del c1 che lasciano riferimenti o avvertenze scoperti, fonti riferite male in archivio, divergenze non dichiarate dal testo di Crocco.

**Fonti che ho letto direttamente**
- [AUT] Autobiografia, trascrizione adamoli.org, p. web 2–14 e 16–25 (la 3 e la 15 sono vuote).
- [DZ] Del Zio, pp. 113–124 (prefazione e inizio del cap. I), 203–204 e, dalla sentenza, 209–217.
- [INT] Verbale del 1872 (copia d'archivio).
- [RIB] Intervista Ribolla, quasi per intero.
- [WIT] Voce Crocco di Wikipedia in italiano, per estratti. [DBI] e la voce Treccani su Curci li ho letti solo in sintesi automatica.

«Verificato» vuol dire riscontrato lì. I problemi di percorso li ho dedotti leggendo nodi e condizioni: non ho eseguito il gioco.

---

## PROBLEMI

### Medi

**1. [cat. 3] c1.js:1564–1570, `leva`: il padre torna libero senza che nessuno lo dica**
- `ep_pecore` (obbligato) dice «Mio padre l'avevano messo in carcere». La scarcerazione è raccontata solo in `cecco` (`ep_madre`), ed è data per avvenuta in `cappello`. Entrambi sono saltabili.
- Chi li salta trova alla partenza «Mio padre mi accompagnò fino all'ultima casa», subito dopo averlo saputo in carcere.
- Certezza: alta (lettura delle condizioni).
- Correzione: nel blocco `non ep_cappello` (riga 1566), se manca anche `ep_madre`, aggiungere: «Era uscito dopo trentun mesi: a sparare era stato un altro, e l'aveva confessato morendo».
- **Esito: corretto. `leva`: riga sulla scarcerazione per chi salta sia `ep_madre` sia `ep_cappello`.**

**2. [cat. 3] c1.js:1626, `fine_riga`: richiamo a una scena forse non letta**
- «Mio padre, almeno, il gancio andava a toccarlo» appare se `detto porta bugia`. Il gesto però sta in `arresto` (riga 1029, `ep_padre`, saltabile). Un altro accenno al gancio è solo nel ramo `tengo_bugia` di `cappello`.
- Certezza: alta. Caso minore dello stesso tipo: riga 1468, «guardò la porta, e il gancio… Sempre uguale». Senza `ep_padre` non si sa che il padre avesse scoperto la bugia.
- Correzione: aggiungere la condizione `episodio: 'ep_padre'` alla riga 1626.
- **Esito: corretto. `fine_riga` e `cappello` (risposta `tengo_bugia`) ora chiedono anche `ep_padre`.**

**3. [cat. 2] c1.js:249–257 e 313–320: scene inventate che restano senza avvertenza**
- «Il padre legato sulla soglia è una scena del gioco» sta in `arch_cecco`, sbloccata solo da `carte_padre` (`ep_madre`). «La lettera dal carcere… scene del gioco» sta in `arch_cappello`, sbloccata solo da `masseria` (`ep_cappello`).
- Chi gioca `ep_padre` e salta quei due episodi non vede mai dichiarate le due invenzioni.
- Certezza: alta.
- Correzione: creare una voce propria, sbloccata da `lettera`, oppure sbloccare lì `arch_cecco` senza anticipare la confessione.
- **Esito: corretto. Voce nuova `arch_arresto`, sbloccata da `lettera`.**

**4. [cat. 2] c2.js:997–998, `c2_carte_onore`: indagine attribuita alla persona sbagliata**
- Il gioco dice che Massa «Fece domande a Rionero… non trovò traccia», con fonte «Le sue indagini, riferite da Del Zio e da E. Cinnella».
- In [DZ] p. 120 l'indagine è di Del Zio: Massa chiama il fatto «un punto oscuro», poi Del Zio scrive «dallo studio del processo e dalle notizie assunte dai contemporanei… **mi** è risultato essere completamente falso».
- Che indagasse Massa, «con l'ausilio» di Del Zio, lo dice solo [WIT]. L'equivoco è anche in `fonti_c2_c3.md` §2.3–2.4.
- Certezza: verificato.
- Correzione: «Massa lo chiamò un punto oscuro. A cercare a Rionero e nel processo dice di essere stato Del Zio; per Wikipedia indagò anche Massa». Togliere Del Zio dalla fonte dell'indagine di Massa.
- **Esito: corretto. `c2_carte_onore`, `c2_arch_peppino`, `fonti_c2_c3.md` §2.3–2.4.**

**5. [cat. 1] c3.js:322, scheda `c3_fortunato`, e c3.js:200, `c3_arch_sessanta`: affermazione falsa sulle fonti**
- Il gioco dice «Nelle carte che abbiamo letto non c'è altro su di lui» e «sappiamo solo che fu rapinato».
- Tra le accuse del 1872 ([DZ] p. 214, capo 28) c'è una seconda rapina, un cavallo al «sig. Gennaro Fortunato di detto Comune», cioè **Rionero**, il 27 febbraio 1863 a Canosa, insieme all'uccisione di Angelo Giansante. È quindi un compaesano, derubato due volte secondo l'accusa.
- Certezza: verificato.
- Correzione: «Signore di Rionero. Gli furono tolti tre cavalli il 14 maggio 1860; altre accuse su di lui sono di anni dopo». Nella scheda niente anticipazioni; il 1863 va in archivio.
- **Esito: corretto. Scheda `c3_fortunato`, `c3_arch_sessanta`. In archivio anche lo zio Gennaro di Giustino Fortunato e gli arresti del dicembre 1861 [DBI].**

**6. [cat. 1/2] c2.js:793–812, `c2_supplica`, e 162–170, `c2_arch_gendarmi`: la minaccia al re**
- Nel gioco la minaccia è una terza lettera, una riga in fondo a una supplica o una frase gridata in camerata.
- In [RIB] Crocco dice di averla detta **a voce al re**: «un giorno dissi al Re, che avevo spesso occasione di avvicinare essendo soldato: o provvedi per quelle creature…». L'archivio scrive solo «lo minacciò» e non dichiara che le tre varianti sono del gioco.
- Stona anche c3.js:852 (`c3_re`): «non ci eravamo mai visti».
- Certezza: verificato.
- Correzione: in archivio, «Dice di averlo detto al re in persona; la terza lettera e la camerata sono nostre». In `c3_re` togliere «non ci eravamo mai visti», o farlo notare dal signore a chi ha scelto i gendarmi.
- **Esito: corretto. In scena: `c2_supplica` (opzione `forte`, ora detta al re in persona) e `c3_re`. In carta: `c2_carte_gendarmi`. In archivio: `c2_arch_gendarmi`.**

**7. [cat. 1, anacronismo] c2.js:332–339, `c2_giuramento`, «primavera 1849»: il gesuita sul pulpito**
- I gesuiti furono espulsi dal Napoletano nella primavera del 1848 (Wikipedia, voce Curci; la voce sul Gesù Nuovo conferma l'allontanamento del 1848). Curci torna a Napoli a fine 1849 (voce Treccani); il generale Roothaan arriva a metà gennaio 1850.
- Settembrini descrive l'uso nel 1847, prima dell'espulsione. `c2_arch_compagni` dichiara inventate le parole, non il problema della data.
- Certezza: espulsione verificata; assenza nella primavera 1849 molto probabile. La data esatta del rientro non l'ho trovata.
- Correzione: «un predicatore» al posto di «il gesuita», anche alla riga 128. Nella voce su Settembrini (riga 424) il gesuita resta.
- **Esito: corretto. `c2_giuramento`: predica un prete; `c2_carte_soldato` data Settembrini; `c2_arch_compagni` spiega perché.**

**8. [cat. 3/1] Padre e Rosina a Rionero: c1.js:1435–1475 (`cappello`), c2.js:955 (`c2_rosina`: «Le chiesi di tata. “Dorme”»)**
- In [AUT] 17, nel 1845 Carmine lascia il padre «al podere del suo padrone», torna a Rionero **con Rosina**, e lei gli tiene la casa fino alla leva. In [AUT] 22 Rosina è «senza padre e senza madre, lontani».
- Il gioco mette il padre in casa a Rionero e tace la convivenza dei due fratelli. `arch_cappello` dichiara inventata la domenica, non lo spostamento del padre; `c2_arch_peppino` non dice nulla su questo.
- Certezza: verificato. La BIBBIA fissa il padre a Rionero: è una divergenza da dichiarare, non un errore di coerenza.
- Correzione: una riga in `arch_cappello` e in `c2_arch_peppino`; in `masseria` aggiungere «Rosina mi teneva la casa».
- **Esito: corretto in parte. Rosina tiene la casa in `masseria` e `leva`; lo spostamento del padre è dichiarato in `arch_cappello`, `arch_leva` e `c2_arch_peppino`. Il padre resta a Rionero, come vuole la BIBBIA.**

**9. [cat. 4/5] c1.js:1548, `quarantotto`, e 321–329, `arch_ferdinando`: chi uccide don Ferdinando**
- Il gioco: «si sparò per le strade… Morì sotto il palazzo del duca di Gravina». Non dice chi lo uccise né da che parte stava.
- [AUT] 21: era «immischiato nei partiti politici» e «fu trucidato dagli **Svizzeri mercenari**», cioè dalle truppe del re. L'unico signore buono muore per mano dei soldati di Ferdinando II, e dieci mesi dopo Carmine ne porta la divisa. È un paradosso forte, ed è perso.
- Certezza: verificato.
- Correzione: «Stava coi liberali. Lo ammazzarono gli Svizzeri, i soldati che il re pagava», e la stessa cosa in archivio come racconto di Crocco.
- **Esito: corretto. In scena: `quarantotto` e `leva`; in archivio: `arch_ferdinando`; scheda nuova `svizzeri`.**

**10. [cat. 1/4] c1.js:249–256, `arch_cecco`, e 1189–1198, `cecco`: Crocco si contraddice e il gioco non lo dice**
- [AUT] 9–10: lo sparatore è un «vile» che incolpa apposta il padre con false testimonianze; la mandante è «una druda di Don Vincenzo». [AUT] 12–13: è zio Cecco, stimato da tutti, che vendica Margherita.
- Manca anche che per i delitti di Cecco altri furono «in vece sua fucilati» ([AUT] 13).
- Certezza: verificato. Per il gioco è materia ideale.
- Correzione: due righe in `arch_cecco`.
- **Esito: corretto. In scena: `cecco`; in carta: `carte_padre`, le due versioni una accanto all'altra; in archivio: `arch_cecco`.**

**11. [cat. 5] c3.js:195–203, 974 e 991–1001: il 1860 è ridotto**
- [DZ] p. 122: in primavera Crocco «divenne capo di una prima banda, formata quasi tutta di coloni del bosco di Lagopesole», con Vincenzo **Mastronardi** e Michele De Biase. Mastronardi e la banda non compaiono nel capitolo.
- La carta si intitola «Da aprile ad agosto» ma l'elenco d'archivio finisce al 27 giugno, più generiche estorsioni a Ripacandida. Mancano il **sequestro di Michele Anastasia, 14 luglio** (citato dal c4), i fatti del 2 agosto contro i Perrella e del 5 agosto a Salandra ([DZ] pp. 210–211, 216).
- c4.js:370 dice «con altri due»; c3.js:974 dice «ce n'erano altri»; per la ribellione del 16 aprile la sentenza parla di più di dieci persone ([DZ] p. 217).
- Certezza: verificato.
- Correzione: completare `c3_arch_sessanta`, nominare Mastronardi, allineare il c4.
- **Esito: corretto, con una **rettifica**: vedi sotto, 16 aprile. `c3_tre_cavalli`, `c3_carte_sessanta` (tre versioni sul numero degli uomini), `c3_arch_sessanta`, scheda `c3_damato`. Il c4 va bene com'era.**

**12. [cat. 3] c2.js:689, `c2_dettatura` (`vero_bugia`): ricordo falso in un ramo**
- «di quando le avevo letto *torna presto*. Avevo usato la stessa voce» appare con ogni `detto lettera bugia`, compreso `calz_bugia` (c1.js:1083): lì Carmine **non sa leggere** e la lettera l'ha letta il calzolaio. Lo stesso a c2.js:476, «le avevo letto una lettera».
- Certezza: alta.
- Correzione: «di quando le avevo detto *torna presto*» e «Da ragazzo, di una lettera, le avevo detto quello che voleva sentire».
- **Esito: corretto. `c2_madre`, `c2_dettatura`.**

### Lievi

**13. [3] Come imparò a leggere, se `ep_carbone` è saltato.** In c1.js:1501–1507 (`rosolio`, `fogli`) i fogli sono «scritti da me», ma la spiegazione appare solo con `nome disobbedito`. In c2.js:397 «Io sapevo scrivere», senza origine. Correzione: estendere la riga 1504 al caso «episodio non giocato», senza la frase finale su Martino.
- **Esito: corretto. `rosolio` (`fogli`), `c2_lettere`.**

**14. [3] c2.js:983, `c2_peppino` (`faccia`).** «Da ragazzo una frustata da un signore l'avevo cercata apposta» rimanda a `ep_rosolio`, saltabile, senza condizione. Correzione: condizionarla.
- **Esito: corretto. Riga condizionata a `ep_rosolio`.**

**15. [3] c2.js:326 contro 1184 e 1218.** Con `lascio` le scarpe buone arrivano solo in Sicilia, ma i finali dicono «Dopo tre anni non facevano ancora acqua». Correzione: togliere «Dopo tre anni» dal ramo senza `c2_scarpe_tobia`.
- **Esito: corretto. `c2_fine_onore`, `c2_fine_furti`.**

**16. [3] c2.js:436 e 449–451.** `c2_due_file` è «inverno 1850»; `c2_firma` dice «L'anno dopo» ma è etichettato «1850». Correzione: «inverno 1849–1850» per il primo e «Quell'anno» nel secondo.
- **Esito: corretto. `c2_due_file`, `c2_firma`.**

**17. [3] c2.js:465, `c2_firma` (`no`).** Le lettere si pagano con il pane anche per chi le aveva già scambiate con le scarpe (riga 322). Correzione: mezza riga condizionata.
- **Esito: corretto. Testo diverso per chi aveva scambiato le scarpe.**

**18. [3] c2.js:737, `c2_quale` (`furti`).** «A tutti ho sempre raccontato qualche morto in più. È la prima volta che ne levo»: nel 1872 aveva confermato la condanna per soli furti (verificato [INT]; il gioco lo mostra a c3.js:627). Correzione: «A quelli col quaderno ho sempre raccontato…».
- **Esito: corretto.**

**19. [3] c3.js:820 e 867, ramo `c3_venduto_ciro`.** Gerardo resta legato a Carmine e non se ne dice più nulla: nel dicembre 1859 Carmine va da solo alla fontana. Negli altri rami muore o è trasferito. Correzione: una riga in `c3_anni` su come furono staccati.
- **Esito: corretto. `c3_anni`: Gerardo viene staccato e legato a un altro.**

**20. [1] c3.js:416, `c3_inverno`.** «Lorenzo Coletta, di Bella pure lui» fa di Bella anche Capuano. Il registro dice solo che il furto avvenne «nel tenimento di Bella» (verificato [DZ] p. 121). Correzione: togliere «pure lui».
- **Esito: corretto.**

**21. [2] c1.js:315–318, `arch_cappello`.** Dice inventata la lettera e tra gli spunti reali cita solo calzolaio e padre. In [AUT] 11 però il padre «dal carcere di Potenza scriveva lettere strazianti». Correzione: «Che scrivesse lettere dal carcere lo dice Crocco; questa, e la croce, sono nostre».
- **Esito: corretto. La precisazione sta in `arch_arresto`.**

**22. [4] c1.js:1534–1535, `carte_signori`.** Il passo di Del Zio, p. 117, riguarda signori che si dicevano liberali e le «turbolenze» intorno al 1860–61, non gli anni di don Vincenzo (verificato). Correzione: aggiungere «parlando degli anni dell'Unità».
- **Esito: corretto.**

**23. [4/5] c1.js:276, `arch_pastori`, e 235–237, `arch_cane`.**
- Per il [DBI] lavorava da pastore dai sei anni; nell'autobiografia parte solo dopo il 1839. Il contrasto non è detto.
- Manca la tesi attribuita a Cinnella, secondo cui i signori non fecero angherie alla famiglia (solo file di fonti, di seconda mano).
- Correzione: una riga per voce.
- **Esito: corretto. `arch_pastori` (sei anni, riletto sul testo Treccani), `arch_cane` (recensione che si richiama a Cinnella). Aggiunto anche il pianto di don Vincenzo, in `calcio` e `arch_cane`.**

**24. [5] La madre sparisce tra `ep_madre` e il c2.** In `leva` nessuna parola su di lei; in c2.js:475 è ad Aversa «ormai da un pezzo». Per chi salta `ep_madre` l'ultima notizia è «smise di mangiare, e poi di capire». Correzione: una riga in `leva`.
- **Esito: corretto. `leva`; che fosse già ad Aversa nel 1849 è dichiarato nostro in `arch_leva`.**

**25. [5] c2.js:398.** La fidanzata compare solo quando si sposa con un altro; nel c1 non c'è mai. Correzione: un cenno in `leva`.
- **Esito: corretto. Un cenno in `leva`, dichiarato in `arch_leva`.**

**26. [3] c1.js:12, vignetta `signorotto`.** L'`alt` mostra il signore col «cane al guinzaglio davanti a sé» di fronte alla madre. Nel testo il cane è entrato da solo ed è già morto. Correzione: cambiare disegno e `alt`, o usarla per un momento precedente.
- **Esito: corretto. La vignetta è passata da `cane` a `porta`, con una riga sul signore che passa qualche giorno prima; dichiarato in `arch_porta`.**

**27. [1, convenzione] Carte in mano al signore, primi del Novecento.** `carte_padre` (c1.js:1204, «a seconda delle carte») comprende Cascella 1907 e Wikipedia; `carte_ragazzo` (1146, «Il signore ha tre fogli») comprende Cascella; `carte_cane` (1000, «ci sono altre carte») comprende il DBI 1985. Crocco muore nel 1905. Correzione: dirlo in `arch_cornice` («alcune carte sono venute dopo»).
- **Esito: corretto. `arch_cornice`.**

**Equilibrio, in sintesi.** Vittime e accusatori ci sono in tutti e tre i capitoli. I punti scoperti sono il 9, il 10, il 22 e il 23.

---

## ALBERO DEL C1

| Episodio | Regge se gli altri saltabili non sono letti? |
|---|---|
| `ep_carbone` | sì |
| `ep_cane` | sì |
| `ep_padre` | sì come testo, ma vedi n. 3 |
| `ep_pecore` | sì; riassume da sé l'arresto e la dispersione dei figli |
| `ep_madre` | sì; può precedere il fiume, e `carte_padre` anticipa allora il salvataggio, senza danno |
| `ep_fiume` | sì |
| `ep_cappello` | sì, tranne la riga 1468 (n. 2); che il padre fu in carcere è detto lì |
| `ep_rosolio` | sì, tranne n. 13 |
| `leva` e finali | **no**: n. 1 e n. 2 |
| `mappa_c1`, `carte_congedo` | nessuna incoerenza trovata nelle combinazioni lette |

---

## CRONOLOGIA DEI FATTI FISSATI
(inv. = invenzione del gioco)

### c1.js
- 5 giu 1830, Rionero: nasce Crocco (`arch_nascita`). Cinque figli: Donato, Carmine, Rosina, Antonio, Marco (`casa`).
- Prima del 1836: il padre Francesco ha terra in affitto, è guardia urbana e ha il fucile; la madre carda la lana (`casa`). Zio Martino, sergente maggiore d'artiglieria, senza la gamba sinistra, persa a Saragozza (`nome`).
- Apr 1836: levriero di don Vincenzo C. ucciso da Donato; Carmine ha 5 anni; calcio alla madre, incinta di 5 mesi; il sesto figlio non nasce; il padre perde posto e fucile (`porta`, `cane`, `calcio`).
- Dopo il 1839: fucilata a don Vincenzo presso La Torre, ferito di striscio; padre arrestato con altri cinque, benché a Venosa dai Santangelo (`arresto`). Lettera dal carcere, inv.; il padre firma con la croce, la madre non sa leggere (`lettera`).
- Primi anni Quaranta: la madre perde la ragione; Rosina da una zia; Antonio da uno zio, **muore bruciato**; Marco dalla zia «ladra»; Donato pastore; Carmine in Puglia con Saverio, Rocco, Nunzio, inv. (`notte`).
- Primi anni Quaranta: Carmine richiamato a Rionero, «serpente» (`serpente`).
- Prima del 1845: **muore zio Cecco**, reo confesso; il parroco Cecero va dal re; il padre esce dopo 31 mesi (`cecco`).
- 1845, Ofanto: salvato Giovanni Aquilecchia di Atella, 50 scudi; Carmine 15 anni, Nunzio 13 (`fiume`, `scudi`, `carte_fiume`).
- 1845: lascia la Puglia dopo più di 5 anni; padre a Rionero, sorvegliato (`cappello`). 1845–47: masseria Lo Vaglio, fattore Marco Consiglio, quota 85, stalla 5 (`masseria`).
- Mag 1847: don Ferdinando C.; rifiuta il posto di fattore; tre tomoli in affitto; 200 scudi per l'esonero (`rosolio`, `tre_tomoli`).
- Apr 1848: moti a Rionero, Carmine non partecipa (17 anni in archivio). 15 mag 1848: **muore don Ferdinando** a Napoli (`quarantotto`, `arch_quarantotto`).
- 19 mar 1849: parte da Potenza; il 26 è a Napoli, primo reggimento d'artiglieria (`leva`, `carte_congedo`). Padre, Donato e Rosina vivi. Il vecchio non rivedrà più Rocco (`fine_voce`).
- Cornice: Portoferraio, primi anni del Novecento, «quasi sessant'anni» dopo il 1845 (`chi_entro`). Morte nel 1905 (`arch_cornice`).

### c2.js
- 26 mar 1849, Napoli: 2ª compagnia, 18 anni; sergente Amitrano, Tobia, «quel tale» (nome e carattere dei primi due inv.) (`c2_scarpe`).
- 24 giu 1849: arriva a Palermo, ripresa a metà maggio; nessun combattimento (`c2_pozzo`). La fidanzata sposa un altro (`c2_lettere`).
- 1851: **muore la madre** ad Aversa (`c2_madre`).
- 16–18 dic 1851: da Palermo a Gaeta; è già caporale, data della promozione non detta (`c2_gaeta`).
- Inverno 1852, Gaeta: cannone e bastonatura, inv. (`c2_cannone`, `c2_bastone`).
- Inizio 1852: diserzione, di notte, dal muro; Tobia di guardia, sorte ignota (`c2_muro`). Tre versioni alternative:
  - **onore**: uccide «quel tale»; Mola, Caserta, Avellino, Rionero; Rosina ha 18 anni; don Peppino C. ucciso, oppure vivo se il giocatore sceglie «vado» (`c2_quistione`, `c2_rosina`, `c2_peppino`);
  - **gendarmi**: suppliche al re, un mese di prigione, uccide due gendarmi (`c2_supplica`, `c2_prigione`, `c2_gendarmi`);
  - **furti**: nessun morto; accusa per tre ducati; notte dal padre (`c2_fazzoletto`, `c2_zaino`, `c2_tata`).
- 1852, Basilicata: lascia la divisa, tiene le scarpe (`c2_divisa`).

### c3.js
- Primavera 1852: alla macchia con Canio (capo), Titta, Cosimo, inv.; non ha ancora 22 anni; deve al re altri 5 anni (`c3_scarpe`).
- 8 mag 1852, territorio di Bella: Antonio Capuano e altri (`c3_strada`). Settembre (il 5, in archivio): Lorenzo Coletta, di Bella. Inverno 1852–53: Canio se ne va con un fucile; comanda Carmine (`c3_inverno`, `c3_arch_macchia`).
- 2 mag 1853, Lavello: due cavalli a Lettini (Trani, percosso) e Pugliese (Venosa) (`c3_cavalli`). 3 mag: uno di Maschito (Spaducci in archivio). Giugno (il 12, in archivio): tentato furto a un signore di Melfi (Giudice) (`c3_carte_macchia`).
- Giu 1853–ott 1855: arresto ignoto (`c3_preso`).
- 13 ott 1855, Potenza: 19 anni di ferri; registro 23 anni, in realtà 25; cauzione di 100 ducati per 3 anni (`c3_potenza`, `c3_carte_condanna`).
- Dopo l'ott 1855: bagno di Brindisi, lavoro alla banchina; Gerardo (circa 20 anni), Mastro Ciro, aguzzino, inv. (`c3_ferri`, `c3_camerone`).
- 19 lug 1856, notte: tentata evasione (`c3_luglio`). 2 ott 1856: un anno e mezzo in più (`c3_carte_bagno`).
- Secondo inverno: Gerardo **muore** (se venduto), è trasferito (se protetto), oppure resta (se venduto Ciro) (`c3_anni`).
- 1859: **muore Ferdinando II**; re Francesco (`c3_re`).
- 13 dic 1859: evade da solo dalla fontana, scorta un soldato del 12° cacciatori (`c3_fontana`).
- Inverno 1859–60: bosco di Monticchio; padre vivo a Rionero, visitato di notte, inv. (`c3_gancio`).
- Apr 1860: scontro con la forza pubblica sul Vulture (il 16, in archivio). 14 mag: tre cavalli di Gennaro Fortunato, Lavello, con Vincenzo d'Amato, Michele Di Biase (Ripacandida) e altri (`c3_tre_cavalli`).
- 24 mag: canonico Rapolla. 18 giu: sequestro del canonico Mugnolo, Venosa. 27 giu: ribellione armata (`c3_arch_sessanta`, `c3_carte_sessanta`).
- Nessun arresto e nessun protettore indicato fino all'agosto 1860.

---

## NON VERIFICATO
- Libri di Cinnella e Pedio e note di Massa del 1903: non letti. Le affermazioni del gioco che ne dipendono restano di seconda mano.
- Secondo manoscritto (Cascella: galline, padre nei boschi nel 1842): non riletto.
- Data esatta del rientro dei gesuiti a Napoli (n. 7).
- Atti originali: nascita, ruoli matricolari, registro del 1855, manicomio di Aversa.
- Bacchette e bastonate intorno al 1850, bagno di Brindisi, moti di Rionero del 1848: solo file di fonti del progetto.
- Un sergente d'artiglieria analfabeta (c2.js:840 e 843): mi sembra sospetto, non ho cercato riscontri.
- Identificazione di Crocco nel quadro di Signorini e crediti delle immagini: non ricontrollati.
- Parentela di Gennaro Fortunato con la famiglia di Giustino: cercata, non trovata.
- Validatore e playtest non eseguiti. Nessun file del progetto modificato.
