# Controllo della storia, capitoli 7, 8 e 9

Rapporto del controllo così com'era prima delle correzioni. I numeri di riga e le frasi «Nessun file modificato» e «Non verificato» si riferiscono a quel momento. Sotto ogni voce, nel riquadro, che cosa è stato fatto dopo.

Dopo il controllo sono state lette sulle scansioni le pagine di Del Zio 156, 158–160, 163–164, 166, 170–174, 176–177, 180–181, 183, 185, 190, 192, 194–200, 212–214, 216 e 218.

---

**VERDETTO.** Date del processo, sentenza, commutazione e morte reggono. Il guasto principale è un altro: in cinque punti il gioco ignora o contraddice ciò che Crocco stesso scrive nei due testi che cita come fonti (autobiografia Massa e manoscritto Cascella). Inoltre la sorte di quasi tutti i luogotenenti non viene mai detta.

Sigle:
- **AUT** = autobiografia Massa, letta oggi in rete (parti sul 1861–72 e conclusione).
- **CAS** = estratto Cascella, letto oggi (parti su Coppa e Ninco Nanco).
- **RIB** = intervista Ribolla, letta per intero.
- **DBI** = voci Treccani, lette: Crocco, Summa, Schiavone, Penta; Pallavicini e Michele Caruso solo nei passi utili.
- **DZ** = Del Zio, sentenza. Pagine web 100, 101, 102, 104, 106, 107, 108, 109, viste attraverso riassunti e non trascritte: ricontrollare i nomi sull'originale.
- **WP** = Wikipedia in italiano.

I percorsi sono relativi a js/capitoli/.

---

## PROBLEMI

### Gravi

**1. [1/2] Morte di Ninco Nanco: manca la versione di Crocco, che è del tutto diversa.**
- Dove: c8.js:109-118 `c8_arch_ninco`; :545-561 `c8_frusci`; :585-602 `c8_carte_ninco`.
- Il gioco: «Io non c'ero. Quello che so me l'hanno raccontato»; mani alzate; un milite spara. L'archivio cita Cascella solo per la data («dice il 14»).
- CAS: Ninco è attirato nella capanna da Nicola Carciuso e tradito. Taglia la testa al traditore, fa arrendere il compagno ventenne e si spara due colpi alla tempia nella capanna in fiamme. Crocco dice di essere arrivato nella notte con 50 cavalieri a «un scarso miglia», di essersi lanciato sugli uccisori e di essere stato tagliato fuori dai soldati di Lagopesole.
- WP (voce Ninco Nanco) accenna anch'essa al piano di vendetta.
- Sicurezza: alta (CAS letto). La versione delle mani alzate resta quella del DBI Summa.
- Correzione: aggiungere una carta «Crocco, altro manoscritto (Cascella 1907)» e una riga in `c8_arch_ninco`. In scena, «Io non c'ero» può restare, ma dichiarando che altrove scrisse d'esserci quasi arrivato.

> **Corretto.** c8.js: carta di Crocco (Cascella) in `c8_carte_ninco`; versione intera in `c8_arch_ninco`; cenno del signore in `c8_perche`. In scena resta «Io non c'ero», e la carta di questa partita dice che al signore non ha raccontato di essere stato quasi arrivato.

**2. [1] Delegato e capitano: l'archivio afferma una cosa falsa.**
- Dove: c7.js:205-213 `c7_arch_avigliano`, «Che cosa ne disse Crocco quel giorno non si sa»; scena :874-897 `c7_delegati`.
- AUT lo dice. Un capitano del 13° fanteria, il delegato di Avigliano e un sergente si presentarono *a loro*. Lui rifiutò e ordinò a Ninco di riaccompagnarli incolumi. Solo dopo seppe che li aveva trucidati, «ordinando ai suoi di tenermi celato il delitto».
- CAS dà un altro antefatto ancora: una lettera calunniosa di un «protettore», «otto ufficiali» morti, e una «lezione» di Crocco a Ninco.
- Nel gioco Ninco glielo dice subito e apertamente. L'AUT è per giunta fra le fonti della voce.
- Anche il numero dei morti non torna: il gioco parla di «i due di Avigliano» (:174). Per AUT sono tre; per WP anche alcuni soldati e la guida Leonardo Romano; il DBI parla di una delegazione massacrata.
- Sicurezza: alta.
- Correzione: riscrivere la voce («Crocco scrive di averli fatti scortare e di aver saputo dopo») e aggiungere una carta dopo la scena. È un ottimo caso di «chi sopravvive accusa i morti».

> **Corretto.** c7.js: riscritta `c7_arch_avigliano`; nuova carta `c7_carte_avigliano` dopo `c7_delegati`, con autobiografia, Cascella, Del Zio e questa partita. Tolto «i due di Avigliano» in `c7_arch_battute`; corretto «in due» in `c8_frusci` e `c8_arch_ninco`. I sei morti sono letti sulla scansione di Del Zio, p. 172.

**3. [1/3] Arresto nello Stato del papa: contraddice l'unico racconto di Crocco.**
- Dove: c8.js:908-928 `c8_confine`; :153-161 `c8_arch_roma`; :935 carta Crocco; c9.js:310 `c9_apertura`; c9.js:326 `c9_roma`.
- Il gioco: gendarmi appena oltre il confine; la raccomandazione finisce «nella tasca del gendarme».
- AUT: arrivò a Roma e «da uno dei sette colli» spedì la raccomandazione a un diplomatico. Questi gli consigliò di presentarsi al governatore, «cosa che io feci tosto». Cioè si consegnò.
- Il DBI dice solo «A Roma sperava… invece fu imprigionato». La cattura oltre confine (Veroli) è solo WP.
- L'archivio dichiara inventato il dialogo, ma tace che Crocco racconta altro. Manca anche in docs/fonti_c7_c9.md §2.10.
- Sicurezza: alta su AUT. Come andò davvero non è accertato.
- Correzione: almeno archivio e carta («Crocco scrive di essere arrivato a Roma e di essersi presentato lui»). Meglio ancora spostare la scena a Roma.

> **Corretto.** c8.js: `c8_confine` si svolge a Roma (consiglio del diplomatico, porta del governatore); versioni a confronto in `c8_arch_roma` e `c8_carte_roma`. c9.js: `c9_apertura`, `c9_roma`, `c9_arch_roma`. Veroli è citata come notizia della sola Wikipedia.

**4. [5/1] La sorte dei luogotenenti non è detta da nessuna parte.**
- In c8 e c9 non compare mai nessuno tra Coppa, Schiavone, Tortora, Gioseffi, i Sacchitiello, Maria Giovanna Tito, Pennacchio e Vitale (verificato con una ricerca nei file). Sono presentati in c6 e c7 e poi spariscono. Della fine di Michele Caruso c'è un cenno in c8.js:81; Masini compare solo con la taglia.
- Che cosa si sa:

| Chi | Sorte | Fonte |
|---|---|---|
| Schiavone | fucilato a Melfi, 28.11.1864 | DBI |
| Agostino e Vito Sacchitiello, Vitale, Tito | arrestati a Bisaccia, 29.11.1864, su rivelazioni della Pennacchio | WP; per il DBI le rivelazioni portarono all'arresto di Sacchitiello |
| Gioseffi | resa 3.2.1865; lavori forzati a vita | WP |
| Tortora | lavori forzati a vita, 1864 | WP |
| Masini | ucciso a Padula, 20.12.1864 | data WP; il DBI Pallavicini lo dà ucciso |
| Pennacchio e Vitale | 20 anni, 30.6.1865 | file di fonti |

- Correzione: una voce d'archivio in c8, «Che fine fecero gli altri», con etichette riga per riga.

> **Corretto.** c8.js: nuova voce `c8_arch_altri`, «Che fine fecero gli altri», sempre sbloccata in `c8_carte_roma`, con la fonte riga per riga. In scena: Maria Giovanna Tito e i Sacchitiello in `c8_strada`; Schiavone in una carta di `c8_carte_roma`. La condanna della Tito resta non trovata.

**5. [5/1] Coppa: la fine è raccontata da Crocco stesso; docs/fonti_c7_c9.md scrive «Fine non trovata».**
- CAS: dopo un maggio passato nelle Murge, Coppa torna verso San Fele. Lo spara uno dei suoi, il cui fratello era caduto in uno scontro voluto da Coppa. Muore circa 24 ore dopo, vicino a Crocco, che ne lava e seppellisce il corpo. Aveva «24 anni e pochi mesi».
- WP: giugno 1863; ucciso da Tortora oppure da Tinna.
- Anche docs/fonti_c4_c6.md:305 lo dà «ucciso nel giugno 1863; uccisore discusso»: i due file di fonti si contraddicono.
- Dovrebbe quindi essere già morto a Rionero (settembre 1863) e nei mesi di c8, dove infatti non compare. Attenzione: WP, voce Crocco, lo mette tra i presenti a Rionero, contraddicendosi.
- Sicurezza: alta che Crocco lo racconti; media su data e uccisore.
- Correzione: archivio di c7, etichetta `controverso`, tre versioni.

> **Corretto.** c7.js: nuova voce `c7_arch_coppa` (controverso, tre versioni), sbloccata in `c7_rendina`, dove il vecchio dice che Coppa non c'era più. Corretto docs/fonti_c7_c9.md. Resta diversa la BIBBIA (riga «la fine di Coppa»), che non era tra i file da toccare.

### Medi

**6. [1] Trattative di Rionero: la versione di Crocco è riferita male.**
- Dove: c7.js:263 `c7_arch_rionero`, «Crocco scrive che non si fidava»; :1204-1205 `c7_carte_rionero`.
- AUT: «Una sola volta mi venne in mente di presentarmi». Andò inerme con Tortora e Ninco, chiese salvacondotto e tregua, e «prima ancora che giungesse la risposta avevo cambiato pensiero». Non parla di sfiducia, pranzo, bandiera né generale.
- La citazione usata nella carta viene da un altro passo, generale.
- Sicurezza: alta. Correzione: mettere quel racconto nella carta, contro il testimone di Del Zio.

> **Corretto.** c7.js: `c7_carte_rionero` e `c7_arch_rionero` mettono accanto Bourelly, autobiografia, interrogatorio e il giudizio di Del Zio sul telegramma.

**7. [1/4] Catapano: manca la discolpa di Crocco.**
- Dove: c7.js:900-996.
- AUT: agguato nel bosco, lungo un fosso. Lui era leggermente ferito dallo scoppio di una canna, si medicava nel bosco, «nè io potetti imporre la mia volontà di non far scempio dei cadaveri». Accusa Tortora e Teodoro. Le teste furono inchiodate a un albero con la scritta «Vendicati i caduti di Rapolla».
- Il gioco gli dà un posto a scelta e gli fa dire «l'unico che poteva dirlo ero io», senza segnalare la distanza dalla fonte. WP attribuisce l'uccisione di Bianchi a Coppa.
- Sicurezza: alta. Correzione: una riga nella carta di Crocco; in `c7_arch_catapano` dichiarare inventati anche il posto e gli ordini di Carmine.

> **Corretto.** c7.js: discolpa di Crocco in `c7_carte_catapano`; posto e ordini di Carmine dichiarati inventati in `c7_arch_catapano`.

**8. [1] Pio Masiello: «c'è quasi soltanto il nome» non è vero.**
- Dove: c8.js:209-213 (scheda), :648, :839-871 `c8_sassano`.
- AUT gli dedica una scena: fine giugno 1864, dodici fidi attorno al corpo pugnalato. L'uccisione è attribuita a Giuseppe Caruso; il corpo fu bruciato e le ceneri sparse.
- Al consiglio di Sassano il parere «prevalente per numero» era unirsi contro Caruso per vendicarlo; Crocco si oppose e lasciò «ognuno libero di sè». Il gioco dice: «Gli altri non dicevano né sì né no», e non nomina la vendetta.
- Sicurezza: alta. Correzione: riscrivere la scheda e una battuta del consiglio; aggiungere in archivio la proposta di vendetta.

> **Corretto.** c8.js: scheda `c8_masiello`, scena in `c8_conta`, proposta di vendetta in `c8_sassano` e in `c8_arch_ultimi`.

**9. [2/4] Le donne uccise hanno nome e cognome.**
- Dove: c9.js:100 `c9_arch_vittime`, «resta poco più del cognome»; c7.js:227 e :988 («tre donne a Ripacandida»); c9.js:392.
- DZ, sentenza: **Grazia D'Alessio e Maria Nicola Suozzi** (Ruvo del Monte, 21.12.1862); **Maria Giuditta Bonelli, Giovanna Spinazzola e Maria Michela Fusco** (Ripacandida, notte del 30.6.1863); **Vito, Giuseppe e Donato Nodola** (15.7.1861, masseria Ferrandina, Ruvo, «dietro suo ordine»); **Salvatore Mongelli** (11.7.1861).
- Sicurezza: medio-alta (da OCR riassunto). Correzione: mettere i nomi interi in c7 e c9.

> **Corretto.** Nomi interi, ricontrollati sulle scansioni di Del Zio (pp. 212–214, 216, 218), in `c7_arch_vittime`, `c7_carte_catapano`, `c9_arch_vittime`, `c9_ruvo`, `c9_carte_processo`. Aggiunti i ventuno cavalleggeri del 26 luglio 1863 (pp. 170–171), i sei di Calitri e i sei di Lavello.

**10. [4] Le donne: Crocco negò di averne in banda, e il gioco lo tace.**
- Dove: c7.js:861-862 `c7_carte_donne`.
- RIB: «Avevate con voi nella vostra banda qualche donna? — No, quando si trovavano si faceva come il beccafico». La carta riporta solo la seconda metà e parla di donne trovate «per strada». Subito prima il vecchio racconta la Tito nella sua banda.
- Sicurezza: alta. Correzione: «Alla domanda se avesse donne in banda risponde di no».

> **Corretto.** c7.js: il «No» di Crocco in `c7_carte_donne` e in `c7_arch_brigantesse`.

**11. [4] Mancata consegna all'Italia: c'è solo la versione dei soldi.**
- Dove: c8.js:936; c9.js:78-84 e :317-335.
- DBI: non gli contestarono altri reati «perché si temeva che da un processo a suo carico emergessero le ingerenze pontificie»; liberarlo avrebbe irritato l'Italia.
- Inoltre la carta fa accusare monsignor Randi per i soldi. In AUT Randi è l'«esecrato» che gli nega il denaro; il denaro finì «nelle tasche di *qualche* monsignore ladrone». L'accusa a una persona reale è quindi forzata.
- Sicurezza: alta. Correzione: aggiungere la spiegazione del DBI e attenuare la frase su Randi.

> **Corretto.** `c8_carte_roma`, `c9_arch_roma`, `c9_roma`: i soldi, i timori del governo del papa (Dizionario Biografico), quello che Crocco disse ai giudici e la sua richiesta di essere consegnato. Tolta l'accusa diretta a Randi.

**12. [5/4] Sequestri ed estorsioni vere non si vedono in c7.**
- L'unico «ricatto» in scena è finto e chiesto dal ricattato (don Ignazio): i sequestrati spariscono.
- DZ: Sant'Agata, 3 giugno 1863, cinque sequestrati, tra cui una donna (Filomena Del Medico), un ferito, 5.457 lire.
- Manca anche il fatto più crudele imputato personalmente a Crocco: Chicoli, Spinazzola, 9.3.1862 (solo Del Zio, dal file di fonti).
- Correzione: una voce d'archivio, «I sequestrati».

> **Corretto.** c7.js: nuova voce `c7_arch_sequestri` e carta in `c7_carte_viveri`. Chicoli è in `c7_arch_vittime`, letto sulla scansione di Del Zio, p. 158.

**13. [1] Inverno 1861–62.**
- Dove: c7.js:614-623 `c7_grotta`: bersaglieri che assaltano la grotta, undici feriti presi.
- AUT: dai primi di dicembre 1861 al 5 maggio 1862 «non fummo affatto molestati» (ma poche righe dopo parla di un attacco a fine marzo); neve eccezionale, stato d'assedio nei paesi.
- L'episodio è dichiarato inventato (:165), ma non si dice che contrasta con la fonte. Correzione: spostarlo a fine marzo 1862 oppure aggiungere una riga in `c7_arch_invenzioni`.

> **Corretto.** c7.js: dichiarato in `c7_arch_invenzioni`, con lo scontro di gennaio raccontato da Del Zio. La scena non è spostata.

### Lievi

**14. [2] Il parente del signore** (c7.js:1005). È dichiarato inventato solo a fine c9 (c9.js:175). `c7_arch_invenzioni`, `c7_arch_battute` e `arch_cornice` non lo dicono, e chi si ferma a c7 può prenderlo per un cenno vero. Correzione: mezza riga in `c7_arch_battute`. La richiesta di leggere il quaderno è coperta da c9.js:175 («il quaderno… e ogni correzione»); si può renderla esplicita. Tra c7 e c9 la parentela è coerente e resta non sciolta da che parte stava.

> **Corretto.** c7.js: `c7_arch_battute`. c9.js: `c9_arch_scene` nomina la richiesta di leggere il quaderno. `arch_cornice` è del capitolo 1 e non è stata toccata.

**15. [1] c7.js:156, «nega di aver ordinato lui di uccidere»**: troppo largo. AUT nega che «vigesse l'ordine di uccidere» borghesi, ufficiali e soldati *caduti prigionieri*, e ammette le spie fucilate e «qualche severo esempio». In RIB descrive perfino il «piccolo consiglio» che condannava chi non pagava: vale una citazione.

> **Corretto.** c7.js: `c7_arch_ordini` e `c7_carte_ordini`, con il «piccolo consiglio».

**16. [1] Santa Croce di Magliano** (c7.js:217, :879): per DBI Crocco è mezza compagnia; per AUT nessun superstite, il tenente legato a un albero e fucilato, il capitano Rota suicida. Aggiungere la divergenza: contraddice la negazione del punto 15.

> **Corretto.** c7.js: le due versioni in `c7_delegati` e in `c7_arch_catapano`.

**17. [1] 26 luglio 1863**: il DBI dice «masseria Casella», il gioco «contrada Rendina» (Del Zio). Segnalarlo. In AUT Borromeo si salva a cavallo: il gioco non dice la sua sorte e si può credere morto.

> **Corretto.** c7.js: masseria Casella e sorte di Borromeo in `c7_arch_catapano` e `c7_rendina`, con la frase di Caruso al processo.

**18. [1] c8.js:607**, Pallavicini a Melfi in «primavera 1864»: così il DBI Pallavicini; il DBI Crocco dice giugno 1864 (prima era a Spinazzola). Dichiarare la divergenza.

> **Corretto.** c8.js: divergenza dichiarata in `c8_arch_pallavicini`. La scena resta in primavera.

**19. [5] Commutazione** (c9.js:104-113 e :130): in RIB Crocco si dice «riconoscente» a Vittorio Emanuele II, che lo ha «graziato». Piange Umberto anche perché sperava di uscire («forse io morivo a casa mia»). Il gioco riporta il pianto senza il motivo.

> **Corretto.** c9.js: `c9_arch_commutazione` e `c9_arch_intervista`.

**20. [3] c8.js:851-856, opzione «Si parte tutti»**: si alzano tutti e vanno a sellare, poi «partimmo in dodici» (:877). Con «una ventina, forse meno» (:778) meno tre morti restano più uomini. Basta «chi aveva ancora un cavallo».

> **Corretto.** c8.js: `c8_sassano`, «Chi il cavallo non l'aveva più si rimise seduto».

**21. [3] Da c7 a c8** Vituccio, Bastiano, Zaccaria, Prospero e la Tito svaniscono senza una parola; in c8 il ragazzo è un altro, Potito («il più giovane»). Una riga in `c8_grotta` o `c8_conta` che non dipenda dai flag.

> **Corretto.** c8.js: riga incondizionata in `c8_grotta`; per la Tito, in `c8_strada`.

**22. [5] Stato d'assedio del 1862**: c7.js:255 dice che la Pica «non è lo stato d'assedio», ma il gioco non racconta che ce n'era stato uno nell'estate 1862 (WP, Legge Pica). Una riga.

> **Corretto.** c7.js: `c7_arch_pica`, dicendo che lo leggiamo su Wikipedia.

**23. [5] c8**: manca il servo ucciso a Monte Caruso con i panni di Crocco (AUT; WP ha un episodio simile). Manca anche, per l'autunno 1863, l'invito alla rivolta con apertura alla sinistra antimonarchica (solo WP).

> **Corretto in parte.** c8.js: il servo di Monte Caruso è in `c8_nomi` e in `c8_arch_ultimi`. L'invito alla rivolta dell'autunno 1863 non è entrato: lo abbiamo letto solo su Wikipedia.

---

## CRONOLOGIA DEI FATTI FISSATI

### c7
- **Inverno 1861–62, Monticchio.** 2180 uomini (cifra di Crocco), sei gruppi e una ventina di bande; con lui quasi 500 persone, 40 cavalli, oltre 100 cani. Ninco Nanco luogotenente, Giuseppe Caruso capobanda. `c7_apertura`, `c7_inverno`
- **Stesso inverno.** Nove sacchi presi; in alcuni rami muore il padre di Filippa. I bersaglieri prendono 11 feriti. Prospero fucilato, risparmiato, cacciato o arruolato. Vituccio ha 16 anni. Tutto inventato. `c7_ritorno`, `c7_grotta`, `c7_spia`, `c7_sentenza`
- **Dopo Pasqua 1862.** Filippa al bosco; Zaccaria fucilato, cacciato o tenuto (inventato). `c7_moglie`
- **1862.** Don Ignazio e il biglietto da 300 ducati (inventato). `c7_biglietto`
- **Da maggio 1862.** Piccole bande a cavallo. `c7_delegati`
- **1.10.1862.** Del Zio vede fucilare 8 prigionieri. `c7_arch_vittime`
- **4.11.1862, Santa Croce di Magliano.** Crocco e Michele Caruso; metà di una compagnia del 36° fanteria. `c7_arch_catapano`
- **Novembre 1862, Rapolla.** Morti della banda. `c7_catapano`
- **21.12.1862, Ruvo del Monte.** Uccise D'Alessio e Suozzi. `c7_arch_vittime`
- **Gennaio 1863.** Ninco Nanco uccide il delegato Pulusella e il capitano Capoduro. `c7_delegati`, `c7_arch_avigliano`
- **12.3.1863, masseria Catapano.** Tenente Giacomo Bianchi decapitato (Teodoro Gioseffi); 18, 20 o 25 soldati. Vituccio ha 17 anni e in un ramo muore. `c7_catapano`
- **3.5.1863.** Relazione Massari. `c7_arch_massari`
- **30.6.1863, Ripacandida.** Uccise tre donne. `c7_arch_vittime`
- **26.7.1863, Rendina.** Drappello Borromeo, 21 morti (Del Zio). Presenti Crocco, Schiavone, Teodoro, Donato Tortora, Caruso, un prete. `c7_rendina`
- **15.8.1863.** Legge Pica, 174 voti contro 33; prorogata a tutto il 1865. `c7_foglio`, `c7_arch_pica`
- **Dopo agosto 1863.** Filippa a un anno di domicilio coatto (inventato). `c7_derubato`
- **25.8.1863** primo incontro; **7.9.1863** ingresso a Rionero col generale Fontana; salvacondotto di 8 giorni. `c7_rionero`, `c7_arch_rionero`
- **Settembre 1863.** Ritorno al bosco; un posto vuoto. `c7_fine_*`
- **Cornice.** La famiglia del signore «è di quelle parti»; un parente del nonno morto «in campagna», parte ignota. `c7_penna`
- **Schede.** Pennacchio nata nel 1841 a San Sossio; Vitale 1841 a Bisaccia; Schiavone 1838 a Sant'Agata; Gioseffi 1825 a Barile; Michele Caruso di Torremaggiore, non parente.

### c8
- **Settembre 1863.** Giuseppe Caruso (di Atella, ex campiere) si consegna a Fontana. `c8_apertura`
- **5.10.1863** condanna a 7 anni; **1.3.1864** uscita; **novembre 1864** grazia; poi guardia forestale (solo WP). `c8_arch_caruso`
- **Dicembre 1863.** Michele Caruso fucilato a Benevento. `c8_arch_caruso`
- **Autunno 1863.** Menica, Eustachio, Potito (16 anni), Egidio: inventati. In alcuni rami Potito è preso, Menica presa o salva. `c8_consiglio`, `c8_menica`
- **15.2.1864.** Taglie: Crocco 20.000, Ninco Nanco 15.000, Masini 12.000 lire. `c8_taglia`, `c8_arch_taglia`
- **Primi di marzo 1864.** Ninco parte per Avigliano. `c8_ninco`
- **13.3.1864, contrada Frusci.** Ninco Nanco ucciso; corpo esposto ad Avigliano e il giorno dopo a Potenza. `c8_frusci`
- **Primavera 1864.** Pallavicini a Melfi, Caruso libero e guida; squadra di Briscese a Venosa. `c8_nomi`
- **2.6.1864, Toppo de Cillis.** Muore il tenente Bollani. `c8_soldato`
- **Giugno 1864.** Muoiono Pio Masiello e Malacarne; restano in 116. `c8_conta`
- **25.7.1864, Ofanto, ponte di Santa Venere.** Sconfitta; Eustachio ed Egidio possono perdersi. `c8_ofanto`
- **27.7.1864, bosco Cisterna.** Caruso e i bersaglieri; tre morti senza nome. `c8_cisterna`
- **Tra il 27 e il 28.7.1864.** Consiglio di Sassano. `c8_sassano`
- **28.7.1864.** Partono in 12 (8 per Del Zio); sette malati, poi fucilati. `c8_strada`, `c8_malati`, `c8_confine`
- **24.8.1864.** Entrano in cinque nello Stato Pontificio; arresto «di là dal confine»; 19.800 lire. `c8_confine`, `c8_carte_roma`

### c9
- **Agosto 1864.** Crocco ha 34 anni. `c9_apertura`
- **Aprile 1867.** Civitavecchia, Marsiglia, tre mesi di carcere, ritorno. `c9_roma`
- **1870.** A Paliano passa al Regno. `c9_aula`
- **3–4.8.1872** interrogatorio; **agosto 1872** processo a Potenza: presidente Fava, procuratore generale Borrelli. `c9_arch_processo`
- **11.9.1872.** Condanna a morte; Michele Nardozza di Rapolla liberato. `c9_sentenza`
- **13.9.1874.** Lavori forzati a vita. `c9_firma`, `c9_arch_commutazione`
- **1886, Santo Stefano.** Penta: 1,75 m, cranio 55 cm; note pubblicate nel 1901. `c9_metro`, `c9_arch_penta`
- **Dal 1889.** Scrive la propria vita. `c9_scrivere`
- **Verso il 1902, Portoferraio.** Intervista con Ottolenghi, matricola 2351. `c9_arch_intervista`
- **1903** Massa e Del Zio; **1907** Cascella. `c9_carte_mano`
- **18.6.1905.** Muore a Portoferraio, 75 anni. `c9_arch_morte`
- **Omicidi contestati.** 67 + 7 mancati (Del Zio); 62 + 13 mancati (Crocco). `c9_arch_processo`

**Date controllate e a posto** (DBI, AUT o RIB):
- 34 e 75 anni di Crocco; Ninco «morto da otto anni» nel 1872; 11.9.1872; 13.9.1874; 18.6.1905.
- Il 1902 dell'intervista: la relazione è datata ottobre 1902. In RIB gli danno 76 anni, per errore.
- Apertura del processo: 14 agosto per AUT, 15 per CAS.

---

## NON VERIFICATO
- Del Zio per esteso: trattative di Rionero, telegramma, battute del processo, Toppo de Cillis, bosco Cisterna, 1.10.1862, Chicoli. Ho visto solo parte della sentenza, per riassunto.
- Conteggio dei 67 omicidi e dei quaranta punti della sentenza.
- Relazione Massari, testo della legge Pica, numeri di Landi: non riaperti (già in docs/verifica_schede.md o nel file di fonti).
- Condanna, nascita e morte di Maria Giovanna Tito: cercate, non trovate.
- Uccisore e giorno della morte di Coppa: la ricerca in rete non ha dato altro oltre WP e CAS.
- Date di Caruso, Gioseffi, Tortora e Sacchitiello: solo Wikipedia.
- La parte di Caruso nel libro di Massa (pp. 117–126), il verbale integrale dell'interrogatorio del 1872 e i libri di Molfese, Cinnella, Pinto e Hobsbawm: non letti.
- La coerenza con c1–c6 l'ho guardata solo con ricerche mirate, non con una lettura completa.

Nessun file del progetto è stato modificato.
