// Capitolo 8, «La fine» (autunno 1863–agosto 1864). Formato: docs/SPEC.md. Base storica: docs/fonti_c7_c9.md.
// Persone usate e non definite qui: ninco_nanco, caruso (capitolo 5).
// Un albero di episodi: c8_apertura → c8_mappa → c8_fine_*. Tre episodi hanno una «piega», cioè
// una scelta su come il vecchio racconta (c8_perche, c8_cisterna, c8_confine): alza l'ombra, e la
// carta subito dopo dice che cosa risulta. Ciò che un episodio legge di un altro che può mancare,
// o venire dopo, è sempre condizionato.
(function (root) {
  var B = root.BRIGANTI;

  // Vignette, con alt e didascalia da docs/immagini_c8.md (portoferraio e carte: docs/immagini.md).
  var VIGNETTE = {
    portoferraio: ['Un vecchio detenuto dalla barba bianca scrive a un tavolo in una cella; dalla finestra con le sbarre si vede il mare con una vela.', 'Portoferraio, il bagno penale.'],
    carte: ['Su un tavolo scuro un manoscritto, un fascicolo legato con lo spago e chiuso da un sigillo, un foglio stracciato, un calamaio con la penna.', 'Le carte.'],
    c8_posto_vuoto: ['Uomini col mantello seduti stretti intorno a un fuoco, di notte, nel bosco; nel cerchio resta un posto vuoto, con un pezzo di legno in terra.', 'Il posto vuoto.'],
    c8_grotta: ['L\'ingresso di una grotta nel bosco; in terra cenere sparsa e molte impronte di scarpe chiodate. Un uomo anziano, chinato, ne misura una con la mano.', 'La grotta con due uscite.'],
    c8_taglia: ['Un uomo col cappello tiene un foglio stampato vicino al fuoco; altri tre, in piedi, guardano la sua faccia e non il foglio.', 'Il foglio, letto ad alta voce.'],
    c8_frusci: ['Una capanna di pietra e paglia in cima a un campo, con il fumo che esce dal tetto; intorno, lontani, uomini armati fermi. La porta è aperta e non si vede nessuno.', 'Contrada Frusci, 13 marzo 1864.'],
    c8_ofanto: ['Un fiume basso d\'estate con un ponte di pietra sullo sfondo, nel fumo; in primo piano, sotto l\'argine, un uomo ferito seduto contro un salice e due uomini in piedi accanto a lui.', 'L\'Ofanto, 25 luglio 1864.'],
    c8_cisterna: ['Un bosco fitto alla prima luce; tra i tronchi, lontane, le sagome di soldati col cappello piumato. In primo piano una coperta abbandonata.', 'Bosco Cisterna, all\'alba.'],
    c8_viaggio: ['Una fila di uomini a cavallo, visti di spalle, di notte, su una strada larga d\'erba; l\'ultimo è piegato sul collo del cavallo.', 'Di notte, verso Roma.'],
    c8_porta: ['Una porta di ferro chiusa, vista dall\'interno buio di una cella; la luce passa solo da sotto.', 'La porta.']
  };
  function vignetta(nome) {
    return { src: 'img/vignette/' + nome + '.svg', alt: VIGNETTE[nome][0], didascalia: VIGNETTE[nome][1] };
  }
  function disegno(id, alt) {
    return { src: 'img/schede/' + id + '.svg', alt: alt, didascalia: 'Disegno d\'invenzione' };
  }

  var AUTOBIOGRAFIA = 'Carmine Crocco, autobiografia, in Eugenio Massa (a cura di), Gli ultimi briganti della Basilicata, Melfi 1903; ristampata come Come divenni brigante';
  var DBI = 'Luigi Agnello, «Crocco Donatelli, Carmine», Dizionario Biografico degli Italiani, vol. 31, 1985';
  var DBI_SUMMA = 'Carmine Pinto, «Summa, Giuseppe Nicola, detto Ninco Nanco», Dizionario Biografico degli Italiani';
  var DBI_PALLAVICINI = '«Pallavicini di Priola, Emilio», Dizionario Biografico degli Italiani';
  var DBI_SCHIAVONE = 'Voce «Schiavone, Giuseppe», Dizionario Biografico degli Italiani';
  var ROMANO = 'V. Romano, ricerche su Giuseppina Vitale e Filomena Pennacchio (lette in articoli in rete)';
  var DEL_ZIO = 'Basilide Del Zio, Il brigante Crocco e la sua autobiografia, Melfi 1903';
  var CINNELLA = 'Ettore Cinnella, Carmine Crocco. Un brigante nella grande storia, Della Porta 2010';
  var PINTO = 'Carmine Pinto, Il brigante e il generale, Laterza 2022';
  var CASCELLA = 'Francesco Cascella, Il brigantaggio, 1907 (frammenti di un secondo manoscritto di Crocco)';
  var RACIOPPI = 'Giacomo Racioppi, Storia dei moti di Basilicata e delle provincie contermini nel 1860, 1867';
  var GUIDA_PZ = 'Guida alle fonti per la storia del brigantaggio postunitario conservate negli Archivi di Stato, vol. III: inventario dell\'Archivio di Stato di Potenza';
  var GUIDA_I = 'Guida alle fonti per la storia del brigantaggio postunitario conservate negli Archivi di Stato, vol. I, 1999: inventari di Avellino e di Trani';
  var DI_GIACOMO = 'Salvatore Di Giacomo, Per la storia del brigantaggio nel Napoletano, 1904';
  var GRIPPO = 'Verbale dei carabinieri del 13 marzo 1864, in A. Grippo (a cura di), Le risorse turistiche in Basilicata, che lo prende da F. L. Pietrafesa, Il generale Crocco';
  var MAGISTRO = 'Magistro, «La fine del brigantaggio in Basilicata», Mathera, n. 10, 2019–2020 (dai rapporti militari dell\'Archivio di Stato di Torino)';
  var SAINT_JORIOZ = 'Alessandro Bianco di Saint-Jorioz, Il brigantaggio alla frontiera pontificia, 1864';

  // Blocchi comuni a più esiti dell'ordine d'autunno.
  var EUSTACHIO_GROTTA = { se: { assegna: { c8_eustachio: 'grotta' } }, testo: 'Eustachio arrivò sopra la grotta e non entrò: dentro tossivano in troppi. Tornò col sacco vuoto.' };
  var IO_GROTTA = { se: { assegna: { io: 'grotta' } }, testo: 'Alla grotta ci andai io. Sentii tossire, dentro, e non era tosse nostra. La polvere e le coperte le lasciai a loro.' };
  var EUSTACHIO_PASSO = { se: { assegna: { c8_eustachio: 'passo' } }, testo: 'Dal passo Eustachio vide salire una fila di uomini vestiti come noi. «Ma avevano le scarpe tutte uguali», disse. Erano soldati.' };
  var IO_PASSO = { se: { assegna: { io: 'passo' } }, testo: 'Al passo ci stetti io. Vidi salire una fila di uomini vestiti come noi, e stavo per chiamarli. Poi guardai i piedi. Avevano le scarpe tutte uguali. Erano soldati.' };
  var IO_CAMPO = { se: { assegna: { io: 'campo' } }, testo: 'Io quella notte spostai gli altri due volte, sotto l\'acqua. Non dormì nessuno.' };
  var MENICA_IO = 'Da Menica ci andai io. Mi aprì con la farina fino ai gomiti. «Stanotte?», disse. «Stanotte.» Si prese il cane in braccio e il pane lo lasciò nel forno.';
  var POTITO_GROTTA = { se: { assegna: { c8_potito: 'grotta' } }, testo: 'Potito alla grotta si fermò dietro un albero, come gli avevo detto. C\'era gente vestita come noi e stava per chiamarla. Poi guardò i piedi. «Avevano le scarpe tutte uguali», mi raccontò. Erano soldati.' };
  var POTITO_PASSO = { se: { assegna: { c8_potito: 'passo' } }, testo: 'Potito al passo non si addormentò. «Sono saliti dei nostri», mi disse la mattina. «Ma non hanno risposto al saluto.» Gli chiesi com\'erano le scarpe. «Tutte uguali», disse, e si dovette sedere. Erano soldati.' };
  var POTITO_SALUTA = 'Alla grotta c\'era gente. Potito li vide da lontano, col mantello, la barba, i fucili a tracolla. Fischiò, alzò il braccio e li salutò, come faceva sempre. Erano soldati vestiti come noi.';

  // Vere solo se l'episodio che ne decide la sorte è già stato raccontato.
  var POTITO_CON_NOI = { tutti: [{ episodio: 'c8_ep_pane' }, { non: { flag: 'c8_potito_perso' } }] };
  var POTITO_A_ROMA = { tutti: [POTITO_CON_NOI, { non: { flag: 'c8_liberi' } }] }; // se no, tornò a casa dal bosco di Sassano
  var EUSTACHIO_CON_NOI = { tutti: [{ episodio: 'c8_ep_ofanto' }, { non: { flag: 'c8_eustachio_perso' } }] };

  // Dopo il bosco Cisterna il vecchio non torna più su chi stava con lui prima: quelle pagine restano bianche.
  var PRIMA_DI_CISTERNA = { non: { episodio: 'c8_ep_cisterna' } };

  // Le pieghe del vecchio.
  var PIEGA_NINCO = { uno: [{ scelto: ['c8_perche', 'miglio'] }, { scelto: ['c8_perche', 'tacere'] }] };
  var PIEGA_CARUSO = { scelto: ['c8_cisterna', 'sparo'] };
  var PIEGA_ROMA = { uno: [{ scelto: ['c8_confine', 'presentai'] }, { scelto: ['c8_confine', 'taccio'] }] };

  // Righe comuni ai malati e ai finali.
  var SETTE_FUCILATI = 'Quei sette li trovarono i soldati, e li fucilarono. Così l\'ho scritto.';
  var SETTE_EUSTACHIO = { se: { tutti: [{ flag: 'c8_tutti' }, EUSTACHIO_CON_NOI] }, testo: 'C\'era Eustachio, con loro. Io l\'avevo fatto partire.' };
  var SOLDI = 'I soldi me li contarono davanti, su un tavolo, due volte. Poi portarono via loro da una parte e me da un\'altra.';
  var RE = 'Il re per cui avevo combattuto stava a Roma. Gli feci dire che ero arrivato. Non lo vidi mai.';
  var DI_LA_DAL_MURO = 'Di là dal muro uno parlava nel sonno, in una parlata che non capivo. Una parola sì.';
  var ECCO = 'Il signore si è alzato e ha fatto segno alla guardia. Ecco. Quel rumore lì.';

  B.registra({
    capitolo: { id: 'c8', numero: 8, titolo: 'La fine', periodo: '1863–1864', inizio: 'c8_apertura', orme: 'cavallo' },

    // ============================================================== persone
    persone: {
      c8_eustachio: {
        nome: 'Eustachio, il carbonaio', chiamata: 'Eustà', ruolo: 'carbonaio, conosce i boschi', legame_iniziale: 0,
        impressioni: {
          bassa: 'Fa quello che dico, e poi si guarda le mani.',
          media: 'Parla poco. Se una cosa non va, si ferma.',
          alta: 'Quando si siede, si siede dalla parte mia.'
        }
      },
      c8_potito: {
        nome: 'Potito', chiamata: 'Potì', ruolo: 'il più giovane, sedici anni', legame_iniziale: 1,
        impressioni: {
          bassa: 'Ride ancora, ma non quando ci sono io.',
          media: 'Vuole che lo mandi. Dove, non gli importa.',
          alta: 'Mi racconta le cose anche quando si vergogna.'
        }
      },
      c8_egidio: {
        nome: 'Egidio', chiamata: 'Egì', ruolo: 'guarda i cavalli', legame_iniziale: 0,
        impressioni: {
          bassa: 'Mi chiede una cosa, e poi la chiede a un altro.',
          media: 'Parla più coi cavalli che con noi.',
          alta: 'Il mio cavallo lo governa per primo.'
        }
      }
    },

    // ============================================================= archivio
    archivio: {
      c8_arch_caruso: {
        titolo: 'Giuseppe Caruso', etichetta: 'controverso',
        testo: [
          'Nel settembre del 1863 si consegna al generale Fontana. Che poi abbia dato ricoveri, abitudini e nomi, e abbia guidato i soldati, lo raccontano sia Crocco sia Del Zio.',
          'Del Zio scrive che in cambio il generale Pallavicini gli fece avere il condono della pena e la libertà. Un accordo scritto non è stato trovato, ma Pinto segue il percorso passo per passo: la condanna del tribunale militare il 5 ottobre 1863; una prima uscita coi carabinieri già nel febbraio del 1864; la richiesta di grazia votata dal consiglio comunale di Atella in giugno; e nell\'aprile del 1865 era quasi libero. All\'Archivio di Stato di Potenza un fascicolo di quegli anni parla di riduzioni di pena «per servizi straordinari prestati contro il brigantaggio». Diede la caccia alle bande anche negli anni dopo. Poi fece la guardia forestale a Monticchio.',
          'I centoventiquattro omicidi che gli si attribuiscono sono un conto di Crocco. Del Zio racconta che gli chiesero perché avesse ucciso tanti contadini. Rispose che la truppa, trovando un morto, si fermava, e lui guadagnava «mezz\'ora di cammino».',
          'Caruso ha dato anche la sua versione, al capitano Massa. I sette anni di lavori forzati li chiama «giusto castigo ai miei delitti». Racconta che in carcere lo avvertirono: Crocco voleva farlo avvelenare. Per questo chiese di parlare con Pallavicini. Aggiunge lui stesso che non sa quanto fosse vero, e Cinnella resta in dubbio.',
          'Per Cinnella nacque nel 1820 e morì nel 1892. In rete si leggono anche il 1816 e il 1891: non le abbiamo verificate su un documento.',
          'Michele Caruso, fucilato a Benevento nel dicembre del 1863, è un altro capobanda. Non risulta che fossero parenti.'
        ],
        fonti: [AUTOBIOGRAFIA, DEL_ZIO, DBI, GUIDA_PZ, CINNELLA + ', cap. VIII', PINTO + ', «Sfida infernale»']
      },
      c8_arch_compagni: {
        titolo: 'Eustachio, Potito, Egidio e Menica', etichetta: 'inventato',
        testo: [
          'Non sono mai esistiti. È inventata anche la sera intorno al posto vuoto, con quello che ciascuno dice, e sono inventati il servitore col fazzoletto bianco e il suo padrone.',
          { se: { episodio: 'c8_ep_pane' }, testo: 'Sono inventati la grotta con le impronte, la notte delle tre cose da fare, il cane che non abbaia, il pane, la camicia pulita.' },
          'Le due cose da cui nascono, invece, stanno nelle carte: Caruso che rivela i ricoveri e i nomi di chi aiuta, e i soldati travestiti da briganti. Del Zio parla dei travestimenti a proposito di Pallavicini, cioè del 1864: metterne uno già nell\'autunno prima è una scelta del gioco.',
          'La legge del 1863 puniva davvero chi dava rifugio, viveri o notizie. In uno studio sul tribunale militare di Potenza, su 1027 sentenze, 206 sono per brigantaggio e 821 per aver aiutato i briganti.'
        ],
        fonti: [DEL_ZIO, AUTOBIOGRAFIA, 'Legge 15 agosto 1863, n. 1409, art. 2', 'Landi, in Mastroberti e Pignata, Il brigantaggio']
      },
      c8_arch_taglia: {
        titolo: 'Ventimila lire', etichetta: 'documentato',
        immagine: {
          src: 'img/epoca/taglia_1864.jpg',
          alt: 'Manifesto a stampa della Provincia di Basilicata con i premi per la cattura di Crocco, Ninco Nanco e Masini.',
          didascalia: 'La taglia: Potenza, 15 febbraio 1864.',
          credito: 'Commissione provinciale di Basilicata, 1864. Wikimedia Commons, pubblico dominio.'
        },
        testo: [
          'Il manifesto è della Commissione provinciale per la repressione del brigantaggio. Promette ventimila lire per Crocco, quindicimila per Ninco Nanco, dodicimila per Angelantonio Masini. Su Wikimedia Commons è chiamato mandato di cattura, ma è un avviso di taglia. Una copia è allegata a una pratica dell\'Archivio di Stato di Potenza.',
          'Che un premio potesse servire si diceva già da un anno. Nella relazione Massari, del maggio 1863, si legge: «il giorno in cui Crocco sapesse che la sua testa ha acquistato un valore, non se la sentirebbe più tanto sicura sulle spalle».',
          'La lettura del foglio davanti agli uomini, e le battute, sono una scena del gioco.'
        ],
        fonti: ['Manifesto del 15 febbraio 1864, riprodotto su Wikimedia Commons', 'Giuseppe Massari, relazione sul brigantaggio nelle province napoletane, 1863', GUIDA_PZ]
      },
      c8_arch_ninco: {
        titolo: 'La morte di Ninco Nanco', etichetta: 'controverso',
        testo: [
          'Si chiamava Giuseppe Nicola Summa ed era nato ad Avigliano nel 1833, povero. Il Dizionario Biografico ricorda che per gli unitari era forse il più violento dei capi, e gli attribuisce omicidi e stupri. Nel gennaio del 1863 aveva massacrato il delegato di Avigliano, il capitano Capoduro e i militari venuti con loro a trattare.',
          'Il Dizionario Biografico lo dà ucciso il 13 marzo 1864 in contrada Frusci, mentre usciva con le mani alzate. Il perché non è sicuro. C\'è chi parla della vendetta di un milite, a cui Ninco Nanco aveva ucciso il cognato. C\'è chi parla di un uomo fatto tacere per proteggere un ufficiale. La seconda lettura non è provata.',
          'Nemmeno il giorno e il posto sono gli stessi per tutti. Il verbale dei carabinieri porta la data del 13 marzo e parla di una pagliaia «nella vicinanza di Frusci». Di Giacomo, nel 1904, scrive il 14, a Lagopesole. Anche Crocco scrive il 14, e il posto lo mette a circa cinque miglia da Avigliano. Il verbale lo conosciamo solo da un libro che ne riporta alcune righe.',
          'Cinnella mette a confronto i rapporti militari, che si contraddicono. In uno è legittima difesa, in altri un colpo a bruciapelo contro chi si era arreso; crede di più al secondo. Pinto, che è anche l\'autore di quella voce del Dizionario, nel libro del 2022 scrive che a sparare fu il caporale Nicola Coviello, detto Scuma, e che Ninco Nanco gli aveva ucciso il genero, non il cognato. Un capitano, Padula, accusò un ufficiale della guardia nazionale, Corbo, di averlo voluto zitto. Pallavicini fece aprire un\'inchiesta, e i carabinieri conclusero per la vendetta.',
          'Crocco, nel manoscritto pubblicato da Cascella, racconta tutta un\'altra morte, e la mette al 14. Un signore che proteggeva Ninco Nanco paga un suo vecchio compagno, Nicola Carciuso, perché lo attiri in una capanna. I soldati la incendiano. Ninco Nanco taglia la testa al traditore, fa arrendere il ragazzo che sta con lui, e si spara. Crocco scrive di aver cavalcato tutta la notte con cinquanta uomini per salvarlo, e di essere arrivato tardi, a «un scarso miglia».',
          'In un racconto dunque lo uccidono mentre si arrende, nell\'altro si uccide per non arrendersi. Il secondo è di un amico, che non era presente.',
          'Nell\'autobiografia, che è il libro più letto, Crocco qui tace. Mette Ninco Nanco in un elenco di morti e passa avanti. Non parla della capanna, del traditore, della corsa di notte.',
          'Nemmeno allora le notizie andavano d\'accordo. La «Gazzetta Militare Italiana» raccontò quella morte il 26 marzo, e il sindaco di Avigliano giudicò l\'articolo non veritiero.',
          'Il fratello, per il Dizionario Biografico, era morto pochi giorni dopo un agguato; Crocco, nel manoscritto, lo racconta in due modi: prima scrive che i due fratelli «furono uccisi uno dopo l\'altro» il 14 marzo, poi che Francesco morì il 12, per una ferita presa in un agguato. L\'ufficiale Bourelly scrive che Ninco Nanco ne portava il corpo su un mulo, per seppellirlo vicino al paese: «Questo atto pietoso gli costò la vita».',
          'Racioppi, nel 1867, riporta un\'altra storia, senza niente di pietoso. Negli ultimi mesi otto dei suoi volevano presentarsi. Ninco Nanco finse di non saperlo, aspettò che riposassero, e con pochi fidati li uccise tutti.',
          'L\'ultimo incontro con Crocco è inventato. In questo capitolo il vecchio può dire che non c\'era, che arrivò a un miglio, o che sa chi voleva Ninco Nanco zitto: la prima e la terza risposta sono parole nostre, la seconda viene da quel manoscritto. Sono nostri la domanda sui cinquanta, il fumo visto da lontano, i soldati che si aprono e il cavallo che torna indietro.'
        ],
        fonti: [DBI_SUMMA, CASCELLA, GUIDA_PZ, RACIOPPI + ', cap. XXI', CINNELLA + ', cap. VIII', PINTO + ', «Sfida infernale»', AUTOBIOGRAFIA, DI_GIACOMO, GRIPPO]
      },
      c8_arch_ninco_foto: {
        titolo: 'Attenzione: la fotografia di un morto', etichetta: 'documentato',
        immagine: {
          src: 'img/epoca/ninco_nanco_cadavere_1864.jpg',
          alt: 'Fotografia del cadavere di un brigante appoggiato a un muro di pietre.',
          didascalia: 'Ninco Nanco dopo la morte, 1864.',
          credito: 'Fotografo ignoto, 1864. Wikimedia Commons, pubblico dominio.'
        },
        testo: [
          'È il corpo di Ninco Nanco, messo in posa dopo l\'uccisione. Fu esposto ad Avigliano e, il giorno dopo, a Potenza, con musica e cortei.',
          'Chi abbia scattato non è certo: Wikimedia Commons fa il nome di Alphonse Bernoud, ma solo come probabile. La copia viene da un sito locale, e l\'archivio d\'origine non è indicato.',
          'La mostriamo qui e in nessun altro punto del gioco.'
        ],
        fonti: [DBI_SUMMA, 'Pagina della fotografia su Wikimedia Commons']
      },
      c8_arch_pallavicini: {
        titolo: 'Il generale Pallavicini', etichetta: 'documentato',
        testo: [
          'Emilio Pallavicini di Priola, genovese, combatté le bande dall\'autunno del 1863. Dal 1864 ebbe le zone di Melfi e di Bovino. Il mese non è sicuro: il Dizionario Biografico dice primavera nella voce su di lui e giugno in quella su Crocco. Del Zio copia un telegramma: il generale di prima, Franzini, partì il 23 maggio.',
          'Del Zio elenca i suoi mezzi: pena di morte a chi riforniva le bande, taglie, soldati travestiti, Caruso come guida, e a Venosa una squadriglia affidata a un canonico, Giuseppe Nicola Briscese. Scrive anche che un brigante preso vivo «non veniva tradotto innanzi al tribunale militare»: lo fucilavano e lo seppellivano sul posto.',
          'Pinto aggiunge gli arresti in massa: parenti dei briganti e persone sospette, tenute dentro per togliere alle bande il pane e le notizie.',
          'Del Zio, che lo ammirava, scrive anche altro: il generale voleva che ogni arresto fosse accompagnato da un rapporto con dei fatti, e raccomandava ai soldati di non rubare nelle masserie. Del Zio aggiunge che i furti c\'erano quasi ogni giorno, soprattutto da parte delle guardie nazionali.',
          'Già allora magistrati e istituzioni criticarono quei metodi perché andavano oltre la legge. Nel 1880 Pallavicini fu fatto senatore.'
        ],
        fonti: [DBI_PALLAVICINI, DEL_ZIO, PINTO + ', «Sfida infernale»']
      },
      c8_arch_ultimi: {
        titolo: 'Le ultime settimane della banda', etichetta: 'controverso',
        testo: [
          'Sono documentati l\'agguato di Toppo de Cillis, ai primi di giugno del 1864, in cui morì il tenente Bollani; la morte di Malacarne; la battaglia dell\'Ofanto; la sorpresa nel bosco Cisterna, con tre morti. I giorni no. Del Zio mette l\'Ofanto al 25 luglio e il bosco Cisterna al 27. Pinto li mette al 28 e al 30, e avverte che le notizie sono confuse. Il gioco segue Del Zio.',
          'Su Toppo de Cillis Del Zio dice di più: Bollani si storpiò un piede, fu preso vivo e ucciso a colpi di stile. Lo portarono a Monticchio, e lì lo seviziarono. Le vittime sono diciotto per Del Zio, una quindicina per Pinto; un telegramma di quei giorni dice dodici morti. Del Zio scrive che il capo supremo era Crocco.',
          'Pio Masiello lo racconta Crocco. In dodici stanno intorno al corpo, ferito di pugnale. Per lui l\'assassino è Giuseppe Caruso; le carte gli danno ragione sul nome e torto sulla data. Il tribunale militare, nella sentenza dell\'ottobre 1863, scriveva già che Caruso aveva reso un servizio al paese uccidendo Masiello: lo ricorda Pinto. Dunque Masiello morì nel 1863, e non nel giugno del 1864. Nel racconto il vecchio tiene la sua data. Nel bosco di Sassano i più volevano restare uniti e vendicarlo. Crocco si oppose, scelse Roma e lasciò «ognuno libero di sè».',
          'Crocco racconta anche che a Monte Caruso i soldati uccisero un suo servo, che aveva addosso i suoi panni. Su questo Giuseppe Caruso, parlando con Massa, conferma, e dice che a sparare fu lui: il servo portava il berretto da generale.',
          'I conti degli uomini rimasti li fa solo Crocco: da più di duemila a centosedici. Dopo l\'Ofanto, scrive Del Zio, i briganti sepolti furono diciannove. Dei tre morti del bosco Cisterna, nelle carte che abbiamo letto, non ci sono i nomi.',
          'Sul consiglio Crocco dice bosco di Sassano. A Pallavicini riferirono invece che si era tenuto nel bosco di Lagopesole, e che lì Crocco aveva detto che era finita: scappare o arrendersi. Lo scrive Pinto. Il giorno non lo sappiamo: il gioco lo mette dopo il bosco Cisterna.',
          'C\'è poi un rapporto di Pallavicini del 16 agosto 1864. Crocco gli aveva fatto portare delle lettere da un contadino, prometteva di arrendersi, e gli aveva mandato in dono un portasigari. Il generale non gli credette. Nell\'autobiografia Crocco non ne parla: scrive che a quella data era partito da più di due settimane.',
          'Sono inventati la terra smossa in mezzo al grano, il soldato ferito di Toppo de Cillis, il ragazzo con le pecore, gli ordini sulla riva dell\'Ofanto, i due che tornano indietro nell\'acqua, il nome di Ninco Nanco chiamato per la guardia. È inventato anche Caruso visto tra gli alberi, e il colpo di fucile che il vecchio può dire di avergli sparato: nessuna carta ne parla. Che Caruso guidasse la sorpresa lo scrive Del Zio.'
        ],
        fonti: [DEL_ZIO + ', pp. 180–196', AUTOBIOGRAFIA, DBI, CINNELLA + ', cap. VIII', PINTO + ', «Sfida infernale»']
      },
      c8_arch_roma: {
        titolo: 'Verso Roma', etichetta: 'controverso',
        testo: [
          'La carta più vicina ai fatti è un rapporto del delegato apostolico di Frosinone, cioè del funzionario del papa in quella provincia. È del 28 agosto 1864, e lo ha pubblicato Pinto. Alle due di quella notte, al comandante di Veroli arriva un biglietto firmato dal generale Crocco Donatelli. Lui aspetta fuori dalle porte con quattro uomini. Si presenta come «generale di reazione» e consegna le armi. Poi lo portano a Roma.',
          'Un giornale dell\'epoca, «La Nazione», racconta quasi la stessa cosa. Lo ristampa Del Zio. Vicino a Veroli Crocco manda un contadino a chiamare i gendarmi del papa, e gli proibisce di avvertire i francesi. Si fa promettere che il suo bottino è al sicuro, posa le armi e regala al contadino dieci scudi. Qui i compagni sono cinque.',
          'Perché non volesse i francesi si può immaginare. Saint-Jorioz, ufficiale italiano su quella frontiera, racconta che nel 1861 il presidio francese di Veroli i briganti li attaccava. Le autorità del papa, invece, le accusa di aiutarli.',
          'Gli altri raccontano diversamente. Crocco scrive di essere arrivato fino a Roma e di essersi presentato da solo al governatore, su consiglio di un diplomatico. Il Dizionario Biografico dice che entrò nello Stato Pontificio il 24 agosto e fu arrestato. Racioppi, nel 1867, scrive che passò il confine in agosto «incognito e incolume». Che si sia consegnato, dunque, il rapporto lo conferma. Il posto era un altro. Nel gioco il vecchio può dire che si presentò, che lo presero, o tacere.',
          'Il viaggio lo racconta solo lui: la partenza la sera del 28 luglio, Lacedonia, Ariano, i sette ammalati uccisi dai soldati, la raccomandazione di un signore di cui tace il nome. Partì, scrive, per una scelta sua. Ai giudici, secondo Del Zio, disse un\'altra cosa: qualcuno dei suoi si era messo d\'accordo con le autorità per farlo prendere. Per lui i partiti erano dodici, per Del Zio otto.',
          'I quattro, nel rapporto, sono Giovanni Spera, Antonio Tasca, Nicola Santolino e Domenico Crocco. Potito è nostro. La risposta «siamo pastori» non sta in nessuna carta: è nostra. Sono nostri anche i soldi contati sul tavolo, le domande fatte per strada, le parole dette ai malati, il dialogo con i gendarmi del papa e il messaggio al re.'
        ],
        fonti: [DBI, AUTOBIOGRAFIA, DEL_ZIO + ', pp. 197–199', RACIOPPI + ', cap. XXI', SAINT_JORIOZ, 'Rapporto del delegato apostolico di Frosinone, 28 agosto 1864, in ' + PINTO + ', «Sfida infernale»', DEL_ZIO + ', documento VIII']
      },
      c8_arch_altri: {
        titolo: 'Che fine fecero gli altri', etichetta: 'controverso',
        testo: [
          '*Coppa*: ucciso nel 1863 da uno dei suoi. I racconti sono almeno quattro. (Cascella; Cinnella; Pinto; Del Zio)',
          '*Michele Caruso*: fucilato a Benevento nel dicembre del 1863. (Dizionario Biografico)',
          '*Malacarne*, cioè Domenico Zappella: ucciso a sciabolate in uno scontro con la cavalleria, dopo aver ferito un capitano. Del Zio lo mette pochi giorni dopo il 2 giugno 1864. Per Pinto era il 30 maggio, e lo stesso giorno dà per quello scontro una lettera che Del Zio ristampa. A Melfi aveva la madre e le sorelle.',
          '*Giuseppe Schiavone*: tradito da una donna, che per Del Zio e per Pinto è Rosa Giuliani; il Dizionario Biografico la chiama Rosa Candela. Fucilato a Melfi il 28 novembre 1864, con quattro dei suoi: Petrelli, Marcello, Rendina e Capuano.',
          '*Filomena Pennacchio*: aspettava un figlio da Schiavone. Presa, disse dove stavano gli altri. Vent\'anni di lavori forzati, poi ridotti. (Dizionario Biografico; ricerche di Romano)',
          '*Agostino e Vito Sacchitiello, Giuseppina Vitale, Maria Giovanna Tito*: presi a Bisaccia sul finire di novembre, nel palazzo dei Rago. Michele Rago era luogotenente della guardia nazionale: di sopra si ballava, e i briganti stavano nascosti di sotto. I Rago ebbero dai dieci ai vent\'anni di lavori forzati. (Del Zio) A Giuseppina Vitale toccarono vent\'anni. (Romano) Per Agostino si legge in giro di lavori forzati a vita: non verificato su fonti d\'epoca. La condanna di Maria Giovanna Tito non l\'abbiamo trovata.',
          '*Angelantonio Masini*: ucciso a Padula il 20 dicembre 1864, tradito da uno che lo aiutava. (Pinto)',
          '*Donato Tortora*: si costituì a Rionero il 13 settembre 1864, insieme a un altro capo, Sciacca. Tre giorni dopo il prefetto lo annunciava in un manifesto. (Pinto; Racioppi; Archivio di Stato di Potenza)',
          '*Teodoro Gioseffi*: si arrese anche lui, ma dove e quando cambia. Per Pinto a Rionero, dopo Tortora; per Magistro, che usa i rapporti militari, all\'inizio del 1865; un fascicolo di Potenza, del 1865, dice al sindaco di Rapolla. Il tribunale militare lo giudicò il 19 giugno di quell\'anno. (Del Zio)',
          'Per tutti e due si legge in giro di lavori forzati a vita: non verificato su fonti d\'epoca.',
          '*Tinna*, cioè Francesco Fasanella: si consegnò nel 1863 e fece vent\'anni di carcere. Uscì nel 1884. Tre anni dopo vendeva acqua a Melfi, a cinque centesimi il barile. (Cinnella) Nel 1903 Del Zio lo dice «ancora vivente qui in Melfi»: molte cose le sa da lui.',
          '*Totaro*, cioè Vito Di Gianni, di San Fele: l\'ultimo capo rimasto in quei boschi. Lo convinse un prete, Giuseppe Lioy, e nel febbraio del 1865 si arrese con i suoi. (Cinnella; Pinto)',
          '*Giuseppe Caruso*: libero, e poi guardia forestale a Monticchio. (Cinnella; Pinto)'
        ],
        fonti: [DBI, DBI_SCHIAVONE, DBI_PALLAVICINI, DEL_ZIO + ', pp. 171, 183, 197–199', CASCELLA, ROMANO, RACIOPPI + ', cap. XXI', GUIDA_PZ, GUIDA_I, MAGISTRO, CINNELLA + ', cap. VIII', PINTO + ', «Sfida infernale»']
      },
      c8_arch_parole: {
        titolo: 'Le parole di questo capitolo', etichetta: 'inventato',
        testo: [
          'Ninco Nanco e Caruso sono esistiti. Le frasi e i gesti che hanno in questo capitolo li abbiamo scritti noi, e così i silenzi del signore col quaderno.',
          'Le scelte del giocatore cambiano la sorte di persone inventate e il modo in cui il vecchio racconta. Non cambiano la resa di Caruso, la morte di Ninco Nanco, le battaglie, l\'arresto.',
          'Tre volte il vecchio può farsi più grande di com\'era: a Frusci, davanti a Caruso nel bosco Cisterna, alla porta del governatore. Le carte mostrate subito dopo dicono da dove viene ogni versione, e quando non viene da nessuna parte.'
        ],
        fonti: []
      }
    },

    // =============================================================== schede
    schede: {
      c8_eustachio: {
        nome: 'Eustachio', tipo: 'persona', etichetta: 'inventato', nomi: ['Eustachio'],
        testo: ['Un carbonaio sui cinquant\'anni: uno che nel bosco faceva il carbone di legna e lo vendeva. È un personaggio del gioco.'],
        immagine: disegno('c8_eustachio', 'Un uomo sui cinquant\'anni, asciutto, con le mani nere di carbone e un sacco vuoto sulla spalla.')
      },
      c8_potito: {
        nome: 'Potito', tipo: 'persona', etichetta: 'inventato', nomi: ['Potito'],
        testo: ['Sedici anni, il più giovane della banda. È un personaggio del gioco.'],
        immagine: disegno('c8_potito', 'Un ragazzo magro con un cappello troppo grande, che alza un braccio per salutare.')
      },
      c8_egidio: {
        nome: 'Egidio', tipo: 'persona', etichetta: 'inventato', nomi: ['Egidio'],
        testo: ['Era stato soldato dei Borbone, e nella banda guarda i cavalli. È un personaggio del gioco.'],
        immagine: disegno('c8_egidio', 'Un uomo sui trent\'anni che tiene un cavallo per la briglia e gli parla all\'orecchio.')
      },
      c8_menica: {
        nome: 'Menica', tipo: 'persona', etichetta: 'inventato', nomi: ['Menica'],
        testo: ['Una vedova che fa il pane per i briganti. È un personaggio del gioco: donne e uomini processati per aver dato aiuto alle bande, però, ce ne furono molti.'],
        immagine: disegno('c8_menica', 'Una donna sui cinquant\'anni, vestita di scuro, con la farina sulle braccia; ai piedi un cane vecchio.')
      },
      c8_masini: {
        nome: 'Angelantonio Masini', tipo: 'persona', etichetta: 'documentato', nomi: ['Angelantonio Masini'],
        testo: ['Capo di un\'altra banda della Basilicata. Il manifesto del febbraio 1864 metteva sulla sua testa dodicimila lire. Fu ucciso a Padula nel dicembre di quell\'anno.'],
        immagine: disegno('c8_masini', 'Un uomo a cavallo col mantello, di spalle, in cima a una collina.')
      },
      c8_pallavicini: {
        nome: 'Emilio Pallavicini di Priola', tipo: 'persona', etichetta: 'documentato', nomi: ['Pallavicini'],
        testo: ['Generale dell\'esercito italiano, nato a Genova nel 1823. Dal 1864 comandò la lotta contro le bande nelle zone di Melfi e di Bovino.'],
        immagine: disegno('c8_pallavicini', 'Un generale dell\'Ottocento con i baffi, chinato su una carta geografica aperta sul tavolo.')
      },
      c8_briscese: {
        nome: 'Giuseppe Nicola Briscese', tipo: 'persona', etichetta: 'documentato', nomi: ['canonico Briscese'],
        testo: ['Un prete di Venosa. Del Zio scrive che nell\'aprile del 1864 fu messo a capo di una squadriglia contro i briganti.'],
        immagine: disegno('c8_briscese', 'Un prete in tonaca con un fucile appoggiato al muro accanto a lui.')
      },
      c8_masiello: {
        nome: 'Pio Masiello', tipo: 'persona', etichetta: 'documentato', nomi: ['Pio Masiello', 'Masiello'],
        testo: ['Capobanda del Melfese. Crocco racconta che nell\'autunno del 1861 tenne con ottanta uomini il bosco di Toppacivita, e che nel giugno del 1864 lo trovarono ucciso a pugnalate. La colpa la dà a Giuseppe Caruso. Una sentenza militare dell\'ottobre 1863, però, parla di Masiello come già morto per mano di Caruso.'],
        immagine: disegno('c8_masiello', 'Un uomo col mantello e il cappello, il viso in ombra, seduto contro un albero.')
      },
      c8_malacarne: {
        nome: 'Malacarne', tipo: 'persona', etichetta: 'documentato', nomi: ['Malacarne'],
        testo: ['Soprannome di Domenico Zappella, brigante di Melfi e capo di una banda. Del Zio lo accusa di aver ucciso un prete, Pasquale Ruggiero, e alcuni militi.'],
        immagine: disegno('c8_malacarne', 'Un uomo robusto di tre quarti, le braccia incrociate, che guarda storto.')
      },
      c8_frusci: {
        nome: 'Contrada Frusci', tipo: 'luogo', etichetta: 'documentato', nomi: ['contrada Frusci'],
        testo: ['Una zona di campagna vicino ad Avigliano, in Basilicata.'],
        immagine: disegno('c8_frusci', 'Campi in salita con un muretto a secco, qualche albero e una capanna lontana.')
      },
      c8_santa_venere: {
        nome: 'Il ponte di Santa Venere', tipo: 'luogo', etichetta: 'documentato', nomi: ['ponte di Santa Venere'],
        testo: ['Un vecchio ponte di pietra a più arcate sull\'Ofanto. La stampa è di vent\'anni dopo i fatti di questo capitolo.'],
        immagine: {
          src: 'img/epoca/ofanto_santa_venere_1884.jpg',
          alt: 'Incisione di un vecchio ponte di pietra a più arcate sul fiume Ofanto, sotto un\'altura rocciosa.',
          didascalia: 'Il ponte di Santa Venere sull\'Ofanto, in una stampa del 1884.',
          credito: 'L\'Illustrazione Italiana, 1884. Wikimedia Commons, CC0.'
        }
      },
      c8_cisterna: {
        nome: 'Il bosco Cisterna', tipo: 'luogo', etichetta: 'documentato', nomi: ['bosco Cisterna'],
        testo: ['Un bosco vicino a Monticchio, dei principi Doria, nominato da Del Zio nel racconto dell\'estate del 1864.'],
        immagine: disegno('c8_cisterna', 'Un bosco fitto, con un sentiero stretto che si perde tra i tronchi.')
      },
      c8_sassano: {
        nome: 'Il bosco di Sassano', tipo: 'luogo', etichetta: 'controverso', nomi: ['bosco di Sassano'],
        testo: ['Uno dei boschi in cui, secondo Crocco, le bande si riparavano. Ne parla nell\'autobiografia.'],
        immagine: disegno('c8_sassano', 'Una radura con grandi querce e, in terra, i resti di un fuoco piccolo.')
      },
      c8_stato_pontificio: {
        nome: 'Lo Stato Pontificio', tipo: 'luogo', etichetta: 'documentato', nomi: ['Stato Pontificio', 'Stato del papa'],
        testo: ['Lo Stato di cui il papa era sovrano, come un re. Aveva le sue leggi, i suoi soldati, le sue prigioni. Nel 1864 Roma non faceva ancora parte del Regno d\'Italia: ci entrò nel 1870.'],
        immagine: disegno('c8_stato_pontificio', 'Una strada di campagna con una pietra di confine e, lontana, una cupola.')
      },
      c8_gendarmi_papa: {
        nome: 'I gendarmi del papa', tipo: 'cosa', etichetta: 'documentato', nomi: ['gendarmi del papa'],
        testo: ['Le guardie dello Stato Pontificio. Non dipendevano dal governo italiano: arrestavano per conto del papa, e i prigionieri restavano nelle carceri del papa.'],
        immagine: disegno('c8_gendarmi_papa', 'Un cappello da gendarme, una sciabola e un paio di manette su una panca.')
      }
    },

    // ================================================================= nodi
    nodi: {
      c8_apertura: {
        tipo: 'narrazione', luogo: 'Portoferraio, il carcere', anno: 'primi anni del Novecento', titolo: 'Un bicchiere d\'acqua',
        immagine: vignetta('portoferraio'),
        effetti: [{ incontra: 'caruso' }, { incontra: 'ninco_nanco' }],
        testo: [
          'Oggi il signore mi ha messo l\'acqua davanti prima che la chiedessi. Poi si è seduto e non ha detto niente. La guardia ha guardato il bicchiere e ha guardato me: qui l\'acqua si chiede.',
          'C\'era un posto vuoto, intorno al fuoco, e nessuno diceva di chi era. Ve lo dico adesso: di Giuseppe Caruso.',
          'Questa parte non la so raccontare bene. Sono quasi tutti nomi. Le facce vanno e vengono, e quando una non viene ce la metto io.'
        ],
        prossimo: 'c8_mappa'
      },

      // ------------------------------------------------------------ la mappa
      c8_mappa: {
        tipo: 'mappa', luogo: 'Portoferraio, il carcere', anno: 'primi anni del Novecento', titolo: 'Di chi parlo adesso',
        immagine: vignetta('portoferraio'),
        testo: [
          { se: { non: { uno: [{ episodio: 'c8_ep_caruso' }, { episodio: 'c8_ep_ninco' }] } }, testo: 'Il signore intinge la penna. «Da chi cominciamo?» Uno se ne andò coi piedi suoi. L\'altro no.' },
          { se: { tutti: [{ episodio: 'c8_ep_caruso' }, { non: { episodio: 'c8_ep_ninco' } }] }, testo: 'Caruso è scritto. Il signore aspetta l\'altro nome. Lo sa già, qual è.' },
          { se: { tutti: [{ episodio: 'c8_ep_ninco' }, { non: { episodio: 'c8_ep_caruso' } }] }, testo: 'Bevo. Resta da dire di chi era quel posto, e perché nessuno ci si sedeva.' },
          { se: { tutti: [{ episodio: 'c8_ep_caruso' }, { episodio: 'c8_ep_ninco' }, { non: { episodio: 'c8_ep_cisterna' } }, { non: { uno: [{ episodio: 'c8_ep_pane' }, { episodio: 'c8_ep_ofanto' }, { episodio: 'c8_ep_soldato' }] } }] }, testo: 'Nella testa mia sono ancora tutti a cavallo. Nelle carte del signore, ogni foglio ce n\'è di meno. Se arrivo al bosco Cisterna non torno indietro: dopo, di quelli di prima, non me la sento.' },
          { se: { tutti: [{ episodio: 'c8_ep_caruso' }, { episodio: 'c8_ep_ninco' }, { non: { episodio: 'c8_ep_cisterna' } }, { uno: [{ episodio: 'c8_ep_pane' }, { episodio: 'c8_ep_ofanto' }, { episodio: 'c8_ep_soldato' }] }] }, testo: 'Il signore volta pagina e mi lascia bere. Se arrivo al bosco Cisterna, però, non torno indietro.' },
          { se: { tutti: [{ episodio: 'c8_ep_cisterna' }, { non: { episodio: 'c8_ep_roma' } }] }, testo: 'Il signore mi riempie il bicchiere. Manca la strada, e che cosa c\'era in fondo.' },
          { se: { episodio: 'c8_ep_roma' }, testo: 'Manca solo la porta. Il signore conta le pagine e aspetta.' }
        ],
        episodi: [
          { id: 'c8_ep_caruso', titolo: 'Il posto vuoto', nota: 'Caruso, e quello che sapeva di noi.', vai: 'c8_posto', obbligato: true },
          { id: 'c8_ep_ninco', titolo: 'Ninco', nota: 'Un foglio con la colla, e uno che parte.', vai: 'c8_ninco', obbligato: true },
          { id: 'c8_ep_pane', titolo: 'Il pane di Menica', nota: 'Tre cose da fare in una notte.', vai: 'c8_grotta', dopo: ['c8_ep_caruso'], se: PRIMA_DI_CISTERNA },
          { id: 'c8_ep_ofanto', titolo: 'Tu, e tu', nota: 'Un ragazzo con le pecore, poi il ponte di Santa Venere.', vai: 'c8_pecore', dopo: ['c8_ep_caruso'], se: PRIMA_DI_CISTERNA },
          { id: 'c8_ep_miglio', titolo: 'Cinquanta cavalieri', nota: 'Una corsa di notte che al signore non torna.', vai: 'c8_miglio', dopo: ['c8_ep_ninco'],
            se: { uno: [{ scelto: ['c8_perche', 'miglio'] }, { qualita: ['ombra', '>=', 9] }] } },
          { id: 'c8_ep_soldato', titolo: 'Le scarpe', nota: 'Un soldato contro un muretto.', vai: 'c8_soldato', dopo: ['c8_ep_ninco', 'c8_ep_caruso'], se: PRIMA_DI_CISTERNA },
          { id: 'c8_ep_cisterna', titolo: 'Bosco Cisterna', nota: 'Da qui non torno indietro: chi non ho nominato prima, resta bianco.', vai: 'c8_guardia', obbligato: true, dopo: ['c8_ep_ninco', 'c8_ep_caruso'] },
          { id: 'c8_ep_malati', titolo: 'Sette', nota: 'Di notte, verso Roma, con chi non sta in sella.', vai: 'c8_malati', dopo: ['c8_ep_cisterna'] },
          { id: 'c8_ep_roma', titolo: 'Di là', nota: 'Lo Stato del papa, e come ci entrai.', vai: 'c8_confine', obbligato: true, dopo: ['c8_ep_cisterna'] }
        ],
        esci: 'Gli racconto la porta',
        // La chiusura: l'ombra, se il vecchio ha piegato tutti e tre i racconti; se no, chi è rimasto.
        prossimo: [
          { se: { uno: [{ qualita: ['ombra', '>=', 9] }, { tutti: [PIEGA_NINCO, PIEGA_CARUSO, PIEGA_ROMA] }] }, vai: 'c8_fine_ombra' },
          { se: POTITO_A_ROMA, vai: 'c8_fine_saluto' },
          { se: { flag: 'c8_liberi' }, vai: 'c8_fine_liberi' },
          { vai: 'c8_fine_nomi' }
        ]
      },

      // ------------------------------------------------- episodio: il posto vuoto
      c8_posto: {
        tipo: 'scelta', luogo: 'I boschi del Vulture', anno: 'autunno 1863', titolo: 'Il posto vuoto',
        immagine: vignetta('c8_posto_vuoto'),
        effetti: [{ incontra: 'c8_eustachio' }, { incontra: 'c8_potito' }, { incontra: 'c8_egidio' }],
        testo: [
          'Giuseppe Caruso era di Atella. Faceva il campiere, cioè la guardia armata sulle terre di un padrone, poi diventò uno dei miei capi. A settembre del sessantatré si consegnò al generale Fontana. Non lo presero. Ci andò lui.',
          'Sapeva tutto: le grotte, i pozzi, chi ci dava il pane. Le strade che non sapeva gliele avevo insegnate io.',
          'Intorno al fuoco c\'erano tre che non conoscete, perché in quello che ho scritto non ci sono. Eustachio, carbonaio, sui cinquant\'anni: camminava piano e non sbagliava strada. Potito, sedici anni, che salutava la gente da lontano. Egidio, che guardava i cavalli e non sapeva leggere.',
          'In mezzo a loro restava un buco largo quanto un uomo. Ninco Nanco, il mio luogotenente, ci buttò un pezzo di legno. «Così sta occupato», disse.',
          { se: { flag: 'c7_paura' }, testo: 'I miei lo sapevano, che cosa facevo a chi tradiva. Caruso lo sapeva meglio di tutti, e se n\'era andato lo stesso.' },
          { se: { flag: 'c7_patto' }, testo: 'Ai miei avevo sempre detto che stavamo insieme per patto e non per paura. Adesso guardavano me per sapere quanto valeva il patto.' },
          { se: { flag: 'c7_taciuto' }, testo: 'Ai miei non avevo mai detto che la legge faceva lo sconto a chi si consegnava. Caruso l\'aveva saputo da un\'altra parte, e adesso lo sapevano tutti.' },
          'Aspettavano che dicessi qualcosa. Di solito, a quel punto, avevo già parlato.'
        ],
        opzioni: [
          { id: 'spara', etichetta: '«Chi lo vede gli spara. È un ordine.»',
            testo: [
              { se: { qualita: ['paura', '>=', 9] }, testo: 'Fecero sì con la testa tutti insieme, senza guardarsi. Avrebbero detto sì a qualunque cosa. Ninco Nanco aspettò che si coricassero. «E chi lo vede?», disse. «Quello vede noi.»' },
              { se: { non: { qualita: ['paura', '>=', 9] } }, testo: 'Fecero sì con la testa, tutti. Ninco Nanco no. «E chi lo vede?», disse. «Quello vede noi.»' }
            ],
            effetti: [{ qualita: ['paura', 1] }, { flag: 'c8_ordine_caruso' }, { memoria: '«Chi lo vede gli spara.» L\'ho detto io.' }] },
          { id: 'siedo', etichetta: 'Mi ci siedo io',
            testo: ['Levai il legno e mi sedetti. Si strinsero, contenti. Dopo un po\' mi accorsi che adesso era vuoto il posto dov\'ero stato io.'],
            effetti: [{ qualita: ['banda', 1] }, { memoria: 'Mi sono seduto al posto di Caruso.' }] },
          { id: 'dica', etichetta: '«Chi se ne vuole andare me lo dice in faccia, e va.»',
            testo: ['Non parlò nessuno. Uno guardò per terra. La settimana dopo ne mancavano due, e in faccia non me l\'aveva detto né l\'uno né l\'altro.'],
            effetti: [{ memoria: 'Ne mancavano due, e non me l\'avevano detto.' }] }
        ],
        prossimo: 'c8_resa'
      },

      c8_resa: {
        tipo: 'narrazione', luogo: 'I boschi del Vulture', anno: 'inverno 1863', titolo: 'Mangiare caldo',
        testo: [
          'Quell\'inverno venne anche da me un servitore a cavallo, con un fazzoletto bianco legato a un bastone. Se mi consegnavo, il suo padrone avrebbe messo una parola col prefetto.',
          '«E quanti anni di galera sono?», gli chiesi. Non lo sapeva. Non ci aveva pensato nessuno, a dirglielo. «Il padrone dice che almeno mangiate caldo», disse.',
          'La galera io l\'avevo già provata. Che mi sparassero mi faceva paura, come a tutti. Quella, di più. Lo rimandai indietro. Caruso, intanto, mangiava caldo.'
        ],
        prossimo: 'c8_carte_caruso'
      },

      c8_carte_caruso: {
        tipo: 'carte', titolo: 'Il prezzo di Caruso', anno: '1863–1864', immagine: vignetta('carte'),
        voci: [
          { chi: 'Carmine Crocco', fonte: 'Autobiografia, a cura di E. Massa, 1903', tono: 'indulgente', etichetta: 'controverso',
            testo: ['Scrive: «Fra i codardi che ci abbandonarono per presentarsi alle Autorità, il più vile fu certamente Giuseppe Caruso.» Dice che indicò ricoveri, abitudini e persone fidate.'] },
          { chi: 'Basilide Del Zio, medico dei distaccamenti militari', fonte: 'Il brigante Crocco e la sua autobiografia, 1903', tono: 'accusatorio', etichetta: 'documentato',
            testo: ['Anche per lui Caruso era tra i più sanguinari. Racconta che guidò i bersaglieri, a volte travestiti da briganti, e che in cambio gli fecero avere il condono della pena e la libertà.'] },
          { chi: 'Giuseppe Caruso', fonte: 'In E. Massa, 1903, citato da E. Cinnella, 2010', tono: 'indulgente', etichetta: 'controverso',
            testo: ['La condanna a sette anni la chiama «giusto castigo ai miei delitti». Poi, racconta, seppe che Crocco voleva farlo avvelenare in carcere, e chiese di parlare col generale Pallavicini. Se fosse vero, dice, non può assicurarlo.'] },
          { chi: 'Carmine Crocco, su se stesso', fonte: 'Autobiografia, 1903', tono: 'indulgente', etichetta: 'controverso',
            testo: ['Racconta perché lui non si consegnò: «Quante chiamate non ebbi io da Generali, Prefetti, gran signori per indurmi alla resa, ma lo spavento della galera in vita ben più terribile della morte combattendo, ebbe ognora il sopravvento.»'] }
        ],
        sblocca: ['c8_arch_caruso', 'c8_arch_compagni'], prossimo: 'c8_mappa'
      },

      // ----------------------------------------------- episodio: il pane di Menica
      c8_grotta: {
        tipo: 'narrazione', luogo: 'I boschi del Vulture', anno: 'autunno 1863', titolo: 'La grotta con due uscite',
        immagine: vignetta('c8_grotta'),
        testo: [
          'Avevamo una grotta con due uscite. Se i soldati entravano da una parte, noi si scappava dall\'altra. Quel giorno in terra c\'erano i segni delle scarpe chiodate: tanti davanti a un\'uscita e tanti davanti all\'altra.',
          'Eustachio misurò una pedata con la mano, nera. «Dodici», disse. «Forse tredici.» Potito si mise a ridere, e non riusciva a smettere. Egidio coprì i segni col piede, uno per uno. Non serviva a niente. Lo lasciai finire.'
        ],
        prossimo: 'c8_consiglio'
      },

      c8_consiglio: {
        tipo: 'ordine_dato', luogo: 'I boschi del Vulture', anno: 'autunno 1863', titolo: 'Tre cose in una notte',
        testo: [
          'Caruso sapeva anche dell\'altra grotta, più in alto, dove tenevamo la polvere e le coperte.',
          'E sapeva di Menica. Era una vedova con un cane vecchio, che non abbaiava più a nessuno. Il pane ce lo faceva lei, da due inverni. Con la legge Pica, quella fatta in estate, per un pane si finiva davanti a un tribunale di soldati.',
          'Poi c\'era il passo. Se salivano di notte salivano di lì.',
          'Eustachio si stava legando le scarpe, e io non gli avevo ancora detto niente. Potito batteva i denti. «È il freddo», disse.'
        ],
        persone: ['c8_eustachio', 'c8_potito', 'io'],
        compiti: [
          { id: 'menica', etichetta: 'avvertire Menica', frase: 'vai ad avvertire Menica', frase_io: 'vado ad avvertire Menica', unico: true },
          { id: 'grotta', etichetta: 'salire alla grotta', frase: 'sali alla grotta a prendere la polvere', frase_io: 'salgo alla grotta a prendere la polvere', unico: true },
          { id: 'passo', etichetta: 'guardare il passo', frase: 'ti metti al passo e guardi chi sale', frase_io: 'mi metto al passo e guardo chi sale', unico: true },
          { id: 'campo', etichetta: 'spostare gli altri', frase: 'sposti gli altri', frase_io: 'resto qui e sposto gli altri', solo: ['io'] }
        ],
        modi: [
          { id: 'torna', etichetta: 'tornare se ci sono i soldati', frase: 'e se vedi i soldati lasci stare e torni' }
        ],
        repliche: {
          c8_eustachio: {
            menica: '«Ci metto la notte.» E si alza.',
            grotta: '«La polvere pesa.» Prende un sacco.',
            passo: '«Mi porto la coperta.»'
          },
          c8_potito: {
            menica: '«Da Menica? Ci vado di corsa.» Poi chiede se si passa vicino a quelle pedate.',
            grotta: '«Da solo?» Ride. «Da solo, va bene.»',
            passo: '«E se mi addormento?» Ma il fucile se l\'è già messo in spalla.'
          }
        },
        esiti: [
          // Potito alla grotta senza il permesso di tornare: preso. Menica avvertita.
          { se: { tutti: [{ assegna: { c8_potito: 'grotta' } }, { non: { modo: { c8_potito: 'torna' } } }, { uno: [{ assegna: { c8_eustachio: 'menica' } }, { assegna: { io: 'menica' } }] }] },
            testo: [
              POTITO_SALUTA,
              { se: { assegna: { c8_eustachio: 'menica' } }, testo: 'Eustachio, da Menica, ci arrivò in tempo. Lei prese il cane e se ne andò da una sorella.' },
              { se: { assegna: { io: 'menica' } }, testo: MENICA_IO },
              EUSTACHIO_PASSO, IO_PASSO, IO_CAMPO,
              'Di Potito me lo disse un pecoraio. Quando gli legarono le mani rideva ancora: credeva che fosse uno scherzo. Che cosa fare se trovava qualcuno non gliel\'avevo detto.'
            ],
            effetti: [{ qualita: ['banda', -1] }, { flag: 'c8_potito_perso' }, { flag: 'c8_menica_salva' }, { memoria: 'Potito che saluta, da lontano, quelli sbagliati.' }], prossimo: 'c8_menica' },
          // Potito alla grotta senza il permesso di tornare: preso. Da Menica nessuno.
          { se: { tutti: [{ assegna: { c8_potito: 'grotta' } }, { non: { modo: { c8_potito: 'torna' } } }] },
            testo: [
              POTITO_SALUTA,
              EUSTACHIO_PASSO, IO_CAMPO, IO_PASSO,
              'Di Potito me lo disse un pecoraio. Quando gli legarono le mani rideva ancora: credeva che fosse uno scherzo.',
              'E da Menica, con tutto questo, non c\'era andato nessuno.'
            ],
            effetti: [{ qualita: ['banda', -1] }, { qualita: ['cuore', -1] }, { flag: 'c8_potito_perso' }, { flag: 'c8_menica_lasciata' }, { memoria: 'Potito che saluta, da lontano, quelli sbagliati.' }], prossimo: 'c8_menica' },
          // Potito da Menica col permesso di tornare: dice la verità.
          { se: { tutti: [{ assegna: { c8_potito: 'menica' } }, { modo: { c8_potito: 'torna' } }] },
            testo: [
              EUSTACHIO_GROTTA, IO_GROTTA, EUSTACHIO_PASSO, IO_PASSO, IO_CAMPO,
              'Potito tornò dopo un\'ora. «Ci sono i soldati sulla strada di Menica», disse. «Tu hai detto di tornare, e sono tornato.»',
              'Si vergognava, ma me lo disse. Allora ci andai io, passando per il bosco. Arrivai che la porta era già aperta e la farina per terra.'
            ],
            effetti: [{ qualita: ['cuore', 1] }, { flag: 'c8_menica_presa' }, { legame: ['c8_potito', 1] }, { memoria: 'La porta di Menica, aperta.' }], prossimo: 'c8_menica' },
          // Potito da Menica senza il permesso di tornare: mentirà.
          { se: { assegna: { c8_potito: 'menica' } },
            testo: [
              EUSTACHIO_GROTTA, IO_GROTTA, EUSTACHIO_PASSO, IO_PASSO, IO_CAMPO,
              'Potito era partito di corsa. Tornò che faceva giorno, sudato, con una manica strappata.'
            ],
            effetti: [{ flag: 'c8_potito_mente' }], prossimo: 'c8_torna' },
          // Eustachio da Menica: verità che sembra una bugia.
          { se: { assegna: { c8_eustachio: 'menica' } },
            testo: [
              POTITO_GROTTA, POTITO_PASSO, IO_GROTTA, IO_PASSO, IO_CAMPO,
              'Eustachio da Menica ci doveva mettere la notte. All\'alba non c\'era. A mezzogiorno non c\'era ancora.'
            ],
            effetti: [{ flag: 'c8_menica_salva' }], prossimo: 'c8_torna' },
          // Carmine da Menica.
          { se: { assegna: { io: 'menica' } },
            testo: [
              MENICA_IO, POTITO_GROTTA, POTITO_PASSO, EUSTACHIO_GROTTA, EUSTACHIO_PASSO,
              'Eravamo tutti, quella mattina. Mi ricordo che li contai, e che ero contento.'
            ],
            effetti: [{ qualita: ['cuore', 1] }, { flag: 'c8_menica_salva' }, { memoria: 'Menica che lascia il pane nel forno e prende il cane.' }], prossimo: 'c8_menica' },
          // Nessuno da Menica.
          { testo: [
              POTITO_GROTTA, POTITO_PASSO, EUSTACHIO_GROTTA, EUSTACHIO_PASSO, IO_GROTTA, IO_PASSO, IO_CAMPO,
              'Da Menica non ci andò nessuno. «Ci si va domani», dissi. Eustachio smise di legarsi la scarpa e mi guardò.'
            ],
            effetti: [{ qualita: ['cuore', -1] }, { flag: 'c8_menica_lasciata' }, { memoria: '«Da Menica ci si va domani.»' }], prossimo: 'c8_menica' }
        ],
        prossimo: 'c8_menica'
      },

      c8_torna: {
        tipo: 'scelta', luogo: 'I boschi del Vulture', anno: 'autunno 1863', titolo: 'Fatto',
        testo: [
          { se: { flag: 'c8_potito_mente' }, testo: '«Fatto», disse Potito. «Si è messo ad abbaiare il cane, ho avuto una paura! Ma lei ha detto grazie, e che se ne va da una sorella.» Di solito, chi passava da Menica tornava con un pane sotto il braccio.' },
          { se: { tutti: [{ flag: 'c8_potito_mente' }, { qualita: ['paura', '>=', 9] }] }, testo: 'Mentre parlava guardava la mia pistola.' },
          { se: { non: { flag: 'c8_potito_mente' } }, testo: 'Eustachio arrivò nel pomeriggio. «Fatto», disse. «È andata da una sorella.» Veniva dalla parte sbagliata, e aveva una camicia pulita. Pensai a quanto pagavano i soldati per uno come me.' }
        ],
        opzioni: [
          { id: 'bene', etichetta: '«Bene. Vai a dormire.»',
            testo: [
              { se: { flag: 'c8_potito_mente' }, testo: 'Potito si coricò e si tirò la coperta fin sopra la testa. Dormire, non dormì.' },
              { se: { non: { flag: 'c8_potito_mente' } }, testo: 'Fece sì con la testa. Io quella notte dormii poco, e con un occhio su di lui.' }
            ],
            effetti: [{ flag: 'c8_non_ho_chiesto' }] },
          { id: 'chiedo', etichetta: '«Aspetta. Raccontami meglio.»',
            testo: [
              { se: { flag: 'c8_potito_mente' }, testo: '«Il cane di Menica non abbaia», dissi. Potito diventò rosso. Aveva visto i lumi dei soldati, ed era rimasto in un fosso fino a giorno, a pensare che cosa dirmi.' },
              { se: { tutti: [{ flag: 'c8_potito_mente' }, { qualita: ['paura', '>=', 9] }] }, testo: '«Dei soldati mi ero scordato», disse. «Avevo paura di te.»' },
              { se: { flag: 'c8_potito_mente' }, testo: 'Ci andai io, di corsa. La porta era aperta, la farina per terra con le pedate sopra.' },
              { se: { non: { flag: 'c8_potito_mente' } }, testo: '«Da dove vieni?» «Da casa», disse. «Mia moglie. Erano tre mesi.» Menica l\'aveva avvertita prima. Tenevo la mano sul fucile, e non me n\'ero accorto. Lui sì.' }
            ],
            effetti: [{ qualita: ['testa', 1] }] }
        ],
        prossimo: 'c8_menica'
      },

      c8_menica: {
        tipo: 'narrazione', luogo: 'I boschi del Vulture', anno: 'inverno 1863', titolo: 'Il pane',
        testo: [
          { se: { flag: 'c8_menica_salva' }, testo: 'Di Menica ebbi notizie prima di Natale. Stava bene. Ci mandò a dire di non passare più, né da lei né dalla sorella.' },
          { se: { tutti: [{ flag: 'c8_potito_mente' }, { flag: 'c8_non_ho_chiesto' }] }, testo: 'Di Menica ebbi notizie prima di Natale, da una donna che lavava al fiume. «L\'hanno presa quella notte», disse. «Non l\'ha avvertita nessuno.» Io non lo sapevo. Però il cane che abbaiava l\'avevo sentito pure io, che non poteva essere.' },
          { se: { tutti: [{ flag: 'c8_potito_mente' }, { non: { flag: 'c8_non_ho_chiesto' } }] }, testo: 'Menica la portarono a Potenza, davanti ai soldati che facevano da giudici. Potito, per tutto l\'inverno, quando si mangiava pane si alzava e andava a guardare i cavalli. Aveva sedici anni. Io, a sedici anni, bugie ne dicevo di meglio.' },
          { se: { flag: 'c8_menica_presa' }, testo: 'Menica la portarono a Potenza, davanti ai soldati che facevano da giudici. Il cane rimase sulla soglia, e non ci fu verso di portarselo.' },
          { se: { flag: 'c8_menica_lasciata' }, testo: 'Menica la presero quella notte. Me lo disse una donna che lavava al fiume, e aggiunse: «Dice che vi aspettava». Risposi che non l\'avevo saputo in tempo. Non era vero.' },
          'Di gente così ne processarono tanta, più dei briganti. E le porte cominciarono a chiudersi. Bussavo, e dentro spegnevano il lume.'
        ],
        prossimo: 'c8_mappa'
      },

      // ----------------------------------------------------------- episodio: Ninco
      c8_ninco: {
        tipo: 'scelta', luogo: 'I boschi del Vulture', anno: 'febbraio–marzo 1864', titolo: 'Cinquemila meno di te',
        immagine: vignetta('c8_taglia'),
        testo: [
          'Ninco Nanco era il mio luogotenente. A febbraio staccarono da un muro un foglio, con la colla ancora molle, e lo lessi io davanti al fuoco. Era la taglia, cioè i soldi che lo Stato dava a chi ci faceva prendere. Per me ventimila lire. Quindicimila per lui. Dodicimila per Angelantonio Masini, il capo di un\'altra banda.',
          '«Cinquemila meno di te», disse Ninco. «E perché?» Risero tutti. Intorno al fuoco erano quasi tutti pastori, e un pastore ventimila lire non le vedeva in tutta la vita. Da quella sera dormii con la schiena contro un albero. Lui a pancia all\'aria, come prima.',
          'Ai primi di marzo disse che se ne andava verso Avigliano, dalle parti sue.',
          { se: { legame: ['ninco_nanco', '>=', 2] }, testo: 'Prima di partire strinse la cinghia della sella al mio cavallo. Nessuno gliel\'aveva chiesto.' },
          { se: { legame: ['ninco_nanco', '<=', -2] }, testo: 'Lo disse agli altri. A me lo dissero loro.' },
          'Era già a cavallo, ma non partiva. Mi guardava.'
        ],
        opzioni: [
          { id: 'resta', etichetta: '«Ninco, tu resti con me. È un ordine.»',
            testo: ['«Comandi», disse, e girò il cavallo verso Avigliano. Rideva. Risi pure io. Che dovevo fare?'],
            effetti: [{ flag: 'c8_ninco_ordine' }, { memoria: '«Comandi», disse Ninco Nanco, e se ne andò.' }] },
          { id: 'casa', etichetta: '«Vai. Ma non dormire in casa di nessuno.»',
            testo: ['«E dove dormo, contro un albero come te?», disse. «Là mi conoscono da quand\'ero piccolo.» Era proprio per quello che glielo dicevo.'],
            effetti: [{ flag: 'c8_ninco_casa' }, { memoria: '«Non dormire in casa di nessuno.»' }] },
          { id: 'ferro', etichetta: 'Non so che dire, e gli guardo il cavallo',
            testo: ['«Ha un ferro lento», gli dissi. «Dietro, a destra.» «Lo so», disse. Partì al passo.'],
            effetti: [{ flag: 'c8_ninco_ferro' }, { memoria: '«Ha un ferro lento.» Altro non gli dissi.' }] }
        ],
        prossimo: 'c8_perche'
      },

      // La piega: come racconta la morte di Ninco Nanco.
      c8_perche: {
        tipo: 'scelta', luogo: 'Portoferraio, il carcere', anno: 'primi anni del Novecento', titolo: 'Dov\'era lei?',
        immagine: vignetta('portoferraio'),
        testo: [
          'Il tredici marzo morì, in contrada Frusci. Il corpo lo misero in mostra ad Avigliano, e il giorno dopo a Potenza, con la musica.',
          'L\'anno prima erano andati a trattare il delegato di Avigliano, il capitano Capoduro e qualche soldato. Li aveva ammazzati lui. Scrivete anche questo.',
          'Il signore scrive. Il bicchiere è vuoto e me lo riempie. «E lei dov\'era?», dice.',
          'Io quella strada la vedo ancora, di notte, coi cavalli che corrono. Non so più se è un ricordo.'
        ],
        opzioni: [
          { id: 'non_cero', etichetta: '«Io non c\'ero.»', prossimo: 'c8_frusci',
            effetti: [{ qualita: ['paura', -1] }, { memoria: 'Ninco Nanco, le mani alzate. Io non c\'ero.' }] },
          { id: 'miglio', etichetta: '«Arrivai a un miglio, con cinquanta cavalieri.»',
            testo: [
              'Lo dico, e mi raddrizzo sulla sedia. Un amico l\'aveva venduto, la capanna bruciava, e lui le mani non le alzò: si sparò da sé. Io avevo corso tutta la notte.',
              '«Cinquanta», ripete il signore. Lo scrive piccolo, sul margine.'
            ],
            effetti: [{ qualita: ['ombra', 1] }, { memoria: 'Un miglio. Mancava un miglio.' }] },
          { id: 'tacere', etichetta: '«Lontano. Ma so chi lo voleva zitto.»',
            testo: [
              'Uscì con le mani alzate, gli dico, e gli spararono lo stesso. Sapeva certi nomi, e a qualcuno conveniva morto.',
              'Il signore scrive. Io provo a ricordarmi chi me l\'ha detto. Non me l\'ha detto nessuno. L\'ho sempre pensato io.'
            ],
            effetti: [{ qualita: ['ombra', 1] }, { memoria: 'Lo volevano zitto. L\'ho sempre pensato io.' }] }
        ],
        prossimo: 'c8_carte_ninco'
      },

      c8_frusci: {
        tipo: 'narrazione', luogo: 'Contrada Frusci, vicino Avigliano', anno: '13 marzo 1864', titolo: 'Io non c\'ero',
        immagine: vignetta('c8_frusci'),
        testo: [
          'Me lo disse quello che guardava i cavalli. Era andato in un paese per un sacco d\'orzo, e tornò senza l\'orzo. Disse «Ninco», e si mise a levare la sella.',
          { se: { flag: 'c8_ninco_casa' }, testo: 'Dormiva in casa di uno che conosceva.' },
          { se: { flag: 'c8_ninco_ordine' }, testo: 'Se mi avesse ubbidito stava con me. Ma quando mai aveva ubbidito, Ninco.' },
          { se: { flag: 'c8_ninco_ferro' }, testo: 'Il ferro lento non c\'entrò niente. Eppure io ci ho pensato per anni, a quel ferro.' },
          'Stava nella capanna di uno che lo aiutava da tempo. Arrivarono i carabinieri e i militi, che erano gente del paese armata dal governo, e dettero fuoco. Ninco uscì con le mani alzate. Un milite gli sparò.'
        ],
        prossimo: 'c8_carte_ninco'
      },

      c8_carte_ninco: {
        tipo: 'carte', titolo: 'Chi voleva morto Ninco Nanco', anno: '1864', immagine: vignetta('carte'),
        voci: [
          { chi: 'Dizionario Biografico degli Italiani', fonte: 'Voce di C. Pinto su Giuseppe Nicola Summa', tono: 'neutro', etichetta: 'documentato',
            testo: ['Militi e carabinieri lo trovano in una capanna di contrada Frusci e la incendiano. Lui esce con le mani alzate, e un volontario lo uccide.'] },
          { chi: 'Due letture', fonte: 'Dizionario Biografico; C. Pinto, Il brigante e il generale, 2022', tono: 'neutro', etichetta: 'controverso',
            testo: ['Una vendetta: al caporale Nicola Coviello avevano ucciso il cognato, o il genero. Oppure farlo tacere, per proteggere un ufficiale accusato di favorire i briganti: lo sostenne il comandante della Guardia nazionale di Montemurro. Non è provato.'] },
          { chi: 'Ettore Cinnella, storico', fonte: 'E. Cinnella, Carmine Crocco, 2010, cap. VIII', tono: 'neutro', etichetta: 'controverso',
            testo: ['I rapporti militari si contraddicono: per uno fu legittima difesa, per altri spararono a bruciapelo su uno che si era arreso. Crede di più ai secondi.'] },
          { chi: 'I carabinieri', fonte: 'Verbale del 13 marzo 1864, riportato da altri', tono: 'neutro', etichetta: 'documentato',
            testo: ['Scrivono di aver visto da lontano «una quindicina di individui, metà a cavallo ed il resto a piedi», e di non aver capito subito se fossero briganti o Guardia nazionale. Poi «si ordinò l\'assalto».'] },
          { chi: 'Crocco, in un altro manoscritto', fonte: 'In F. Cascella, Il brigantaggio, 1907', tono: 'indulgente', etichetta: 'controverso',
            testo: ['Qui Ninco Nanco non alza le mani. Lo tradisce Nicola Carciuso, pagato da un signore. Lui gli taglia la testa e poi si spara. Crocco scrive che arrivò con cinquanta uomini a «un scarso miglia», e che i soldati gli chiusero la strada. Lo dice solo lui.'] },
          { chi: 'Crocco, nel suo libro', fonte: 'Autobiografia, 1903', tono: 'indulgente', etichetta: 'controverso',
            testo: ['«Ninco-Nanco, Masiello, Rocco Serra, Grippo, La Rocca sono morti». Come, per Ninco Nanco, non lo dice.'] },
          { chi: 'Il vecchio, al signore col quaderno', tono: 'indulgente', etichetta: 'inventato',
            testo: [
              { se: { scelto: ['c8_perche', 'non_cero'] }, testo: 'Dice che non c\'era. Che altrove ha scritto un\'altra cosa, non lo dice.' },
              { se: { scelto: ['c8_perche', 'miglio'] }, testo: 'Dice che arrivò a un miglio. L\'aveva già scritto. Un altro che l\'abbia visto, in queste carte, non c\'è.' },
              { se: { scelto: ['c8_perche', 'tacere'] }, testo: 'Dice che fu per farlo tacere. Chi glielo abbia detto non se lo ricorda.' }
            ] }
        ],
        sblocca: ['c8_arch_taglia', 'c8_arch_ninco', 'c8_arch_ninco_foto'], prossimo: 'c8_mappa'
      },

      // ------------------------- episodio che esiste solo se l'ombra ce lo porta
      c8_miglio: {
        tipo: 'scelta', luogo: 'Verso contrada Frusci', anno: 'marzo 1864', titolo: 'Un miglio',
        testo: [
          { se: { non: { scelto: ['c8_perche', 'miglio'] } }, testo: 'Al signore ho detto dov\'ero. Ma la notte, qui dentro, la strada di Frusci la faccio lo stesso, e ogni volta arrivo più vicino.' },
          'Sellammo in cinquanta e corremmo tutta la notte. Nessuno parlava. Io stavo davanti, e il cavallo non sudava nemmeno.',
          { se: { qualita: ['banda', '>=', 9] }, testo: 'Li avevo chiamati una volta sola. Quando mi voltai erano già in sella tutti.' },
          { se: { non: { qualita: ['banda', '>=', 9] } }, testo: 'Il signore torna indietro di due pagine. «Ne aveva ancora cinquanta, a marzo?» Erano cinquanta, gli dico. Qualcuno, in fondo alla fila, la faccia non ce l\'ha.' },
          'A giorno vedemmo il fumo. Mancava un miglio, anche meno. In mezzo c\'erano i soldati di Lagopesole.'
        ],
        opzioni: [
          { id: 'carico', etichetta: '«Addosso!»',
            testo: ['Gli andammo addosso gridando, e quelli si aprirono come l\'acqua. Poi si richiusero. Il fumo era sempre là, a un miglio. Ci ho corso quarant\'anni, e sta sempre a un miglio.'],
            effetti: [{ qualita: ['paura', 1] }, { memoria: 'La carica verso Frusci. Il fumo non si avvicinava.' }] },
          { id: 'giro', etichetta: '«Tornate indietro. È tardi.»',
            testo: ['Contai i soldati, contai i miei, e girai il cavallo. Li riportai indietro tutti e cinquanta. Almeno qui, che comando io, non ne perdo nessuno.'],
            effetti: [{ qualita: ['testa', 1] }, { memoria: 'Verso Frusci girai il cavallo.' }] }
        ],
        prossimo: 'c8_carte_miglio'
      },

      c8_carte_miglio: {
        tipo: 'carte', titolo: 'Dove stavano i cinquanta', anno: '1864', immagine: vignetta('carte'),
        voci: [
          { chi: 'Crocco, in un altro manoscritto', fonte: 'In F. Cascella, Il brigantaggio, 1907', tono: 'indulgente', etichetta: 'controverso',
            testo: ['Racconta la corsa, i cinquanta e i soldati che lo tagliano fuori. Mette la morte al 14 marzo, un giorno dopo.'] },
          { chi: 'Questa partita', tono: 'neutro', etichetta: 'inventato',
            testo: [
              { se: { scelto: ['c8_miglio', 'carico'] }, testo: 'Nel racconto del vecchio i soldati si aprono davanti a lui.' },
              { se: { scelto: ['c8_miglio', 'giro'] }, testo: 'Nel racconto del vecchio è lui a decidere di tornare indietro.' },
              'Nel racconto che ne fa il Dizionario Biografico, Crocco non compare.'
            ] }
        ],
        prossimo: 'c8_mappa'
      },

      // ------------------------------------------------------ episodio: le scarpe
      c8_soldato: {
        tipo: 'scelta', luogo: 'Toppo de Cillis', anno: '2 giugno 1864', titolo: 'Le scarpe',
        testo: [
          'A Melfi era venuto un generale nuovo, Pallavicini. Quelli che prendeva vivi, certe volte, li fucilava dove stavano. Noi trovavamo il posto: un pezzo di terra smossa in mezzo al grano. A Venosa la squadra contro di noi l\'avevano data a un prete, il canonico Briscese. E i soldati si vestivano come noi. A Monte Caruso ammazzarono il mio servo. Aveva addosso i panni miei.',
          'Il due giugno, a Toppo de Cillis, l\'agguato lo fecero i nostri. Morì un tenente, si chiamava Bollani. Quando arrivai io avevano già smesso di sparare.',
          'Un soldato era rimasto seduto contro un muretto, con le mani su una gamba. Avrà avuto vent\'anni. Parlava come parlano al nord. Capivo solo *mamma*.',
          'Uno dei miei, a cui avevano fucilato il fratello, aveva il coltello in mano, e non guardava il soldato. Guardava me. «Ha le scarpe buone», disse Eustachio.'
        ],
        opzioni: [
          { id: 'acqua', etichetta: '«Dategli da bere e lasciatelo stare.»',
            testo: ['Gli detti la borraccia mia. Beveva tenendola con due mani, come i bambini. Quello del coltello sputò per terra, e per una settimana non mangiò vicino a me. Se i suoi l\'hanno trovato in tempo non l\'ho mai saputo.'],
            effetti: [{ qualita: ['cuore', 1] }, { memoria: 'Un soldato che beve dalla mia borraccia.' }] },
          { id: 'scarpe', etichetta: '«Levategli le scarpe, e andiamo.»',
            testo: [
              'Gliele levò Eustachio, una alla volta, più piano che poteva. Lui strillò lo stesso. Lo lasciammo contro il muretto, coi piedi bianchi.',
              { se: POTITO_CON_NOI, testo: 'Le scarpe andarono a Potito. «Adesso da lontano pare che sono un soldato», disse. Non rise nessuno.' },
              { se: { non: POTITO_CON_NOI }, testo: 'Le scarpe non le volle nessuno. Egidio le legò alla sella, e ci stettero finché non si ruppe il laccio.' }
            ],
            effetti: [{ qualita: ['banda', 1] }, { memoria: 'I piedi bianchi di quel soldato.' }] },
          { id: 'voi', etichetta: '«Fate voi.»',
            testo: [
              'Mi girai e andai verso i cavalli. Si fece presto. Sentii *mamma* un\'altra volta. Egidio parlava al mio cavallo a voce alta, per coprire il resto.',
              'Se mi chiedono se ho dato l\'ordine, dico di no. Ho detto: fate voi.'
            ],
            effetti: [{ qualita: ['cuore', -1] }, { flag: 'c8_fate_voi' }, { memoria: '«Fate voi», dissi, e andai verso i cavalli.' }] },
          { id: 'guardo', etichetta: 'Non dico niente. Guardo quello col coltello', se: { qualita: ['paura', '>=', 9] },
            testo: ['Il coltello tornò in tasca. Non ci fu bisogno di altro. Il soldato, però, guardava me, e si era messo le mani sulla faccia.'],
            effetti: [{ memoria: 'Il soldato aveva più paura di me che del coltello.' }] }
        ],
        prossimo: 'c8_carte_soldato'
      },

      c8_carte_soldato: {
        tipo: 'carte', titolo: 'Toppo de Cillis', anno: 'giugno 1864', immagine: vignetta('carte'),
        voci: [
          { chi: 'Basilide Del Zio, medico dei distaccamenti militari', fonte: 'Il brigante Crocco e la sua autobiografia, 1903', tono: 'accusatorio', etichetta: 'documentato',
            testo: ['Il tenente Bollani fu preso vivo e ucciso a colpi di stile. Le vittime furono diciotto, e il capo, scrive, era Crocco. Racconta anche di briganti presi vivi che, sotto Pallavicini, furono fucilati e sepolti dove li avevano presi.'] },
          { chi: 'Questa partita', tono: 'neutro', etichetta: 'inventato',
            testo: [
              { se: { flag: 'c8_fate_voi' }, testo: 'Il soldato ferito lo uccisero gli uomini di Carmine. Lui aveva detto: «Fate voi». È un personaggio nostro.' },
              { se: { non: { flag: 'c8_fate_voi' } }, testo: 'Il soldato ferito, che Carmine lasciò vivo, è un personaggio nostro. I diciotto di Del Zio no.' }
            ] }
        ],
        sblocca: ['c8_arch_pallavicini'], prossimo: 'c8_mappa'
      },

      // ------------------------------------------------------ episodio: l'Ofanto
      c8_pecore: {
        tipo: 'scelta', luogo: 'Verso l\'Ofanto', anno: 'luglio 1864', titolo: 'Sessantadue',
        testo: [
          'A luglio stemmo due giorni senza mangiare. Le masserie erano chiuse. In una valle trovammo delle pecore, e con le pecore un ragazzo. Dodici anni, scalzo.',
          '«Quante sono?» «Sessantadue», disse, senza bisogno di contarle. «Se ne manca una la pago io. E se dico che ve l\'ho data, mi portano via.»',
          { se: { fatto: ['notte', 'obbedito'] }, testo: 'Io a quell\'età ne guardavo novanta, e per riportarle tutte una notte non avevo chiuso occhio.' },
          { se: { fatto: ['notte', 'a_modo_tuo'] }, testo: 'Io a quell\'età ne guardavo novanta. Una mattina erano ottantanove, e mi ricordo la faccia del massaro.' },
          { se: { fatto: ['notte', 'disobbedito'] }, testo: 'Io a quell\'età un agnello del massaro me l\'ero mangiato. Al ragazzo non lo dissi.' },
          'Dietro di me si sentiva uno che inghiottiva a vuoto. I miei guardavano le pecore, il ragazzo guardava me.'
        ],
        opzioni: [
          { id: 'prendo', etichetta: 'Ne prendiamo due',
            testo: ['Le scelsi io, magre. Lui non pianse. Ricominciò a contare da capo, a voce bassa, come se il numero potesse tornare.'],
            effetti: [{ memoria: 'Il ragazzo che ricomincia a contare.' }] },
          { id: 'lascio', etichetta: '«Andiamo via.»',
            testo: [
              { se: { qualita: ['banda', '>=', 9] }, testo: 'Mi vennero dietro. La sera masticammo grano crudo, tutti, e nessuno disse niente.' },
              { se: { non: { qualita: ['banda', '>=', 9] } }, testo: 'Mi vennero dietro, ma piano. La sera masticammo grano crudo. Poi sentii odore di carne arrostita: in due erano tornati indietro. Non chiesi a quanto era rimasto, il ragazzo.' }
            ],
            effetti: [{ memoria: '«Andiamo via», dissi, e lasciammo le pecore.' }] }
        ],
        prossimo: 'c8_ofanto'
      },

      c8_ofanto: {
        tipo: 'ordine_dato', luogo: 'L\'Ofanto, al ponte di Santa Venere', anno: '25 luglio 1864', titolo: 'Tu, e tu',
        immagine: vignetta('c8_ofanto'),
        effetti: [{ archivio: 'arch_ofanto' }],
        testo: [
          'Il venticinque luglio ci trovarono all\'Ofanto, al ponte di Santa Venere. Com\'è andata, per ordine, non ve lo so dire. C\'era fumo, e cavalli che correvano senza nessuno sopra. Ci ritrovammo sotto l\'argine, dove l\'acqua era bassa.',
          { se: POTITO_CON_NOI, testo: 'Potito era già passato. Gridava dall\'altra riva di fare presto.' },
          'Egidio aveva una palla in una gamba. Stava seduto contro un salice e non chiedeva niente. I cavalli erano scappati lungo la riva. Poi qualcuno doveva tenere fermi i soldati, finché gli altri passavano.',
          '«Tu fai…», dissi, e mi voltai per dire anche: e tu, e tu. C\'era solo Eustachio. Uno che, se gli dicevi di stare in un posto, ci stava finché non lo chiamavi.'
        ],
        persone: ['c8_eustachio', 'io'],
        compiti: [
          { id: 'egidio', etichetta: 'portare Egidio di là', frase: 'ti prendi Egidio e lo porti di là', frase_io: 'mi prendo Egidio e lo porto di là', unico: true },
          { id: 'riva', etichetta: 'tenere fermi i soldati', frase: 'resti qui e li tieni fermi col fucile', frase_io: 'resto qui e li tengo fermi col fucile', unico: true },
          { id: 'cavalli', etichetta: 'riprendere i cavalli', frase: 'vai a riprendere i cavalli', frase_io: 'vado a riprendere i cavalli', unico: true }
        ],
        modi: [
          { id: 'via', etichetta: 'poi venire via', frase: 'e appena puoi vieni via' }
        ],
        repliche: {
          c8_eustachio: {
            egidio: '«Pesa meno di un sacco.» E se lo carica.',
            riva: 'Si stende dietro il salice e mette in fila le cartucce. Sono sei.',
            cavalli: '«Se corro, scappano.» E va, piano.'
          }
        },
        esiti: [
          // Banda alta: qualcuno torna indietro, e copre ciò che l'ordine aveva dimenticato.
          { se: { tutti: [{ qualita: ['banda', '>=', 9] }, { uno: [
              { tutti: [{ assegna: { c8_eustachio: 'riva' } }, { non: { modo: { c8_eustachio: 'via' } } }] },
              { non: { uno: [{ assegna: { c8_eustachio: 'egidio' } }, { assegna: { io: 'egidio' } }] } }
            ] }] },
            testo: [
              { se: { assegna: { c8_eustachio: 'riva' } }, testo: 'Eustachio sparava senza fretta. Quando venirne via non gliel\'avevo detto.' },
              { se: { assegna: { c8_eustachio: 'cavalli' } }, testo: 'Eustachio riprese quattro cavalli e li portò di là. Io sparavo. Di Egidio non avevo detto niente a nessuno.' },
              'Poi due dei miei, che erano già in salvo, rientrarono in acqua. Non li avevo chiamati. Uno si mise a sparare, l\'altro si caricò Egidio, e passammo tutti.',
              '«Come si chiamavano?», chiede il signore. Me lo ricordo come se fosse adesso, che tornarono. I nomi no.'
            ],
            effetti: [{ flag: 'c8_tornati' }, { memoria: 'Due che tornano indietro nell\'acqua, senza che li chiami.' }] },
          { se: { tutti: [{ assegna: { c8_eustachio: 'riva', io: 'egidio' } }, { non: { modo: { c8_eustachio: 'via' } } }] },
            testo: [
              'Portai Egidio di là sulle spalle, con l\'acqua alla cintola. Dietro sentivo il fucile di Eustachio. Un colpo, poi un altro, senza fretta.',
              'Dall\'altra riva gli feci segno. Non guardava. Gli avevo detto di restare, e restava. Quando venirne via non gliel\'avevo detto.',
              'Contai i colpi. Dopo il sesto aspettai il settimo.'
            ],
            effetti: [{ qualita: ['banda', -1] }, { flag: 'c8_eustachio_perso' }, { memoria: 'I colpi di Eustachio. Ne aspettavo un settimo.' }] },
          { se: { tutti: [{ assegna: { c8_eustachio: 'riva', io: 'cavalli' } }, { non: { modo: { c8_eustachio: 'via' } } }] },
            testo: [
              'Ne ripresi quattro e li feci passare più a valle. Dietro sentivo il fucile di Eustachio, senza fretta.',
              'Quando mi voltai, Egidio era ancora contro il salice. Di lui non avevo detto niente a nessuno. Eustachio gli si era messo davanti.',
              'Contai i colpi. Dopo il sesto aspettai il settimo.'
            ],
            effetti: [{ qualita: ['banda', -1] }, { flag: 'c8_eustachio_perso' }, { flag: 'c8_egidio_perso' }, { memoria: 'I colpi di Eustachio. Ne aspettavo un settimo.' }] },
          { se: { assegna: { c8_eustachio: 'riva', io: 'egidio' } },
            testo: [
              'Portai Egidio di là sulle spalle, con l\'acqua alla cintola. Eustachio sparò tutte e sei le cartucce, senza fretta. Poi venne via, come gli avevo detto, coi soldati già sulla riva.',
              'Di cavalli ne trovammo due. «A piedi ci sono venuto, nel bosco», disse Eustachio, e si strizzò il cappello.',
              'Eravamo di là tutti e tre. Non mi pareva possibile.'
            ],
            effetti: [{ qualita: ['banda', 1] }, { legame: ['c8_eustachio', 1] }, { memoria: 'Di là dal fiume, tutti e tre.' }] },
          { se: { assegna: { c8_eustachio: 'riva', io: 'cavalli' } },
            testo: [
              'Ripresi quattro cavalli e li feci passare più a valle. Eustachio sparò tutte e sei le cartucce e poi venne via, come gli avevo detto.',
              'Passò davanti a Egidio e si fermò. «Appena puoi», gli avevo detto, e di lui non avevo parlato. Guardò me, dall\'altra parte dell\'acqua. Io non feci nessun segno.',
              'Gli lasciò il fucile, scarico, e il cappello per il sole.'
            ],
            effetti: [{ qualita: ['banda', -1] }, { flag: 'c8_egidio_perso' }, { legame: ['c8_eustachio', -2] }, { memoria: 'Eustachio che lascia a Egidio il cappello.' }] },
          { se: { assegna: { c8_eustachio: 'egidio', io: 'riva' } },
            testo: [
              'Eustachio se lo mise sulla schiena come un sacco di carbone ed entrò in acqua. Io restai dietro il salice col fucile. Di solito l\'ultimo era un altro.',
              'Sparavo e mi voltavo a guardare dov\'erano. Quando toccarono la riva contai fino a sette, non so perché, e mi buttai.',
              { se: { tutti: [{ ordinato: ['fiume', 'io', 'acqua'] }, { ordinato: ['fiume', 'rocco', 'corda'] }, { legame: ['rocco', '<', 0] }] }, testo: 'Anzi lo so, perché. In quel fiume, da ragazzo, a sette Rocco aveva tirato la corda.' },
              'Cavalli ne trovammo due. Noi c\'eravamo tutti e tre.'
            ],
            effetti: [{ qualita: ['banda', 1] }, { legame: ['c8_eustachio', 1] }, { memoria: 'Ho contato fino a sette, e mi sono buttato.' }] },
          { se: { assegna: { c8_eustachio: 'egidio', io: 'cavalli' } },
            testo: [
              'Ne avevo già ripresi tre, quando sentii i colpi. I soldati erano arrivati all\'argine, e a tenerli fermi non c\'era nessuno. Sparavano a quei due in mezzo all\'acqua.',
              'Eustachio arrivò di là. Egidio, sulla schiena, l\'aveva riparato lui.',
              'Lo posò sull\'erba e gli mise a posto la gamba, come se gli facesse ancora male.'
            ],
            effetti: [{ qualita: ['banda', -1] }, { flag: 'c8_egidio_perso' }, { memoria: 'Egidio sulla schiena di Eustachio, in mezzo al fiume.' }] },
          { se: { assegna: { c8_eustachio: 'cavalli', io: 'egidio' } },
            testo: [
              'Passai con Egidio sulle spalle e la schiena girata ai fucili. A tenerli fermi non c\'era nessuno. Ci spararono, e sbagliarono. Fu fortuna e basta.',
              'Eustachio i cavalli li chiamò piano, uno per uno. Ne vennero quattro.',
              '«Ora mi puoi posare», disse Egidio. Eravamo di là da un pezzo, e io continuavo a camminare.'
            ],
            effetti: [{ qualita: ['banda', 1] }, { legame: ['c8_egidio', 1] }, { memoria: '«Ora mi puoi posare», disse Egidio.' }] },
          { testo: [
              'Tenni fermi i soldati finché ebbi cartucce. Eustachio portò di là quattro cavalli e mi fece segno. Mi buttai.',
              'In mezzo all\'acqua mi voltai. Egidio era ancora contro il salice, a dieci passi da dove avevo sparato fino a un momento prima. Di lui non avevo detto niente a nessuno.',
              'Alzò una mano, come si fa con chi parte.'
            ],
            effetti: [{ qualita: ['banda', -1] }, { flag: 'c8_egidio_perso' }, { memoria: 'Egidio contro il salice, con la mano alzata.' }] }
        ],
        prossimo: 'c8_carte_ofanto'
      },

      c8_carte_ofanto: {
        tipo: 'carte', titolo: 'Chi passò il fiume', anno: '25 luglio 1864', immagine: vignetta('carte'),
        voci: [
          { chi: 'Basilide Del Zio, medico dei distaccamenti militari', fonte: 'Il brigante Crocco e la sua autobiografia, 1903', tono: 'accusatorio', etichetta: 'documentato',
            testo: ['Mette la battaglia dell\'Ofanto al 25 luglio, due giorni prima della sorpresa nel bosco Cisterna.'] },
          { chi: 'Carmine Pinto, storico', fonte: 'C. Pinto, Il brigante e il generale, 2022', tono: 'neutro', etichetta: 'controverso',
            testo: ['La mette al 28 luglio, e avverte che su quei giorni le notizie sono confuse.'] },
          { chi: 'Questa partita', tono: 'neutro', etichetta: 'inventato',
            testo: [
              { se: { tutti: [{ flag: 'c8_eustachio_perso' }, { flag: 'c8_egidio_perso' }] }, testo: 'Restarono Eustachio, a cui nessuno aveva detto quando venire via, ed Egidio, di cui nessuno aveva detto niente.' },
              { se: { tutti: [{ flag: 'c8_eustachio_perso' }, { non: { flag: 'c8_egidio_perso' } }] }, testo: 'Restò Eustachio. Gli era stato detto di sparare, non quando smettere.' },
              { se: { tutti: [{ flag: 'c8_egidio_perso' }, { non: { flag: 'c8_eustachio_perso' } }] }, testo: 'Si perse Egidio, che non poteva camminare.' },
              { se: { flag: 'c8_tornati' }, testo: 'Il vecchio racconta di due uomini tornati indietro. Nelle carte che abbiamo letto non ci sono.' },
              { se: { non: { uno: [{ flag: 'c8_eustachio_perso' }, { flag: 'c8_egidio_perso' }] } }, testo: 'Eustachio ed Egidio passarono tutti e due. Sono personaggi nostri. La battaglia fu persa lo stesso.' },
              { se: { scelto: ['c8_pecore', 'prendo'] }, testo: 'Qualche giorno prima un ragazzo, inventato anche lui, aveva dovuto spiegare a un padrone perché le pecore erano sessanta.' },
              { se: { scelto: ['c8_pecore', 'lascio'] }, testo: 'Il ragazzo delle pecore, inventato anche lui, Carmine dice di averlo lasciato stare.' }
            ] }
        ],
        prossimo: 'c8_mappa'
      },

      // ------------------------------------------------ episodio: bosco Cisterna
      c8_guardia: {
        tipo: 'scelta', luogo: 'Bosco Cisterna', anno: '26 luglio 1864, notte', titolo: 'Chi resta sveglio',
        testo: [
          'A giugno era toccato a Pio Masiello, capobanda come me: lo trovammo tutto coltellate, e io dissi Caruso. Poi a Malacarne. Eravamo stati più di duemila. Un giorno ci contai per bene: centosedici, e tutti con qualche ferita addosso.',
          { se: { non: { episodio: 'c8_ep_ofanto' } }, testo: 'Poi i soldati ci ruppero all\'Ofanto, e dopo il fiume smisi di contare.' },
          'La notte del ventisei luglio eravamo nel bosco Cisterna, una ventina, forse meno. Fuoco non se ne poteva fare, e ci si riconosceva dalla tosse.',
          { se: { flag: 'c8_eustachio_perso' }, testo: 'Il sacco di Eustachio l\'avevo portato via io. Dentro c\'era una camicia pulita, piegata.' },
          { se: { flag: 'c8_egidio_perso' }, testo: 'Il mio cavallo non voleva stare fermo. Di solito, la sera, ci parlava Egidio.' },
          'Restava da dire chi faceva la guardia. Lo dicevo ogni sera, da anni. Mi veniva da solo.'
        ],
        opzioni: [
          { id: 'ninco', etichetta: '«Ninco, tu fai la guardia.»',
            testo: ['Lo dissi forte. Non rispose nessuno. Erano quattro mesi che non rispondeva. Uno, che non mi ricordo chi era, si alzò, prese il fucile e ci andò lui.'],
            effetti: [{ qualita: ['testa', -1] }, { memoria: '«Ninco, tu fai la guardia.» Era morto da quattro mesi.' }] },
          { id: 'io', etichetta: 'Non chiamo nessuno. Resto sveglio io',
            testo: ['Avevo tre nomi in bocca, ed erano tre morti. Mi misi io, col fucile sulle ginocchia. Erano due notti che non dormivo. Verso l\'alba appoggiai la testa a un tronco, un momento solo.'],
            effetti: [{ memoria: 'La guardia l\'ho fatta io, e mi sono addormentato.' }] }
        ],
        prossimo: 'c8_cisterna'
      },

      // La piega: che cosa fece quando vide Caruso.
      c8_cisterna: {
        tipo: 'scelta', luogo: 'Bosco Cisterna', anno: '27 luglio 1864', titolo: 'All\'alba',
        immagine: vignetta('c8_cisterna'),
        testo: [
          'Una volta avevamo più di cento cani. Quella notte non abbaiò nessuno, perché di cani non ce n\'erano più.',
          { se: { scelto: ['c8_guardia', 'io'] }, testo: 'Mi svegliò un ramo rotto. La guardia ero io.' },
          { se: { scelto: ['c8_guardia', 'ninco'] }, testo: 'Quello che faceva la guardia al posto di Ninco non gridò. Non ne ebbe il tempo.' },
          'Erano bersaglieri, e non avevano sbagliato un sentiero. Davanti c\'era Caruso. Lo riconobbi da come camminava. Quella strada l\'avevamo fatta insieme.',
          { se: { flag: 'c8_ordine_caruso' }, testo: 'L\'avevo dato io, l\'ordine: chi lo vede gli spara. Lo vidi io. Avevo il fucile in mano.' },
          { se: { non: { flag: 'c8_ordine_caruso' } }, testo: 'Avevo il fucile in mano.' },
          'Il signore ha smesso di scrivere e aspetta.'
        ],
        opzioni: [
          { id: 'scappo', etichetta: '«Scappai.»',
            testo: [
              'Corsi finché non sentii più sparare. Avevo la faccia graffiata dai rovi e la coperta ancora legata al collo.',
              { se: POTITO_CON_NOI, testo: 'Potito correva davanti a me. Era un pezzo che non cantava più.' }
            ],
            effetti: [{ memoria: 'Caruso davanti ai bersaglieri. Non gli ho sparato.' }] },
          { id: 'sparo', etichetta: '«Gli sparai. Mi vide in faccia, e si buttò a terra.»',
            testo: [
              'Dico anche che mi chiamò per nome. Il signore scrive. Mentre scrive mi guardo le mani, e mi pare di sentire il fucile: era freddo.',
              { se: { flag: 'c7_paura' }, testo: 'A uno che tradiva, io, avevo sempre detto che cosa succedeva. Doveva succedere almeno qui.' },
              'Poi scappai. Quello lo dico in fretta.'
            ],
            effetti: [{ qualita: ['ombra', 1] }, { memoria: 'A Caruso ho sparato. Il fucile era freddo.' }] }
        ],
        prossimo: 'c8_carte_ultime'
      },

      c8_carte_ultime: {
        tipo: 'carte', titolo: 'Quanti erano rimasti', anno: 'estate 1864', immagine: vignetta('carte'),
        intro: ['Tre dei nostri restarono in quel bosco. Uno era quello che aveva fatto… No. Non mi viene.'],
        voci: [
          { chi: 'Carmine Crocco', fonte: 'Autobiografia, 1903', tono: 'indulgente', etichetta: 'controverso',
            testo: ['Scrive che da duemila si ridussero a centosedici, tutti feriti. Degli altri conta ottantasei catturati, sedici fucilati, centoventi che si erano presentati; il resto morti. Sono conti suoi, che non si possono verificare.'] },
          { chi: 'Basilide Del Zio, medico dei distaccamenti militari', fonte: 'Il brigante Crocco e la sua autobiografia, 1903', tono: 'accusatorio', etichetta: 'documentato',
            testo: ['Al 27 luglio mette la sorpresa del bosco Cisterna: Caruso, i bersaglieri, tre morti. Crocco fugge.'] },
          { chi: 'Emilio Pallavicini, generale', fonte: 'Rapporto del 16 agosto 1864, in C. Pinto, Il brigante e il generale, 2022', tono: 'accusatorio', etichetta: 'documentato',
            testo: ['Scrive che Crocco gli ha mandato più lettere promettendo di arrendersi, e in dono un portasigari. Non gli crede. Crocco, nell\'autobiografia, di quelle lettere non parla.'] },
          { chi: 'Questa partita', tono: 'neutro', etichetta: 'inventato',
            testo: [
              { se: PIEGA_CARUSO, testo: 'Il vecchio dice di aver sparato a Caruso. In nessuna delle carte che abbiamo letto c\'è quel colpo.' },
              { se: { non: PIEGA_CARUSO }, testo: 'Il vecchio dice di aver visto Caruso e di essere scappato. Che l\'abbia visto è un\'aggiunta nostra. Che sia scappato lo scrive Del Zio.' }
            ] }
        ],
        sblocca: ['c8_arch_pallavicini', 'c8_arch_ultimi'], prossimo: 'c8_sassano'
      },

      c8_sassano: {
        tipo: 'scelta', luogo: 'Il bosco di Sassano', anno: 'luglio 1864', titolo: 'Un cerchio piccolo',
        testo: [
          'Nel bosco di Sassano ci mettemmo in cerchio. Le prime volte, per farmi sentire da quelli in fondo, dovevo gridare. Adesso parlavo piano.',
          'Io dissi Roma. C\'era il papa, che aveva uno Stato suo, e i soldati italiani non ci entravano. E c\'era Francesco II, il re di Napoli che aveva perso il trono. «Abbiamo combattuto per loro», dissi. «Ci devono qualcosa.»',
          { se: { tutti: [{ episodio: 'c8_ep_ofanto' }, { non: { flag: 'c8_egidio_perso' } }] }, testo: 'Egidio disse che con quella gamba ci faceva solo perdere tempo, e che andava a presentarsi ai soldati. Me lo disse in faccia. «Tanto su quel foglio io non ci sto.»' },
          'I più volevano un\'altra cosa: restare uniti, cercare Caruso e fargli pagare Masiello. Gridavano. Io dissi di no. Alla fine si zittirono e guardarono me.'
        ],
        opzioni: [
          { id: 'tutti', etichetta: '«Si parte tutti. Chi resta, per me è come Caruso.»',
            testo: [
              { se: { qualita: ['paura', '>=', 9] }, testo: 'Si alzarono tutti insieme, prima che finissi. Quella volta la paura la sentii io: non mi guardava nessuno.' },
              { se: { non: { qualita: ['paura', '>=', 9] } }, testo: 'Si alzarono uno alla volta, e andarono a sellare. Uno, piano, disse: «E chi non lo è?».' },
              { se: EUSTACHIO_CON_NOI, testo: 'Eustachio fu l\'ultimo. Lasciò il sacco del carbone appeso a un ramo, come se dovesse ripassare.' },
              'Chi il cavallo non l\'aveva più rimase dov\'era.'
            ],
            effetti: [{ qualita: ['paura', 1] }, { flag: 'c8_tutti' }, { memoria: '«Chi resta è come Caruso.»' }] },
          { id: 'liberi', etichetta: '«Chi vuole tornare a casa ci torni. Non gli sparo.»',
            testo: [
              { se: { scelto: ['c8_posto', 'dica'] }, testo: 'L\'avevo già detto in autunno, e non ci aveva creduto nessuno.' },
              { se: { flag: 'c7_patto' }, testo: 'Il patto era quello, dall\'inizio.' },
              'Ci misero un po\' a crederci. Poi se ne andarono a due a due, camminando all\'indietro.',
              { se: EUSTACHIO_CON_NOI, testo: 'Eustachio mi dette la mano, nera come il primo giorno, si girò e andò. Se a casa ci è arrivato non lo so.' },
              { se: POTITO_CON_NOI, testo: 'Potito fu l\'ultimo. Da lontano si voltò e alzò il braccio, come faceva sempre. Sua madre stava a due giorni di strada.' }
            ],
            effetti: [{ flag: 'c8_liberi' }, { memoria: 'Se ne andavano camminando all\'indietro.' }] },
          { id: 'solo', etichetta: '«Io vado. Chi viene, viene.»', se: { qualita: ['banda', '<=', 3] },
            testo: ['Sellai senza voltarmi. Dietro sentivo che parlavano tra loro, e a me non chiedevano niente. Poi qualche cavallo si mosse. Non era per me: era che da soli avevano più paura.'],
            effetti: [{ memoria: 'Sellai senza voltarmi.' }] },
          { id: 'zitto', etichetta: 'Non dico niente. Prendo la sella', se: { qualita: ['banda', '>=', 9] },
            testo: ['Non ci fu bisogno di dirlo. Le selle si sentivano una dopo l\'altra, nel buio. Fossero stati ancora duemila, sellavano tutti. Quelli col cavallo buono erano undici.'],
            effetti: [{ memoria: 'Le selle, una dopo l\'altra, nel buio.' }] }
        ],
        prossimo: 'c8_mappa'
      },

      // --------------------------------------------------------- episodio: sette
      c8_malati: {
        tipo: 'scelta', luogo: 'Sulla strada di Roma', anno: 'agosto 1864', titolo: 'Sette',
        immagine: vignetta('c8_viaggio'),
        testo: [
          'La sera del ventotto luglio partimmo in dodici. Di giorno stavamo nei boschi, la notte sui tratturi. Lacedonia, Ariano. Poi paesi di cui non sapevo il nome.',
          { se: { tratto: 'tratturi' }, testo: 'Le strade d\'erba, di notte, le conoscevo da quando ero ragazzo. Ma a un certo punto finirono, e si andò a occhio.' },
          'Uno voleva sapere se a Roma il papa si vedeva per la via. Un altro se ci davano una terra. Io dicevo di sì. Dicevo che Francesco II mi conosceva per nome. A forza di dirlo ci facevo conto pure io.',
          'Poi cominciarono ad ammalarsi. Uno, poi tre, alla fine sette. Non stavano più in sella, e l\'acqua non la tenevano.',
          { se: { tutti: [{ flag: 'c8_tutti' }, EUSTACHIO_CON_NOI] }, testo: 'Eustachio fu il terzo. Diceva che era stanchezza.' },
          'Io portavo addosso una borsa di soldi. Quanti erano, a loro non l\'avevo detto. I soldati ci stavano dietro. I sani guardavano la strada. Quelli per terra guardavano me.'
        ],
        opzioni: [
          { id: 'aspetto', etichetta: 'Ci fermiamo e aspettiamo che guariscano',
            testo: ['Aspettammo due notti. Non guarì nessuno. La terza furono loro a dirci di andare. Non tutti: uno ci chiamò per un pezzo.', SETTE_FUCILATI, SETTE_EUSTACHIO],
            effetti: [{ qualita: ['cuore', 1] }, { memoria: 'Uno ci chiamò per un pezzo.' }] },
          { id: 'soldi', etichetta: 'Lascio a tutti dei soldi e dell\'acqua',
            testo: ['Aprii la borsa davanti a loro. Uno fischiò, con la poca voce che aveva. Gliene lasciai un mucchietto per uno, uguali, accanto alla mano. Che ci potessero fare, là in mezzo, non lo chiese nessuno.', SETTE_FUCILATI, SETTE_EUSTACHIO],
            effetti: [{ qualita: ['testa', -1] }, { memoria: 'Sette mucchietti uguali, nell\'erba.' }] },
          { id: 'notte', etichetta: 'Ripartiamo mentre dormono',
            testo: ['Si fece piano. Si portarono i cavalli a mano fino alla strada, per non fare rumore. Uno però era sveglio. Mi guardò passare, e poi chiuse gli occhi.', SETTE_FUCILATI, SETTE_EUSTACHIO],
            effetti: [{ qualita: ['testa', 1] }, { flag: 'c8_malati_lasciati' }, { memoria: 'Uno era sveglio, e chiuse gli occhi.' }] }
        ],
        prossimo: 'c8_mappa'
      },

      // -------------------------------------------------------- episodio: di là
      // La piega: come finì nelle mani dei gendarmi del papa.
      c8_confine: {
        tipo: 'scelta', luogo: 'Portoferraio, il carcere', anno: 'primi anni del Novecento', titolo: 'Come ci entrai',
        testo: [
          'Partimmo in dodici. Alla fine di agosto passammo di là in cinque. Di là era Stato del papa, un altro paese. I soldati italiani si dovevano fermare.',
          { se: { non: { episodio: 'c8_ep_malati' } }, testo: 'Il signore fa il conto sulle dita. «E gli altri sette?» Bevo.' },
          'Maria Giovanna non era con noi. A novembre la presero a Bisaccia, coi Sacchitiello, nel palazzo di un ufficiale della guardia nazionale. Loro stavano nascosti sotto, e sopra si ballava. Io ero già dentro da un pezzo.',
          'Avevo la borsa coi soldi, e la raccomandazione di un signore importante delle parti nostre. Il nome non l\'ho mai detto e non lo dico adesso.',
          '«E poi la presero», dice il signore. Io ci penso. In tanti anni quella porta l\'ho aperta in tutti i modi.'
        ],
        opzioni: [
          { id: 'presentai', etichetta: '«Nessuno mi prese. Mi presentai io.»',
            testo: [
              'Da uno di quei colli mandai la raccomandazione a un diplomatico, uno che trattava le faccende dei re. Mi consigliò di presentarmi al governatore. Ci andai subito, a testa alta.',
              'Sulla porta c\'erano i gendarmi del papa. «Sono Carmine Crocco», dissi. «Ho combattuto per Francesco II.» Mi aspettavo che si togliessero il cappello. Il più vecchio disse: «Lo sappiamo», e mi fece segno di allungare le mani.'
            ],
            effetti: [{ qualita: ['ombra', 1] }, { memoria: '«Lo sappiamo», disse il gendarme.' }] },
          { id: 'presero', etichetta: '«Mi presero.»',
            testo: [
              'Il signore alza la testa: nel libro mio c\'è scritto diverso. I gendarmi del papa erano educati. «Siamo pastori», dissi. «Cerchiamo lavoro.» Il più vecchio guardò la borsa. «Pastori», disse.',
              'Pastore lo ero stato davvero, ma non era il momento di spiegarglielo. «Dove, di preciso?», chiede il signore. Di preciso non me lo ricordo.'
            ],
            effetti: [{ qualita: ['paura', -1] }, { memoria: '«Pastori», dissi. Una volta era vero.' }] },
          { id: 'taccio', etichetta: '«Scrivete che arrivai a Roma. Il resto non importa.»',
            testo: ['Il signore lascia tre righe bianche, e io le guardo. «Importa a lei», dice. Gli chiedo se c\'è altra acqua.'],
            effetti: [{ qualita: ['ombra', 1] }, { memoria: 'Tre righe bianche, tra il confine e la porta.' }] }
        ],
        prossimo: 'c8_carte_roma'
      },

      c8_carte_roma: {
        tipo: 'carte', titolo: 'Che cosa cercava a Roma', anno: '1864', immagine: vignetta('carte'),
        voci: [
          { chi: 'Carmine Crocco', fonte: 'Autobiografia, 1903', tono: 'indulgente', etichetta: 'controverso',
            testo: ['Fa partire «dodici uomini montati sopra superbi cavalli pugliesi», e ne fa arrivare cinque: gli altri sette, malati, li uccisero i soldati. Al governatore, scrive, si presentò da solo. Gli presero 19.800 lire, finite secondo lui nelle tasche «di qualche monsignore».'] },
          { chi: 'Basilide Del Zio, medico dei distaccamenti militari', fonte: 'Il brigante Crocco e la sua autobiografia, 1903', tono: 'accusatorio', etichetta: 'controverso',
            testo: ['Alla partenza ne conta otto. Scrive che Crocco temeva di essere tradito dai suoi, per le ventimila lire, e che sperava nel papa. Il giorno dopo l\'arrivo era già in carcere.'] },
          { chi: 'Il delegato del papa a Frosinone', fonte: 'Rapporto del 28 agosto 1864, in C. Pinto, Il brigante e il generale, 2022', tono: 'neutro', etichetta: 'documentato',
            testo: ['Nella notte Crocco fa svegliare il comandante di Veroli con un biglietto. Aspetta fuori dalle porte con quattro uomini, si presenta come «generale di reazione» e consegna le armi. A Roma lo portano dopo.'] },
          { chi: 'Il giornale La Nazione', fonte: 'Da Roma, 6 settembre 1864, in Del Zio, documento VIII', tono: 'accusatorio', etichetta: 'documentato',
            testo: ['Crocco chiama i gendarmi del papa vicino a Veroli, tratta sul bottino, posa le armi. Lui e i suoi li portano a Roma «più come amici, che come briganti».'] },
          { chi: 'Dizionario Biografico degli Italiani', fonte: 'Voce di L. Agnello, 1985', tono: 'neutro', etichetta: 'documentato',
            testo: ['Il 24 agosto 1864 arriva nello Stato Pontificio con quattro compagni. Lo arrestano, e gli sequestrano una forte somma. Il governo del papa non lo libera, per non irritare l\'Italia, e non gli contesta altri delitti: teme che da un processo venga fuori l\'aiuto dato alle bande.'] },
          { chi: 'Il vecchio, al signore col quaderno', tono: 'indulgente', etichetta: 'inventato',
            testo: [
              { se: { scelto: ['c8_confine', 'presentai'] }, testo: 'Dice che si presentò lui. Il rapporto di Frosinone e il giornale gli danno ragione, ma il posto era Veroli e davanti aveva un comandante di paese, non il governatore di Roma.' },
              { se: { scelto: ['c8_confine', 'presero'] }, testo: 'Dice che lo presero. Il rapporto di Frosinone e il giornale raccontano che si consegnò da solo. Questa volta le carte lo trattano meglio di come si tratta lui.' },
              { se: { scelto: ['c8_confine', 'taccio'] }, testo: 'Non dice come andò. Eppure nell\'autobiografia l\'aveva raccontato.' },
              { se: POTITO_A_ROMA, testo: 'Fra i cinque mette Potito, che è un personaggio nostro.' }
            ] }
        ],
        sblocca: ['c8_arch_roma', 'c8_arch_altri', 'c8_arch_parole'],
        prossimo: 'c8_mappa'
      },

      // ------------------------------------------------------------- finali
      c8_fine_ombra: {
        tipo: 'fine', luogo: 'Nelle carceri del papa', anno: '1864', titolo: 'L\'ombra sul muro',
        capitolo_successivo: 'c9',
        immagine: vignetta('c8_porta'),
        testo: [
          'La prima sera, in cella, il sole mi mise l\'ombra sul muro. Era grande, e aveva il cappello. A me il cappello l\'avevano levato alla porta.',
          { se: PIEGA_NINCO, testo: 'L\'ombra, della fine di Ninco, sapeva tutto quello che non so io.' },
          { se: PIEGA_CARUSO, testo: 'A Caruso, l\'ombra, aveva sparato.' },
          { se: PIEGA_ROMA, testo: 'E alla porta del papa si era presentata a testa alta, e i gendarmi si erano tolti il cappello.' },
          'Il signore mette in fila le carte sue accanto al quaderno. Non dice quale tiene. «E dietro di lei chi c\'era?», chiede. Mi volto. C\'è il muro.',
          'Il re per cui avevo combattuto stava a Roma. Gli feci dire che ero arrivato. Non lo vidi mai.',
          { se: { flag: 'c8_fate_voi' }, testo: DI_LA_DAL_MURO },
          'Poi chiusero la porta. Era di ferro. L\'ombra sparì, e restai io. Il rumore…',
          ECCO
        ]
      },

      c8_fine_saluto: {
        tipo: 'fine', luogo: 'Nelle carceri del papa', anno: '1864', titolo: 'Un braccio alzato',
        capitolo_successivo: 'c9',
        immagine: vignetta('c8_porta'),
        effetti: [{ flag: 'c8_potito_arrivato' }],
        testo: [
          'Ci divisero subito. Potito lo portarono da una parte e me dall\'altra.',
          'In fondo al cortile si voltò e alzò il braccio, come faceva sempre. Teneva alzato anche l\'altro, perché erano legati insieme.',
          { se: { flag: 'c8_malati_lasciati' }, testo: 'Dei sette malati non mi aveva mai chiesto niente.' },
          SOLDI, RE,
          { se: { flag: 'c8_fate_voi' }, testo: DI_LA_DAL_MURO },
          'Mi misero in una stanza con una finestra alta. Erano tre anni che dormivo senza porte.',
          'Poi la chiusero. Era di ferro. Il rumore…',
          ECCO
        ]
      },

      c8_fine_liberi: {
        tipo: 'fine', luogo: 'Nelle carceri del papa', anno: '1864', titolo: 'Quelli tornati a casa',
        capitolo_successivo: 'c9',
        immagine: vignetta('c8_porta'),
        testo: [
          'Mi chiesero i nomi dei miei. Dissi che i miei erano tornati a casa.',
          'Era vero, per qualcuno. Li avevo visti andare via a due a due, camminando all\'indietro. Quanti siano arrivati non lo so, e non l\'ho mai chiesto a chi poteva saperlo.',
          { se: { flag: 'c8_malati_lasciati' }, testo: 'Dei sette lasciati nel bosco non dissi niente. Non me lo chiesero.' },
          SOLDI, RE,
          { se: { flag: 'c8_fate_voi' }, testo: DI_LA_DAL_MURO },
          'Mi misero in una stanza con una finestra alta. Erano tre anni che dormivo senza porte.',
          'Poi la chiusero. Era di ferro. Il rumore…',
          ECCO
        ]
      },

      c8_fine_nomi: {
        tipo: 'fine', luogo: 'Nelle carceri del papa', anno: '1864', titolo: 'Quelli che chiamavo',
        capitolo_successivo: 'c9',
        immagine: vignetta('c8_porta'),
        testo: [
          'La prima sera, in cella, dissi: «Chi fa la guardia?». Mi scappò, a voce alta. Mi rispose un carceriere, da fuori. «La faccio io», disse.',
          { se: { flag: 'c8_eustachio_perso' }, testo: 'Provai a dormire. Contavo, e mi fermavo sempre a sei.' },
          { se: { non: { flag: 'c8_eustachio_perso' } }, testo: 'Provai a dormire. Mi venivano i nomi, uno dietro l\'altro, e poi uno che non mi veniva.' },
          { se: { scelto: ['c8_sassano', 'solo'] }, testo: 'Quelli che mi erano venuti dietro a Roma non mi salutarono, quando ci divisero.' },
          { se: { flag: 'c8_malati_lasciati' }, testo: 'E quello sveglio, nel bosco, che aveva chiuso gli occhi.' },
          SOLDI, RE,
          { se: { flag: 'c8_fate_voi' }, testo: DI_LA_DAL_MURO },
          'Erano tre anni che dormivo senza porte. Quella era di ferro. Quando la chiusero…',
          ECCO
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
