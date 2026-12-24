// Capitolo 5, «L'insurrezione» (aprile 1861). Formato: docs/SPEC.md. Base dei fatti: docs/fonti_c4_c6.md.
(function (root) {
  var B = root.BRIGANTI;

  // Vignette di scena; portoferraio e carte sono del capitolo 1.
  var VIGNETTE = {
    portoferraio: ["Un vecchio detenuto dalla barba bianca scrive a un tavolo in una cella; dalla finestra con le sbarre si vede il mare con una vela.", "Portoferraio, il bagno penale."],
    carte: ["Su un tavolo scuro un manoscritto, un fascicolo legato con lo spago e chiuso da un sigillo, un foglio stracciato, un calamaio con la penna.", "Le carte."],
    c5_cerchio: ["Di notte, in un bosco, uomini seduti in cerchio intorno a un fuoco basso, chi con il fucile sulle ginocchia e chi con la scure; tutti guardano un uomo in piedi, di spalle.", "Il cerchio, nel bosco di Lagopesole."],
    c5_ripacandida: ["Una piazza di paese in salita con una caserma dalla porta chiusa; uomini con scuri e pochi fucili si tengono addossati ai muri, uno a cavallo sta in mezzo.", "Ripacandida, davanti alla caserma."],
    c5_lista: ["In una stanza con le imposte chiuse un signore ben vestito, col fazzoletto in mano, porge un foglio a un uomo armato, in piedi, alla luce di una candela.", "La lista."],
    c5_venosa: ["Le mura e il castello di una città; dai campanili pendono lenzuola bianche, dall'alto delle case qualcuno cala una scala a uomini armati di scuri.", "Venosa, 10 aprile 1861."],
    c5_scarpe: ["Un soldato con la giacca senza bottoni sta in piedi in una sala di pietra; ai piedi, in piena luce, ha un paio di scarpe nuove.", "Le scarpe nuove."],
    c5_melfi: ["Una città in festa sotto il castello: carrozze, preti con bandiere bianche, donne che gettano fiori; su una scala i signori aspettano col cappello in mano un uomo a cavallo.", "L'entrata a Melfi."],
    c5_mucchi: ["Su un tavolo lungo, alla luce di una lucerna, mucchi di monete in fila; mani di uomini appoggiate al bordo, una porta socchiusa sul fondo.", "I mucchi."],
    c5_partenza: ["Una colonna di uomini a cavallo e di muli carichi lascia di notte una città sulla collina, con tutte le finestre spente.", "Via da Melfi, di notte."]
  };
  function vignetta(nome) {
    return { src: "img/vignette/" + nome + ".svg", alt: VIGNETTE[nome][0], didascalia: VIGNETTE[nome][1] };
  }
  function disegno(id, alt) {
    return { src: "img/schede/" + id + ".svg", alt: alt, didascalia: "Disegno d'invenzione" };
  }

  var LEAR = {
    src: "img/epoca/melfi_lear.jpg",
    alt: "Litografia: la città di Melfi con il castello in cima a una collina, ulivi e figure in primo piano.",
    didascalia: "Melfi in una litografia pubblicata nel 1852, nove anni prima di questi fatti.",
    credito: "Edward Lear, Londra, Richard Bentley, 1852. Wikimedia Commons, pubblico dominio."
  };

  var AUTOBIOGRAFIA = "Carmine Crocco, autobiografia, in Eugenio Massa (a cura di), Gli ultimi briganti della Basilicata, Melfi 1903 (letta in trascrizione)";
  var DBI = "Luigi Agnello, «Crocco Donatelli, Carmine», Dizionario Biografico degli Italiani, vol. 31, 1985";
  var DEL_ZIO = "Basilide Del Zio, Il brigante Crocco e la sua autobiografia, Melfi 1903";
  var RIBOLLA = "Intervista a Crocco in R. Ribolla, Voci dall'ergastolo, 1903";
  var DI_GIACOMO = "Salvatore Di Giacomo, Per la storia del brigantaggio nel Napoletano, 1904";
  var DE_SIVO = "Giacinto De Sivo, I Napolitani al cospetto delle nazioni civili, 1861";
  var NITTI = "Francesco Saverio Nitti, Eroi e briganti, 1899";
  var MONNIER = "Marco Monnier, Notizie storiche documentate sul brigantaggio, 1862";
  var CINNELLA = "Ettore Cinnella, Carmine Crocco. Un brigante nella grande storia";
  var PINTO = "Carmine Pinto, Il brigante e il generale, Laterza 2022";
  var MASSARI = "Relazione Massari–Castagnola sul brigantaggio, 1863";
  var RACIOPPI = "Giacomo Racioppi, Storia dei moti di Basilicata e delle provincie contermine nel 1860, Napoli 1867";

  // La sera di Venosa: ciò che Carmine vede. È uguale in tutti gli esiti, perché il resto non lo sa.
  var SERA_DI_VENOSA = [
    { se: { assegna: { c5_savino: "grano" } }, testo: "Al magazzino Savino aprì e disse: «Uno alla volta». Gli passarono sopra. In un'ora non c'era più un chicco, e l'avevano preso i più forti. Me lo venne a dire lui, senza che glielo chiedessi." },
    { se: { assegna: { ninco_nanco: "grano" } }, testo: "Al magazzino Ninco Nanco si sedette su un sacco, davanti alla porta. Si misero in fila da soli. Prendevano la parte loro e lo ringraziavano." },
    { se: { assegna: { c5_arcangelo: "grano" } }, testo: "Al magazzino Arcangelo fece fare la fila come in caserma, gli uomini di qua e le donne di là. Il grano bastò quasi per tutti. Poi lo vidi andare via per i vicoli." },
    { se: { assegna: { io: "grano" } }, testo: "Il grano lo diedi io. Mi baciavano le mani, e io le lasciavo baciare. Quando finì il grano se ne andarono." },
    { se: { assegna: { io: "castello" } }, testo: "Io passai la notte al castello, seduto su uno scalino. Avevo dato la parola e la mantenni: da lì non si mosse nessuno. Nemmeno io." },
    { se: { tutti: [{ assegna: { io: "strade" } }, { qualita: ["paura", ">=", 6] }] }, testo: "Io girai le strade, e dove arrivavo smettevano. Una la tenni pulita fino a mezzanotte, solo passandoci. Venosa di strade ne aveva altre." },
    { se: { tutti: [{ assegna: { io: "strade" } }, { qualita: ["paura", "<", 6] }] }, testo: "Io girai finché ebbi voce. Dove arrivavo smettevano. Dove ero già passato ricominciavano." },
    { se: { assegna: { io: "tavola" } }, testo: "Io mangiai sulla tovaglia. Ogni tanto si sentiva gridare, e il padrone di casa faceva riempire i bicchieri." },
    { se: { fatto: ["c5_lista", "obbedito"] }, testo: "Le case della lista non le toccò nessuno. Avevano la luce accesa, si riconoscevano da quello." },
    { se: { fatto: ["c5_lista", "a_modo_tuo"] }, testo: "Le case della lista non le toccò nessuno, e nemmeno quella che ci avevo messo io." },
    { se: { fatto: ["c5_lista", "disobbedito"] }, testo: "Una delle case della lista la aprirono come le altre. Il foglio ce l'avevo in tasca io." },
    "Le case si svuotavano dieci alla volta. Hanno scritto che Venosa fu saccheggiata. Fu saccheggiata."
  ];

  // Ripacandida: chi stava davanti alle case.
  var DAVANTI_ALLE_CASE = [
    { se: { uno: [{ assegna: { ninco_nanco: "case" } }, { assegna: { c5_arcangelo: "case" } }, { assegna: { c5_savino: "case" } }, { assegna: { io: "case" } }] },
      testo: "La gente, dalle case, stette lontana finché ci fu da guardare la caserma. Dopo no." }
  ];

  // Chi porta la parte dei morti, quando non la porta Arcangelo.
  var PARTE_DEI_MORTI = [
    { se: { assegna: { c5_savino: "morti" } }, testo: "Savino, con la parte dei morti, tornò a giorno fatto. Le famiglie le aveva trovate tutte. Una non gli aveva aperto, e i soldi glieli aveva lasciati sulla soglia." },
    { se: { assegna: { caruso: "morti" } }, testo: "Caruso portò la parte dei morti e tornò in orario. Mi disse quante porte erano. Altro non disse." },
    { se: { assegna: { io: "morti" } }, testo: "La parte dei morti la portai io. Prendevano i soldi, e di sedermi non me lo dissero." },
    { se: { tutti: [{ assegna: { io: "morti" } }, { flag: "c5_sabatino_morto" }] }, testo: "Dalla sorella di Savino, la madre di Sabatino, ci andai per ultima. I soldi li diedi a una vicina." }
  ];

  B.registra({
    capitolo: {
      id: "c5",
      numero: 5,
      titolo: "L'insurrezione",
      periodo: "aprile 1861",
      inizio: "c5_apertura",
      orme: "cavallo"
    },

    // ============================================================== persone
    persone: {
      ninco_nanco: {
        nome: "Ninco Nanco", chiamata: "Ninco", ruolo: "luogotenente", legame_iniziale: 1,
        impressioni: {
          bassa: "Fa quello che dico, ma prima me lo fa ripetere.",
          media: "Sta dove lo metto. E guarda chi mi sta vicino.",
          alta: "La notte si mette a dormire tra me e la strada."
        }
      },
      caruso: {
        nome: "Giuseppe Caruso", chiamata: "Carù", ruolo: "capobanda", legame_iniziale: 0,
        impressioni: {
          bassa: "Con me parla di cavalli e di strade. Del resto no.",
          media: "Risponde a quello che chiedo, e lì si ferma.",
          alta: "Le cose me le dice prima che le chieda. Con gli altri non lo fa."
        }
      },
      c5_arcangelo: {
        nome: "Arcangelo", chiamata: "Arcangelo", ruolo: "soldato del re, sbandato", legame_iniziale: 0,
        impressioni: {
          bassa: "Mi saluta alla militare e guarda da un'altra parte.",
          media: "Mi chiama generale, e non si capisce se scherza.",
          alta: "Mi porta il pane suo, quando lo trova. Come l'ha trovato non lo dice."
        }
      },
      c5_savino: {
        nome: "Savino", chiamata: "Savino", ruolo: "zappatore di Ripacandida", legame_iniziale: 0,
        impressioni: {
          bassa: "Fa quello che gli dico e guarda per terra.",
          media: "Mi crede. Però aspetta di vedere.",
          alta: "Quando parlo io, fa stare zitti gli altri."
        }
      },
      c5_comitato: {
        nome: "Il signore della lista", chiamata: "Signò", ruolo: "galantuomo, amico del re vecchio", legame_iniziale: 0,
        impressioni: {
          bassa: "Mi sorride solo se c'è gente.",
          media: "Mi dà del voi e mi sta a due passi, per via dell'odore.",
          alta: "Mi ha dato la mano. Dopo se l'è pulita, ma me l'ha data."
        }
      }
    },

    // =============================================================== tratti
    tratti: {
      spartire: { nome: "So spartire", descrizione: "Si conta forte, davanti a tutti, e ognuno vede il mucchio dell'altro. Anche il mio." }
    },

    // ============================================================= archivio
    archivio: {
      c5_arch_invenzioni: {
        titolo: "Chi non è mai esistito", etichetta: "inventato",
        testo: [
          "Arcangelo, Savino e suo nipote Sabatino, il calzolaio Eligio con sua figlia, il signore della lista e il messaggero che promette un generale sono personaggi del gioco. Sono nostri anche gli ordini, i rapporti del mattino dopo, i prigionieri contati al castello, la spartizione, il sacchetto di Arcangelo e i contadini che salgono le scale a chiedere la terra.",
          "Ninco Nanco, Giuseppe Caruso e Vincenzo D'Amato sono esistiti, ma le parole e i gesti che hanno in queste scene li abbiamo scritti noi. Che Ninco Nanco abbia lasciato andare un prigioniero perché gridava non è in nessuna carta.",
          "Bernardo, Oronzo e Ilario, del capitolo prima, sono inventati, e che finiscano con altre squadre lo diciamo noi. Michele Di Biase è vero: Crocco lo nomina ancora tra i suoi a cavallo nell'agosto del 1861. Secondo Pinto fu fucilato all'inizio di gennaio del 1862. D'Amato si chiamava in realtà Mastronardi, e secondo Pinto fu preso già in aprile.",
          "Una lista di persone da rispettare, a Venosa, c'è invece nell'autobiografia. Chi l'avesse scritta non risulta. Il nome dei Santangelo, aggiunto a voce, è un'invenzione.",
          "Certe scene sono inventate due volte: le fa il vecchio, e noi abbiamo inventato lui che le fa. Crocco che corre a salvare il medico di Venosa, che prende Melfi da solo, che combatte a piedi a Barile, che si vede salire la scala più alto di com'era: nessuna fonte che abbiamo letto lo racconta. Melfi era insorta tre giorni prima che lui arrivasse, e il giorno di Barile lui scriveva da Melfi.",
          "Sono nostri anche il velluto largo di spalle, il foglio che i signori non firmano e la minaccia alla partenza. La divisa di velluto verde invece è in Monnier."
        ],
        fonti: [AUTOBIOGRAFIA, CINNELLA + ", cap. IV", PINTO + ", capp. II–III"]
      },
      c5_arch_forze: {
        titolo: "Quanti erano", etichetta: "controverso",
        immagine: {
          src: "img/epoca/carta_basilicata_1868.jpg",
          alt: "Antica carta della provincia di Basilicata con rilievi, fiumi, paesi e confini colorati.",
          didascalia: "La Basilicata su una carta stampata circa sette anni dopo.",
          credito: "Atlante Vallardi, circa 1868. Beinecke Library / Wikimedia Commons, pubblico dominio."
        },
        testo: [
          "Tra i quattrocento e i cinquecento il 7 aprile, secondo le carte. Per Venosa, tre giorni dopo, un rapporto del 15 aprile parla di oltre settecento uomini, trecento dei quali col fucile; Monnier ne conta circa seicento, con centosessanta fucili. Gli altri avevano scuri e roncole.",
          "Venivano da Avigliano, Ripacandida, Ginestra, Barile, Rionero. Al processo Crocco disse che di briganti antichi, in mezzo a loro, ce n'erano tre: lui e due compagni.",
          "Quanti ne ebbe in tutto dipende da chi conta, e da quando. Crocco, nel libro, ne conta 1541 in agosto, circa mille a fine estate, 2180 a dicembre; a chi lo intervistò in carcere disse «Duemila e settecento». Salvatore Di Giacomo, nel 1904, gli dà «un piccolo esercito di 700 uomini», e con quelli lo fa entrare a Melfi. Per l'aprile Crocco non dà cifre.",
          "In undici giorni passarono per Ripacandida, Venosa, Lavello e Melfi: tutti paesi della parte alta di questa carta."
        ],
        fonti: [DEL_ZIO + ", pp. 126–130", MONNIER, DBI, AUTOBIOGRAFIA, RIBOLLA, DI_GIACOMO]
      },
      c5_arch_boschi: {
        titolo: "Il bosco", etichetta: "documentato",
        immagine: {
          src: "img/epoca/monticchio_stampa_1877.jpg",
          alt: "Incisione ottocentesca dei laghi di Monticchio tra boschi e rupi, con due figure su un sentiero.",
          didascalia: "I laghi di Monticchio in una stampa del 1877.",
          credito: "Edmund Kanoldt, in J. Gourdault, L'Italie, Hachette, 1877. Wikimedia Commons, pubblico dominio."
        },
        testo: [
          "Le bande avevano la loro base nei boschi di Lagopesole e di Monticchio, sul Vulture. Da lì si muovevano soprattutto di notte.",
          "La stampa è di sedici anni dopo e mostra Monticchio, non Lagopesole. Dà un'idea del bosco, non del posto dove questo capitolo comincia."
        ],
        fonti: [AUTOBIOGRAFIA, MONNIER, DEL_ZIO]
      },
      c5_arch_sbandati: {
        titolo: "I soldati richiamati", etichetta: "documentato",
        testo: [
          "Caduto il re, i soldati borbonici tornarono a casa: li chiamavano sbandati. Il governo nuovo li richiamò alle armi con i decreti del 20 dicembre 1860 e del 24 aprile 1861. Del Zio riporta che su 2697 richiamati, al primo giugno, se n'erano presentati 687. È lo stesso numero di richiamati che Pinto dà per la Basilicata: entro l'estate, scrive, se ne presentarono 1303. Anche Del Zio, sommando i presentati fino ad agosto, arriva a poco meno di 1300.",
          "La commissione parlamentare, nel 1863, mise questo richiamo, fatto male, tra le cause che aggravarono tutto. Tra i primi briganti contava evasi, disertori, renitenti, sbandati e miserabili.",
          "Nel marzo del 1849 Crocco era partito soldato per il re vecchio."
        ],
        fonti: [DEL_ZIO + ", pp. 134–137", MASSARI, DBI, PINTO + ", «L'esercito dei briganti»"]
      },
      c5_arch_terra: {
        titolo: "La terra promessa", etichetta: "controverso",
        testo: [
          "Che avesse promesso ai contadini i feudi dei padroni lo scrive Crocco stesso. Ai pastori prometteva le greggi, ai signori decaduti le ricchezze di una volta: a ciascuno la cosa sua.",
          "Le terre erano già state invase nel 1848: quelle dei comuni, in tutta la Basilicata, scrive Racioppi; nel Vulture, secondo Pinto, anche le tenute dei Fortunato. Nel dicembre del 1860 il governatore Gemelli avvertiva che la divisione delle terre dei comuni era la questione più urgente, e la più pericolosa. Per l'aprile del 1861, in questa zona, non abbiamo trovato carte su una lite precisa per i terreni. La scena di Melfi, con i contadini che chiedono da dove si comincia, è del gioco.",
          "Monnier racconta un'altra promessa: sei carlini al giorno, più il bottino. E una voce, sparsa da alcuni preti: i Borbone erano sbarcati, con gli austriaci. Non era vero.",
          "Anche chi scriveva allora, o poco dopo, sentiva cose diverse. Giacinto De Sivo, borbonico, alla fine del 1861 parla a nome degli insorti: «Dicono che combattiamo per rapire. Rapire a' Piemontesi che non han nulla, e tutto ci han rapito?» Francesco Saverio Nitti, nato a Melfi, nel 1899 mette la politica dopo la miseria: il popolo, scrive, credeva amico il re cacciato, ma «odiava sopra tutto i ricchi, e riteneva che il nuovo regime fosse tutto a loro benefizio». Crocco dà torto a De Sivo: quel re lo aborriva, e a Ripacandida lasciò saccheggiare, scrive, perché il bottino gli portava altri uomini.",
          "Gli storici non pesano la terra allo stesso modo. Cinnella mette le terre promesse e non divise tra le cause della rivolta, ma chiama sciocca la leggenda di un Crocco campione dei poveri. Per Pinto non fu una rivolta sociale: a organizzare tutto furono i notabili fedeli ai Borbone, e i poveri li seguirono."
        ],
        fonti: [AUTOBIOGRAFIA, MONNIER, RACIOPPI + ", p. 13", CINNELLA + ", capp. V–VI", PINTO + ", «Il generale dei briganti»", DE_SIVO, NITTI]
      },
      c5_arch_ninco: {
        titolo: "Il nome di Ninco Nanco", etichetta: "documentato",
        testo: [
          "Si chiamava Giuseppe Nicola Summa. Nell'aprile del 1861 le carte lo danno maggiore a Venosa: i gradi, in quei giorni, si distribuivano presto.",
          "Come Crocco, l'anno prima era stato dall'altra parte: secondo una testimonianza agli atti ebbe cavallo e armi dal governo insurrezionale di Potenza. Cinnella lo dice nato ad Avigliano nel 1833, condannato per omicidio nel 1856 ed evaso da Ponza nell'agosto del 1860. Pinto racconta che si presentò ai garibaldini del suo paese e fu cacciato: tra loro, secondo Crocco, c'erano i parenti di una sua vittima. La relazione Massari, nel 1863, lo fa andare fino a Napoli, da Garibaldi, e tornare indietro per ordine suo. Le armi avute e il rifiuto non si accordano bene.",
          "Era balbuziente. Uno studioso di fine Ottocento, Quirino Bianchi, pensava che il soprannome venisse da lì."
        ],
        fonti: [DEL_ZIO + ", pp. 122–130", MONNIER, CINNELLA + ", cap. V", PINTO + ", «Il mestiere del brigante»", MASSARI]
      },
      c5_arch_caruso: {
        titolo: "Caruso a Melfi", etichetta: "controverso",
        testo: [
          "Che Giuseppe Caruso fosse a Melfi in quei giorni lo scrive Del Zio. Che fosse guardiano lo dice Cinnella: lavorava per i Saraceno, ricchi proprietari di Atella. Che si fosse dato alla macchia proprio in aprile, dopo aver sparato a un milite, si racconta spesso, ma non l'abbiamo verificato su fonti d'epoca: per questo il vecchio lo riporta come una voce.",
          "Sul perché diventò brigante ci sono due versioni. Il capitano Massa, che andò a trovarlo da vecchio, credeva che volesse vendicare gli insulti e le persecuzioni alla sua famiglia. Un'informativa del sindaco di Atella dice che Crocco lo aveva minacciato di morte: per Cinnella è falso.",
          "Dei due storici che abbiamo letto, nessuno lo mette a Melfi. Cinnella lo fa entrare nella banda a maggio; Pinto lo vede comparire tra i capi solo in estate. Era di Atella.",
          "Come entrò in città, e che cosa disse a Crocco, non lo sa nessuno. I cavalli contati sono nostri."
        ],
        fonti: [DEL_ZIO + ", p. 131", CINNELLA + ", cap. VII", PINTO + ", «L'esercito dei briganti»"]
      },
      c5_arch_anastasia: {
        titolo: "Il capitano Anastasia", etichetta: "controverso",
        testo: [
          "Michele Anastasia, capitano della guardia nazionale di Ripacandida, fu ucciso l'8 aprile 1861. Su questo le fonti concordano. Crocco scrive che il capo dei militi cadde morto nel conflitto, ma nelle sue memorie, qui, tace due cose: il nome del capitano, e che l'anno prima era accusato di averlo sequestrato. Del Zio, che fece resistenza e fu ucciso barbaramente.",
          "Per Monnier fu una vendetta privata, e a uccidere fu un uomo di Melfi, un certo Ciccio; la famiglia dovette pagare per riavere il corpo.",
          "Un Michele Anastasia di Ripacandida risulta sequestrato nel luglio del 1860, e di quel sequestro era accusato Crocco. Del Zio non dice se sia lo stesso uomo; per Cinnella e per Pinto lo è. Il capitano aveva denunciato Crocco, e la sua denuncia aveva fatto partire il processo. Pinto scrive che fu un omicidio mirato, il primo di quei giorni.",
          "La caserma fu presa davvero. Gli orti e il modo di prenderla, qui, sono del gioco."
        ],
        fonti: [AUTOBIOGRAFIA, MONNIER, DEL_ZIO + ", pp. 123 e 128", CINNELLA + ", capp. IV–V", PINTO + ", «Il generale dei briganti»"]
      },
      c5_arch_venosa: {
        titolo: "I morti di Venosa", etichetta: "controverso",
        testo: [
          "Francesco Saverio Nitti, un vecchio medico. Giuseppe Antonio Ghiura, contadino. Un ragazzo dei Montrone. Sono i nomi che le fonti riportano; un elenco completo non l'abbiamo trovato. Che siano stati uccisi è sicuro, come e perché no: Del Zio e Monnier lo raccontano in due modi.",
          "Il medico era il nonno dello statista che portò poi lo stesso nome. I figli stavano con l'Italia unita, e Del Zio scrive che la casa fu assalita solo per questo. Uno di loro, Vincenzo, era stato volontario con Garibaldi e, secondo Pinto, guidava la difesa della città.",
          "Anche una risposta passa da un morto all'altro. A chi gli chiedeva di gridare per il re Francesco, il vecchio Nitti rispose *viva Garibaldi*, scrive Pinto. Del Zio la stessa risposta la dà a Ghiura.",
          "Crocco parla di «un attacco incruente». Del Zio e Monnier raccontano invece barricate, spari e una porta ben difesa, finché una parte della gente porse le scale. Il saccheggio durò tre giorni secondo loro; Crocco scrive di essere rimasto dal 10 al 14. Camillo Battista, che fece l'inchiesta quell'anno, racconta anche una messinscena: un soldato trafelato arriva in piazza e annuncia che Francesco II è di nuovo sul trono.",
          "Nelle sue memorie Crocco non nomina né Nitti, né Ghiura, né Montrone. Dalla parte opposta tace anche De Sivo, il borbonico: scrive che «Venosa, la patria d'Orazio, ebbe il fuoco», e lo mette in conto ai piemontesi. Della banda non dice niente.",
          "Monnier aggiunge le case saccheggiate di due canonici, una ragazza sfregiata, e un Romaniello che Crocco avrebbe colpito alle spalle perché chiedeva di tornare a casa. Scrive anche di nove muli partiti con ventimila ducati: di questo parla soltanto lui.",
          "In questo gioco nessun ordine li salva, e nessun ordine li uccide."
        ],
        fonti: [DEL_ZIO + ", pp. 128–130", MONNIER, AUTOBIOGRAFIA, CINNELLA + ", cap. V", PINTO + ", «Il generale dei briganti»", DE_SIVO]
      },
      c5_arch_lavello: {
        titolo: "Lavello, la cassa e il fucilato", etichetta: "controverso",
        testo: [
          "Quello che si sa di Lavello viene in gran parte da Monnier: Pietro Bagnoli ucciso a colpi di pistola, il saccheggio e poi il divieto di rubare, i cinquecento ducati presi dai settemila della cassa comunale, il cassiere Palmieri che fa mettere a verbale la violenza, i ventisette liberali che dovevano essere fucilati e non lo furono.",
          "Crocco, nelle sue memorie, qui tace: né Bagnoli, né la cassa, né i ventisette. A Lavello, scrive, raccolse «quel poco che ci fu dato trovare», e passò oltre.",
          "La cassa la racconta anche Camillo Battista, nel 1861, e Cinnella lo segue. Era la mattina del 15. Il cassiere pregò Crocco di non prendere tutto, perché quei soldi erano per i bisognosi; lui si contentò di cinquecento ducati e firmò il verbale. Cinnella ci vede un capo che, per una volta, volle fare la parte di chi difende i poveri. Il verbale parlava comunque di cassa violata.",
          "Crocco racconta di aver fatto fucilare in pubblico un uomo di Atella che aveva rubato, ma a Melfi, non a Lavello. Monnier racconta di un condannato fucilato con la sola polvere, e lo mette a Lavello. Probabilmente sono due fatti diversi: è il vecchio, nel gioco, a mescolarli."
        ],
        fonti: [MONNIER, AUTOBIOGRAFIA, CINNELLA + ", cap. V"]
      },
      c5_arch_melfi: {
        titolo: "Tre giorni a Melfi", etichetta: "documentato",
        immagine: LEAR,
        testo: [
          "La città insorse il 12 aprile, tre giorni prima che Crocco arrivasse. Il sottoprefetto Decio Lordi era partito con sessantacinque patrioti. A capo del governo, formato il 13, c'era Luigi Aquilecchia, col titolo di prodittatore; Carlo Colabella faceva il sottintendente. Crocco dormì nel palazzo di Aquilecchia. Le date ballano di un giorno: per Pinto la città insorse il 13 e Crocco arrivò il 14; Cinnella e Monnier lo fanno entrare la sera del 15. Crocco non dice il giorno: scrive che il 14 lasciò Venosa per Lavello, e poi si affrettò verso Melfi.",
          "Il lenzuolo fatto bandiera, i ritratti stracciati, l'uniforme di velluto verde, le due carrozze, i preti e Crocco in ginocchio a ringraziare la Vergine sono in Monnier. I fiori, la musica e i signori che lo accolgono sono anche nell'autobiografia, dove Crocco giura «sulla sacra memoria di mia madre, che non esagero, che non mento».",
          "La festa non fu di tutti. Crocco scrive che i nemici furono proscritti, cioè messi al bando, e i loro beni confiscati. Monnier parla di tasse imposte a tutti sotto pena di fucilazione. Scrive però che nella rivolta, prima che Crocco arrivasse, le case derubate furono poche, perché Aquilecchia impedì il saccheggio.",
          "Su Aquilecchia i giudizi sono opposti. Per Del Zio, che era di Melfi, fu costretto. Per Cinnella fu l'animatore politico della rivolta e aprì al popolo i suoi magazzini, ma si sforzò anche di salvare i liberali. Del Zio negò pure la musica, i fiori e i baci. Cinnella ammette che qualche particolare possa essere sbagliato; sulla festa non ha dubbi.",
          "Al processo Crocco parlò di un francese, Langlois, che già allora avrebbe comandato con lui. Il diario del generale Borjes lo fa arrivare solo in autunno. Cinnella pensa che i due si conoscessero già da tempo; Pinto, per aprile, non lo nomina tra i presenti. Del Zio invece lo mette a Melfi, tra i capi che la mattina del 17 dormivano in casa di quel signore. Per questo, qui, non compare."
        ],
        fonti: [MONNIER, DEL_ZIO + ", pp. 130–133", AUTOBIOGRAFIA, DBI, CINNELLA + ", cap. V", PINTO + ", «Il generale dei briganti»"]
      },
      c5_arch_barile: {
        titolo: "Barile, 16 aprile", etichetta: "documentato",
        testo: [
          "Due compagnie del 30° reggimento stavano già a Rionero, con il sottoprefetto Lordi. Da lì, insieme alle guardie nazionali di San Fele, Muro e Bella, attaccarono le bande sulle alture di Barile e alla fine presero il paese. Un luogotenente di Crocco, scrive il Dizionario Biografico, provò a prendere Rionero e non ci riuscì.",
          "I due storici che abbiamo letto raccontano la giornata dalla parte di Rionero: il paese da prendere era quello. Pinto scrive che Crocco ci mandò Romaniello e Mastronardi. Attaccarono dal lato verso Barile e furono respinti; la sera un gruppo provò a entrare e fu annientato. Li aspettavano i soldati del capitano Gennari, i volontari di Giuseppe D'Errico e un ex brigante, Gabriele Bochicchio. Crocco contava sugli amici di dentro, e quelli non si mossero.",
          "Nelle sue memorie Crocco, qui, tace. A Barile, scrive, era entrato giorni prima, subito dopo Ripacandida, chiamato a liberare la plebe dai ricchi; della battaglia del 16 e dell'attacco a Rionero non c'è una riga. De Sivo mette anche Barile tra i paesi bruciati e saccheggiati dai piemontesi.",
          "Le carte non combaciano in tutto: Monnier parla di combattimenti vicino a tutti e due i paesi, e Crocco, davanti ai giudici, disse che anche Rionero era insorta. Monnier parla di sette ore di combattimento e di centocinquanta insorti fuori combattimento, cioè morti o feriti.",
          "Racconta anche di un capitano della guardia nazionale di Genzano, Davide Mennuni, che uccise più di venti uomini vicino a Lagopesole. Era il 25 aprile. Per Cinnella i morti furono decine, per Pinto una ventina o più; una relazione di quel maggio, ripubblicata da Del Zio, ne conta trenta.",
          "Per le case bruciate Crocco, al processo, diede la colpa alla plebe dei paesi. Del Zio la dà ai briganti e a una parte dei paesani insieme. Quel giorno lui era a Melfi. Lo disse ai giudici, e Del Zio, che di solito lo smentisce, gli dà ragione. Monnier pubblica anche una sua lettera, datata da lì, al capitano Gabriele Bocchicchio: lo invita a passare con i Borbone, o ad aspettarlo col fucile in mano. Per Monnier Crocco la firmò soltanto; a scriverla fu un altro."
        ],
        fonti: [DEL_ZIO + ", pp. 132–133", MONNIER, DBI, CINNELLA + ", cap. V", PINTO + ", «Il generale dei briganti»", AUTOBIOGRAFIA, DE_SIVO]
      },
      c5_arch_viva: {
        titolo: "Dopo il 18 aprile", etichetta: "documentato",
        testo: [
          "Crocco lasciò Melfi nella notte del 18 aprile (la mattina, per Cinnella), con circa mille armati e, si dice, più di trentamila ducati. Il 19 entrarono le truppe. Lo stesso giorno, scrive lui, era già a Carbonara a farsi dare viveri e denaro; Pinto quel giorno lo mette a Monteverde, e a Carbonara il 20. Una relazione di Gaetano Laviano, che comandava la guardia nazionale di Pescopagano, dà Monteverde e Carbonara il 20 e Calitri il 21. Poi combatté contro i militi di Calitri. Il 20 furono arrestati Aquilecchia e Colabella, prosciolti il 7 gennaio 1863. A Potenza li fecero andare a piedi in mezzo ai fischi dei ragazzi.",
          "Dentro Melfi, scrive Del Zio, non ci furono vittime. Pinto ne aggiunge una appena fuori: Pasquale Ruggiero, un prete liberale che stava tornando in città, preso dalla banda, seviziato e ucciso.",
          "Secondo Pinto in quei giorni furono presi anche tre degli uomini più vicini a Crocco, Mastronardi, Ciliento e Pugliese. Si consegnarono senza resistere, e il perché resta un mistero. Laviano, il 30 maggio, scriveva invece che Mastronardi era ancora libero, in Puglia, con una trentina di uomini. Michele La Rotonda, il sarto di Ripacandida fatto tenente colonnello, fu fucilato.",
          "La relazione Massari protestò contro le assoluzioni di proprietari che, a suo dire, avevano festeggiato l'ingresso dei briganti.",
          "Crocco scrive che, qualche giorno dopo, chiese al comune di Conza di consegnargli la bandiera a tre colori e i ritratti di Vittorio Emanuele e di Garibaldi. Si firmò generale di Francesco II."
        ],
        fonti: [AUTOBIOGRAFIA, DEL_ZIO + ", p. 131", MONNIER, MASSARI, DBI, CINNELLA + ", cap. V", PINTO + ", «Il generale dei briganti»"]
      }
    },

    // =============================================================== schede
    schede: {
      c5_ninco_nanco: {
        nome: "Ninco Nanco", tipo: "persona", etichetta: "documentato",
        nomi: ["Ninco Nanco"],
        testo: [
          "Il luogotenente di Crocco. È un soprannome, e lo chiamavano tutti così. Nell'aprile del 1861 è a Venosa, col grado di maggiore.",
          "Le parole che dice in questo gioco sono inventate."
        ],
        immagine: disegno("c5_ninco_nanco", "Un uomo giovane e asciutto, seduto su un sasso, col fucile di traverso sulle ginocchia e lo sguardo di lato.")
      },
      c5_caruso: {
        nome: "Giuseppe Caruso", tipo: "persona", etichetta: "documentato",
        nomi: ["Giuseppe Caruso", "Caruso"],
        testo: [
          "Guardiano di campi, poi capobanda. Secondo Del Zio era a Melfi nell'aprile del 1861.",
          "Le parole che dice in questo gioco sono inventate."
        ],
        immagine: disegno("c5_caruso", "Un guardiano di campi col mantello e il fucile a tracolla, appoggiato a un muro, che osserva dei cavalli.")
      },
      c5_arcangelo: {
        nome: "Arcangelo", tipo: "persona", etichetta: "inventato",
        nomi: ["Arcangelo"],
        testo: [
          "Personaggio inventato dal gioco. Di soldati come lui, rimasti senza re e richiamati dal governo nuovo, nelle bande ce n'erano davvero molti."
        ],
        immagine: disegno("c5_arcangelo", "Un soldato con la giacca militare senza bottoni e i piedi fasciati di pezze, che saluta portando la mano alla fronte.")
      },
      c5_savino: {
        nome: "Savino", tipo: "persona", etichetta: "inventato",
        nomi: ["Savino"],
        testo: [
          "Personaggio inventato dal gioco: un uomo di Ripacandida che zappa la terra degli altri. A Venosa, secondo le fonti, la maggior parte degli uomini di Crocco aveva scuri e roncole come lui."
        ],
        immagine: disegno("c5_savino", "Un contadino sui cinquant'anni, curvo, con la scure appoggiata alla spalla e il cappello in mano.")
      },
      c5_eligio: {
        nome: "Eligio", tipo: "persona", etichetta: "inventato",
        nomi: ["Eligio"],
        testo: ["Un calzolaio di Venosa. È un personaggio inventato dal gioco."],
        immagine: disegno("c5_eligio", "Un banco da calzolaio con lo spago, il martello e alcune forme di legno appese al muro.")
      },
      c5_nitti: {
        nome: "Francesco Saverio Nitti", tipo: "persona", etichetta: "documentato",
        nomi: ["Francesco Saverio Nitti"],
        testo: ["Un vecchio medico di Venosa. Fu ucciso il 10 aprile 1861, quando la banda entrò in città. Le fonti non raccontano la sua morte allo stesso modo."]
      },
      c5_aquilecchia: {
        nome: "Aquilecchia di Melfi", tipo: "persona", etichetta: "documentato",
        nomi: ["Aquilecchia di Melfi"],
        testo: [
          "Luigi Aquilecchia, un proprietario che nell'aprile del 1861 fu a capo del governo di Melfi, per conto del re Borbone. Quanto lo volesse lui, le fonti lo raccontano in modi opposti.",
          "Che fosse parente dell'uomo salvato da Crocco nell'Ofanto, che portava lo stesso cognome, non è accertato."
        ],
        immagine: disegno("c5_aquilecchia", "Un signore di mezza età in abito scuro, su una scala, col cappello tenuto con due mani.")
      },
      c5_venosa: {
        nome: "Venosa", tipo: "luogo", etichetta: "documentato",
        nomi: ["Venosa"],
        testo: ["Una città della Basilicata, a nove miglia da Rionero secondo Crocco. Nel 1861 contava circa ottomila abitanti e aveva un castello."],
        immagine: disegno("c5_venosa", "Una città chiusa su un altopiano, con un castello quadrato dalle torri rotonde.")
      },
      c5_melfi: {
        nome: "Melfi", tipo: "luogo", etichetta: "documentato",
        nomi: ["Melfi"],
        testo: ["Città ai piedi del Vulture, con un grande castello. Era sede di un sottoprefetto, cioè del funzionario che rappresentava il governo in quella parte della provincia."],
        immagine: LEAR
      },
      c5_ripacandida: {
        nome: "Ripacandida", tipo: "luogo", etichetta: "documentato",
        nomi: ["Ripacandida"],
        testo: ["Un paese vicino a Rionero, nel Vulture."],
        immagine: disegno("c5_ripacandida", "Un paese di case strette in cima a un colle, con una strada ripida.")
      },
      c5_lavello: {
        nome: "Lavello", tipo: "luogo", etichetta: "documentato",
        nomi: ["Lavello"],
        testo: ["Un paese vicino a Venosa, verso l'Ofanto."],
        immagine: disegno("c5_lavello", "Un paese basso sul bordo di una pianura, con una torre e campi di grano verde.")
      },
      c5_barile: {
        nome: "Barile", tipo: "luogo", etichetta: "documentato",
        nomi: ["Barile"],
        testo: ["Un paese vicino a Rionero. Il 16 aprile 1861 ci si combatté per ore."],
        immagine: disegno("c5_barile", "Case di pietra lungo una strada in salita, con del fumo in lontananza.")
      },
      c5_legittimisti: {
        nome: "I legittimisti", tipo: "cosa", etichetta: "documentato",
        nomi: ["legittimisti"],
        testo: [
          "Chi voleva rimettere sul trono i Borbone, perché li considerava i soli re legittimi. Ce n'erano nel Regno e fuori.",
          "Diedero ai capibanda denaro e uomini. I nomi di quelli che si rivolsero a Crocco nella primavera del 1861 lui non li disse mai."
        ],
        immagine: disegno("c5_legittimisti", "Un cassetto aperto con dentro una bandiera bianca piegata, uno stemma e alcune lettere.")
      },
      c5_sbandati: {
        nome: "Gli sbandati", tipo: "cosa", etichetta: "documentato",
        nomi: ["sbandati", "sbandato"],
        testo: ["I soldati dell'esercito borbonico, tornati a casa dopo la sconfitta. Il governo nuovo li richiamò alle armi, e molti non si presentarono."],
        immagine: disegno("c5_sbandati", "Tre uomini con pezzi di uniforme addosso e senza armi, che camminano su una strada di campagna.")
      },
      c5_carlino: {
        nome: "Il carlino", tipo: "cosa", etichetta: "documentato",
        nomi: ["carlini", "carlino"],
        testo: ["Una moneta del Regno. Secondo lo scrittore Marco Monnier, il 7 aprile 1861 ai contadini furono promessi sei carlini al giorno, più il bottino."],
        immagine: disegno("c5_carlino", "Una mano aperta e callosa con sei monete piccole.")
      },
      c5_te_deum: {
        nome: "Il Te Deum", tipo: "cosa", etichetta: "documentato",
        nomi: ["Te Deum"],
        testo: ["Un canto di ringraziamento della Chiesa, in latino. In quei giorni si cantava per il re che si credeva tornato."],
        immagine: disegno("c5_te_deum", "L'interno di una chiesa piena di gente in piedi, con le candele accese sull'altare.")
      }
    },

    // ================================================================= nodi
    nodi: {

      // Un albero di episodi: apertura → c5_mappa → … → partenza → fine. Ogni episodio torna a c5_mappa
      // e dà per letti solo gli episodi del suo `dopo`.
      c5_apertura: {
        tipo: "narrazione", luogo: "Portoferraio, il carcere", anno: "primi anni del Novecento", titolo: "Quanti eravate",
        immagine: vignetta("portoferraio"),
        effetti: [{ archivio: "arch_cornice" }, { archivio: "arch_autobiografia" }],
        testo: [
          "«Quanti eravate?», chiede il signore. Stamattina di pennini ne ha portati due.",
          "Eravamo in cerchio, nel bosco di Lagopesole, e aspettavano che parlassi io. Li conto come stavano seduti. Ninco Nanco, che teneva il fucile sulle ginocchia anche quando mangiava. Vincenzo D'Amato, che andava con me dall'anno prima. Arcangelo, soldato, con la giacca militare senza più un bottone. Savino, che zappava la terra degli altri, e aveva portato la scure. Accanto a lui il nipote, Sabatino.",
          "C'erano pure Oronzo e Ilario, e la gente di Bernardo, di Rionero. Nei giorni dopo finirono con altre squadre, e che fine fecero non ve lo so dire. Michele Di Biase stava coi cavalli.",
          "Arrivo a quaranta e mi perdo. «Cinquecento», dico. Il signore dice che in una carta sono quattrocento, e in un'altra, tre giorni dopo, settecento.",
          "Certo, gli dico: arrivavano."
        ],
        prossimo: "c5_mappa"
      },

      c5_mappa: {
        tipo: "mappa", luogo: "Portoferraio, il carcere", anno: "primi anni del Novecento", titolo: "Undici giorni",
        immagine: vignetta("portoferraio"),
        testo: [
          { se: { non: { episodio: "c5_ep_cerchio" } }, testo: "«Cominciamo dal bosco», dice lui. A me viene prima la scala di Melfi, coi signori che mi aspettano. Ma a Melfi bisogna arrivarci." },
          { se: { tutti: [{ episodio: "c5_ep_cerchio" }, { non: { episodio: "c5_ep_venosa" } }] }, testo: "Il signore ha scritto *7 aprile* e l'ha sottolineato. «E Venosa?», dice. Lo dice piano." },
          { se: { tutti: [{ episodio: "c5_ep_venosa" }, { non: { episodio: "c5_ep_melfi" } }] }, testo: "Su Venosa il signore soffia a lungo, perché l'inchiostro si asciughi. Io penso alle campane di Melfi, che suonavano per me." },
          { se: { tutti: [{ episodio: "c5_ep_venosa" }, { episodio: "c5_ep_melfi" }] }, testo: "Il signore ripassa le pagine col dito. Resta da dire come ce ne andammo." },
          { se: { qualita: ["ombra", ">=", 6] }, testo: "La lucerna è bassa, e sul muro l'ombra mia arriva al soffitto. Sta più dritta di me." }
        ],
        episodi: [
          { id: "c5_ep_cerchio", titolo: "Il cerchio", nota: "Nel bosco, uno chiede che cosa ci guadagna.", vai: "c5_cerchio", obbligato: true },
          { id: "c5_ep_caserma", titolo: "La caserma", nota: "A Ripacandida ci servono i fucili.", vai: "c5_prendere", dopo: ["c5_ep_cerchio"] },
          { id: "c5_ep_venosa", titolo: "Le scale", nota: "Una città, e una notte per tenerla.", vai: "c5_presa", obbligato: true, dopo: ["c5_ep_cerchio"] },
          { id: "c5_ep_scarpe", titolo: "Le scarpe nuove", nota: "La mattina vengono a riferire.", vai: "c5_rapporti", dopo: ["c5_ep_venosa"] },
          { id: "c5_ep_lavello", titolo: "Chi ruba è morto", nota: "A Lavello: una cassa, un bando, un fucilato.", vai: "c5_lavello", dopo: ["c5_ep_venosa"] },
          { id: "c5_ep_lista", titolo: "La lista", nota: "Un signore, di notte, mi dà un foglio coi nomi.", vai: "c5_lista" },
          { id: "c5_ep_melfi", titolo: "Il velluto verde", nota: "Le campane, i fiori, e i signori sulla scala.", vai: "c5_ingresso", obbligato: true, dopo: ["c5_ep_cerchio"] },
          { id: "c5_ep_barile", titolo: "Di chi sei figlio", nota: "Vengono i soldati, e i paesi di dietro la montagna.", vai: "c5_battaglia", dopo: ["c5_ep_melfi"] },
          { id: "c5_ep_mucchi", titolo: "I mucchi", nota: "Trentamila ducati su un tavolo, da dividere.", vai: "c5_spartire", dopo: ["c5_ep_melfi", "c5_ep_venosa"] }
        ],
        esci: "Gli racconto come ce ne andammo",
        prossimo: "c5_partenza"
      },

      // ------------------------------------------ c5_ep_cerchio, «Il cerchio»
      c5_cerchio: {
        tipo: "scelta", luogo: "Il bosco di Lagopesole", anno: "aprile 1861, di notte", titolo: "E a noi che ne viene?",
        immagine: vignetta("c5_cerchio"),
        effetti: [{ incontra: "ninco_nanco" }, { incontra: "c5_arcangelo" }, { incontra: "c5_savino" }, { archivio: "c5_arch_boschi" }],
        testo: [
          "Nel ricordo c'è un fuoco alto, e io sto in piedi davanti. Era basso, per non farci vedere.",
          "L'anno prima Garibaldi si era preso Napoli, e il re nostro, Francesco II, se n'era dovuto scappare. Quello nuovo, Vittorio Emanuele, richiamava a fare il soldato quelli che l'avevano già fatto per l'altro: gli sbandati. Ad Arcangelo la chiamata era arrivata a casa. «Il soldato l'ho già fatto», diceva. «E ho pure perso.»",
          "Da me erano venute certe persone, gente con la casa a due piani, che voleva indietro il re vecchio. Loro mettevano i soldi, io gli uomini. I nomi non li ho detti ai giudici e non li dico oggi.",
          "Fu Savino a parlare per primo. Cinquant'anni, e la terra sotto le unghie. «E a noi», chiese, «che ne viene?»",
          { se: { flag: "c4_fidato" }, testo: "Una promessa l'avevano fatta anche a me, l'estate prima, e io ci avevo creduto. Mi ricordavo la faccia di chi me la faceva. Provai a mettere quella." },
          "Mi guardavano tutti."
        ],
        opzioni: [
          { id: "terra", etichetta: "«La terra dei padroni. Sarà vostra.»",
            testo: ["Non fece festa nessuno. Savino mise la scure di piatto sulle ginocchia. «Tutta?», disse.", "«Tutta.»", "A quelli che mi pagavano non l'avevo nemmeno chiesto. La terra era la loro."],
            effetti: [{ legame: ["c5_savino", 1] }, { memoria: "«Tutta?» «Tutta.» E la terra non era mia." }] },
          { id: "re", etichetta: "«Torna il re. È già sbarcato, con gli austriaci.»",
            testo: ["Lo dicevano certi preti, in giro per i paesi, e io lo ripetei. Un vecchio si fece la croce. Arcangelo, che gli eserciti li aveva visti, guardò il fuoco e non disse niente.", "Del re sapevano poco. Sapevano che stava lontano, e che le tasse nuove le portava quell'altro. A me, quel re, non era mai piaciuto. Questo non lo dissi."],
            effetti: [{ memoria: "Ho detto che il re era sbarcato." }] },
          { id: "carlini", etichetta: "«Sei carlini al giorno, e quello che si trova.»",
            testo: ["A zappare, sei carlini in un giorno non li aveva mai presi nessuno. Li contarono sulle dita, qualcuno due volte.", "«Quello che si trova dove?», chiese Sabatino, il nipote. Aveva sedici anni. Savino gli diede una gomitata. Però aspettava la risposta anche lui."],
            effetti: [{ qualita: ["banda", 1] }, { memoria: "Sei carlini al giorno, e quello che si trova." }] }
        ],
        prossimo: "c5_domenica"
      },

      c5_domenica: {
        tipo: "narrazione", luogo: "Le terre di Lagopesole", anno: "domenica 7 aprile 1861", titolo: "Generale",
        testo: [
          "La domenica ci mettemmo addosso le coccarde, un fiocco rosso per ciascuno, e gridammo «Viva Francesco II». Savino gridava ancora il re di prima, Ferdinando. Lo lasciai gridare.",
          "Ci venne incontro la guardia nazionale di Avigliano. Era gente dei nostri paesi, a cui il governo nuovo aveva dato un fucile. Ci sparammo da lontano. Tra un colpo e l'altro si sentivano le bestemmie, ed erano le stesse che dicevamo noi.",
          "Verso mezzogiorno uno mi chiamò generale. Chi fu il primo non lo so. Nell'esercito ero arrivato a caporale, e pensai che parlasse con un altro. La seconda volta mi voltai."
        ],
        effetti: [{ memoria: "Mi chiamarono generale. La seconda volta mi voltai." }],
        prossimo: "c5_mappa"
      },

      // ----------------------------------------- c5_ep_caserma, «La caserma»
      c5_prendere: {
        tipo: "ordine_dato", luogo: "Ripacandida", anno: "8 aprile 1861", titolo: "Chi fa che cosa",
        immagine: vignetta("c5_ripacandida"),
        testo: [
          "Il lunedì andammo a Ripacandida. Nel ricordo ci arriva un esercito, coi fucili in spalla. Ma il fucile ce l'aveva uno su tre, gli altri portavano la scure o la roncola. Quelli buoni li avevano i militi della guardia nazionale, chiusi in caserma.",
          "La caserma aveva la porta sulla piazza. Dietro c'erano gli orti, e una porticina.",
          "Ninco Nanco non alzava mai la voce, e la gente si spostava. Arcangelo sapeva dove ci si mette quando sparano; ma se vedeva una dispensa aperta, si fermava alla dispensa. Savino era del paese. Conosceva i militi per nome e gli orti a memoria, e un fucile in mano non l'aveva mai avuto. Sabatino gli andava dietro.",
          "«Allora?», disse Ninco Nanco. «Chi fa che cosa?»"
        ],
        persone: ["ninco_nanco", "c5_arcangelo", "c5_savino", "io"],
        compiti: [
          { id: "porta", etichetta: "andare alla porta e farli arrendere", frase: "vai alla porta e li fai arrendere", frase_io: "vado alla porta e li faccio arrendere", unico: true },
          { id: "orti", etichetta: "chiudere la strada di dietro", frase: "passi dagli orti e chiudi la strada di dietro", frase_io: "passo dagli orti e chiudo la strada di dietro", unico: true },
          { id: "campana", etichetta: "suonare la campana", frase: "sali al campanile e chiami la gente", frase_io: "salgo al campanile e chiamo la gente", unico: true },
          { id: "case", etichetta: "tenere la gente lontana dalle case", frase: "tieni la gente lontana dalle case", frase_io: "tengo la gente lontana dalle case" },
          { id: "piazza", etichetta: "restare a cavallo in piazza", frase: "resti a cavallo in mezzo alla piazza", frase_io: "resto a cavallo in mezzo alla piazza, che mi vedano", solo: ["io"] }
        ],
        modi: [{ id: "vivi", etichetta: "li voglio vivi", frase: "e li voglio vivi" }],
        obbligatori: ["porta"],
        repliche: {
          ninco_nanco: {
            porta: "«Basta che mi vedono.»",
            orti: "Non risponde. Sta già guardando da dove si passa.",
            campana: "«Io, in chiesa?» Ride. Non l'avevo mai visto ridere.",
            case: "«La gente», ripete, e guarda la piazza che si riempie."
          },
          c5_arcangelo: {
            porta: "«Bisogna intimare la resa. So come si dice.»",
            orti: "«Negli orti ci sarà pure da mangiare.» Scherza, forse.",
            campana: "«Al campanile ci si manda un ragazzo», dice. Però va.",
            case: "«Tutte le case, o qualcuna in particolare?»"
          },
          c5_savino: {
            porta: "«Con la scure?», dice. Sabatino è già in piedi.",
            orti: "«Da lì ci passavo da ragazzo, a rubare i fichi.»",
            campana: "«Il sagrestano mi conosce. La chiave me la dà.»",
            case: "«A me mi stanno a sentire», dice. «Per un poco.»"
          }
        },
        esiti: [
          // Savino alla porta, ma gli uomini badano al nipote senza che nessuno lo dica
          { se: { tutti: [{ assegna: { c5_savino: "porta" } }, { qualita: ["banda", ">=", 6] }] },
            testo: [
              "Savino andò alla porta con la scure in spalla, come quando andava a fare legna. «Apri», disse a uno, «sono Savino.» Sabatino gli si era messo davanti, per far vedere che non aveva paura.",
              "Da una finestra uscì una canna. Due dei miei la videro, e senza aspettare me presero il ragazzo per la camicia e lo tirarono via. Il colpo fece un buco nel muro.",
              "Poi la porta l'aprirono loro. Contro i fucili ci avevo mandato uno con la scure, e ci avevano pensato gli uomini. Savino misurò il buco col dito. Stava all'altezza della testa di Sabatino."
            ].concat(DAVANTI_ALLE_CASE),
            effetti: [{ legame: ["c5_savino", -1] }, { qualita: ["paura", -1] }, { memoria: "Il buco nel muro, all'altezza della testa di Sabatino." }] },
          // Savino alla porta, con la scure: muore il nipote
          { se: { assegna: { c5_savino: "porta" } },
            testo: [
              "Savino andò alla porta con la scure in spalla, come quando andava a fare legna. Ne chiamò uno per nome. «Apri», disse, «sono Savino.» Sabatino gli si era messo davanti, per far vedere che non aveva paura.",
              "Da una finestra partì un colpo, uno solo. Sabatino si sedette contro il muro e rimase seduto.",
              "Poi la porta l'aprirono loro. Il primo che uscì aveva il fucile ancora in mano, e piangeva. Sabatino lo conosceva da quando era nato.",
              { se: { assegna: { io: "piazza" } }, testo: "Io stavo a cavallo in mezzo alla piazza. Da lì si vede bene." },
              "Contro i fucili ci avevo mandato uno con la scure. Avevamo la caserma, e Savino non si alzava da terra."
            ].concat(DAVANTI_ALLE_CASE),
            effetti: [{ flag: "c5_sabatino_morto" }, { legame: ["c5_savino", -3] }, { memoria: "Sabatino seduto contro il muro, a Ripacandida." }] },
          // nessuno agli orti
          { se: { non: { uno: [{ assegna: { ninco_nanco: "orti" } }, { assegna: { c5_arcangelo: "orti" } }, { assegna: { io: "orti" } }, { assegna: { c5_savino: "orti" } }] } },
            testo: [
              { se: { assegna: { io: "porta" } }, testo: "Bussai io, col calcio della pistola. Aspettai. Bussai ancora." },
              { se: { assegna: { ninco_nanco: "porta" } }, testo: "Ninco Nanco si mise davanti alla porta e aspettò che lo vedessero. Dentro non si muoveva niente." },
              { se: { assegna: { c5_arcangelo: "porta" } }, testo: "Arcangelo batté tre volte e disse tutta la formula, in nome del re. Non rispose nessuno. La disse un'altra volta." },
              "Quando buttammo giù la porta, dentro c'erano una minestra ancora calda e la porticina di dietro aperta. Agli orti non ci avevo messo nessuno. Se n'erano andati di là, tranquilli, coi fucili buoni.",
              "Ne avevano lasciati una ventina, vecchi. Arcangelo finì la minestra."
            ].concat(DAVANTI_ALLE_CASE),
            effetti: [{ flag: "c5_scappati" }, { qualita: ["paura", -1] }, { legame: ["ninco_nanco", -1] }, { memoria: "La minestra calda, e la porticina di dietro aperta." }] },
          // Carmine alla porta, e il nome basta
          { se: { tutti: [{ assegna: { io: "porta" } }, { qualita: ["paura", ">=", 6] }] },
            testo: [
              "Ci andai io, a piedi. «Chi è?», chiesero. «Crocco.» Non discussero. Sentii cadere una panca, poi il catenaccio.",
              "Uscirono con gli occhi per terra. Uno era stato soldato con me, all'artiglieria. Gli dissi di andarsene a casa. «Sissignore», rispose, e non fece vedere di conoscermi. Gli altri li chiudemmo in una stalla, e i fucili li prendemmo tutti."
            ].concat(DAVANTI_ALLE_CASE),
            effetti: [{ qualita: ["paura", 1] }, { legame: ["ninco_nanco", 1] }, { memoria: "«Sissignore», mi rispose uno che era stato soldato con me." }] },
          // Carmine alla porta, dietro è chiuso
          { se: { assegna: { io: "porta" } },
            testo: [
              "Ci andai io, a piedi. «Chi è?», chiesero. «Crocco.» Dentro si fece silenzio. Poi una voce: «Crocco quello dell'artiglieria?»",
              "Era stato soldato con me. Adesso stava dall'altra parte della porta col fucile del governo nuovo, e la voce era la stessa.",
              "«Apri», dissi. «E dopo?» «Dopo te ne vai a casa.»",
              "Discussero. Qualcuno provò da dietro, vide i miei negli orti e tornò dentro. Poi aprirono. Lui a casa ci andò davvero, l'accompagnai con gli occhi fino alla svolta. Gli altri li chiudemmo in una stalla, e i fucili li prendemmo tutti."
            ].concat(DAVANTI_ALLE_CASE),
            effetti: [{ qualita: ["banda", 1] }, { legame: ["c5_savino", 1] }, { legame: ["ninco_nanco", 1] }, { memoria: "«Crocco quello dell'artiglieria?», da dietro la porta." }] },
          // Ninco Nanco alla porta, «e li voglio vivi»
          { se: { tutti: [{ assegna: { ninco_nanco: "porta" } }, { modo: { ninco_nanco: "vivi" } }] },
            testo: [
              "Ninco Nanco si mise davanti alla porta, allo scoperto, e non disse niente. Aspettava. Dentro li sentivamo discutere.",
              "Uno provò da dietro, vide i miei negli orti e tornò dentro. Poi la porta si aprì, e uscirono prima i fucili, tenuti per la canna, e poi loro. Gli passarono davanti a uno a uno, e lui li contava.",
              "Nessuno si era fatto un graffio. «Vivi», mi disse Ninco Nanco, come uno che ti consegna la spesa."
            ].concat(DAVANTI_ALLE_CASE),
            effetti: [{ qualita: ["banda", 1] }, { legame: ["ninco_nanco", 1] }, { memoria: "I fucili che uscivano per primi, tenuti per la canna." }] },
          // Ninco Nanco alla porta, senza aver detto come
          { se: { assegna: { ninco_nanco: "porta" } },
            testo: [
              "Ninco Nanco la porta la fece buttare giù. In piazza c'era mezza Ripacandida, e parecchi avevano un conto vecchio con questo o con quel milite. Li aspettavano fuori, a mani vuote, e bastarono le mani.",
              "Quando gridai basta, quattro stavano a terra. Vivi, ma a casa li portarono a braccia.",
              "«Tu a me non avevi detto niente», disse Ninco Nanco. Era vero. Gli avevo detto di farli arrendere, e si erano arresi."
            ].concat(DAVANTI_ALLE_CASE),
            effetti: [{ qualita: ["paura", 1] }, { memoria: "«Tu a me non avevi detto niente.»" }] },
          // Arcangelo alla porta, dietro è chiuso
          { testo: [
              "Arcangelo fece le cose da soldato. Due uomini di qua, due di là, tre colpi sulla porta, e poi tutta la formula, in nome del re. Da dentro risposero con una fucilata, che passò alta.",
              "Lui si voltò a guardarmi, contento. «Adesso quello è scarico», disse, e fece buttare giù la porta.",
              "In un quarto d'ora era finito, senza un morto. Poi ci volle un'ora per farlo uscire dalla dispensa."
            ].concat(DAVANTI_ALLE_CASE),
            effetti: [{ qualita: ["banda", 1] }, { legame: ["c5_arcangelo", 1] }, { memoria: "«Adesso quello è scarico», disse Arcangelo, contento." }] }
        ],
        prossimo: "c5_capitano"
      },

      c5_capitano: {
        tipo: "narrazione", luogo: "Ripacandida", anno: "8 aprile 1861", titolo: "Il capitano",
        testo: [
          "Il capitano della guardia nazionale si chiamava Michele Anastasia. In caserma non lo vidi. Quando lo vidi era già morto.",
          "Come fu ve lo dico come l'ho scritto. Cadde nel conflitto. Il corpo fu trascinato davanti a casa sua, e la casa fu saccheggiata.",
          "Il signore alza la penna. «Trascinato da chi?»",
          "Si trascinò, gli dico. Andò così.",
          "«Si trascinò», ripete lui. E non lo scrive.",
          { se: { flag: "c5_sabatino_morto" }, testo: "Savino, intanto, lavava la faccia a Sabatino con l'acqua della fontana. Nessuno gli diceva di sbrigarsi." },
          "Al pomeriggio avevamo già un governo provvisorio, con gli stemmi del re vecchio di nuovo al posto loro, e in chiesa il Te Deum per ringraziare. Cantavano tutti molto forte, perché li sentissimo."
        ],
        prossimo: "c5_carte_capitano"
      },

      c5_carte_capitano: {
        tipo: "carte", titolo: "Chi uccise il capitano", anno: "8 aprile 1861", immagine: vignetta("carte"),
        voci: [
          { chi: "Carmine Crocco", fonte: "Autobiografia, 1903", tono: "indulgente", etichetta: "controverso",
            testo: ["Scrive che il capo dei militi cadde morto nel conflitto, che il corpo fu trascinato davanti a casa e la casa saccheggiata. Il nome non lo scrive. E non scrive che lo conosceva già."] },
          { chi: "Basilide Del Zio, medico dei distaccamenti militari", fonte: "Il brigante Crocco e la sua autobiografia, 1903, p. 128", tono: "accusatorio", etichetta: "controverso",
            testo: ["Scrive che il capitano fece resistenza e fu «barbaramente ucciso»."] },
          { chi: "Marco Monnier, scrittore, favorevole all'Italia unita", fonte: "Notizie storiche documentate sul brigantaggio, 1862", tono: "accusatorio", etichetta: "controverso",
            testo: ["Parla di una vendetta privata. L'uccisore sarebbe un uomo di Melfi, un certo Ciccio. La famiglia, scrive, pagò per riavere il corpo."] },
          { chi: "Atti giudiziari", fonte: "Riassunti da B. Del Zio, 1903, p. 123", tono: "neutro", etichetta: "documentato",
            testo: ["Nel luglio del 1860 un Michele Anastasia di Ripacandida era stato sequestrato, e di quel sequestro era accusato Crocco."] },
          { chi: "Due storici, Ettore Cinnella e Carmine Pinto", fonte: "Carmine Crocco, capp. IV–V; Il brigante e il generale, «Il generale dei briganti»", tono: "neutro", etichetta: "documentato",
            testo: ["È lo stesso uomo. Dopo il sequestro aveva denunciato Crocco, e per quella denuncia era partito il processo. Pinto parla di omicidio mirato."] },
          { chi: "Questa partita", tono: "neutro", etichetta: "inventato",
            testo: ["La caserma si può prendere in molti modi. Il capitano Anastasia muore in tutti."] }
        ],
        sblocca: ["c5_arch_anastasia"], prossimo: "c5_mappa"
      },

      // --------------------------------------------- c5_ep_lista, «La lista»
      c5_lista: {
        tipo: "ordine_ricevuto", da: "c5_comitato", luogo: "Una casa con le imposte chiuse", anno: "9 aprile 1861, di notte", titolo: "La lista",
        immagine: vignetta("c5_lista"),
        testo: [
          "La notte prima di Venosa mi mandarono a chiamare. Una casa buona, le imposte chiuse, una candela sola.",
          "Quel signore, l'anno prima, quando passavano i garibaldini, aveva messo al balcone la bandiera a tre colori. Adesso nel cassetto teneva pronta quella bianca del re. Quelli come lui si facevano chiamare legittimisti. A me dava del voi, e parlando si teneva il fazzoletto vicino al naso.",
          "Mi mise in mano un foglio con dei nomi. «Sono case di amici», disse."
        ],
        ordine: "Domani, a Venosa, queste case non si toccano. Leggete i nomi ai vostri uomini, stanotte, e che li imparino.",
        esecuzioni: [
          { id: "leggo", fatto: "obbedito", etichetta: "Leggo i nomi agli uomini",
            testo: ["Li lessi vicino al fuoco, due volte. Savino li ripeteva muovendo le labbra. Alla fine chiese: «E le altre case?»", "«Le altre non stanno nella lista», dissi.", "Capirono tutti, e capii anch'io che cosa avevo detto. Ma l'avevo già detto."] },
          { id: "aggiungo", fatto: "a_modo_tuo", etichetta: "Li leggo, e ci aggiungo un nome mio",
            testo: ["Lessi tutti i nomi, e alla fine ci misi i Santangelo. Mio padre stava in casa loro, a Venosa, il giorno che l'accusarono di una fucilata fatta da un altro. Loro lo dissero ai giudici che stava lì. Non servì, ma lo dissero.", "«Questo sul foglio non c'è», disse Ninco Nanco, che aveva contato.", "«No», dissi. «Questo è mio.»"],
            effetti: [{ qualita: ["testa", 1] }, { memoria: "Alla lista dei signori ho aggiunto un nome mio." }] },
          { id: "tengo", fatto: "disobbedito", etichetta: "Mi metto il foglio in tasca e sto zitto",
            testo: ["Quelli la mattina andavano a farsi sparare, e io dovevo leggergli chi non bisognava disturbare? Dissi di dormire, che si partiva presto.", "Il foglio me lo misi in tasca, piegato in quattro."] }
        ],
        rapporto: {
          domanda: "Allora? I nomi li hanno imparati?",
          risposte: [
            { id: "tutti_vero", detto: "verita", se: { fatto: ["c5_lista", "obbedito"] }, etichetta: "«Tutti. Li ho letti due volte.»",
              testo: ["Tirò il fiato. Mi allungò la mano, poi guardò la mia, e invece della mano mi diede una borsa."],
              effetti: [{ legame: ["c5_comitato", 1] }] },
            { id: "uno_in_piu", detto: "verita", se: { fatto: ["c5_lista", "a_modo_tuo"] }, etichetta: "«Tutti. E ce n'è uno in più.»",
              testo: ["«In più? E chi ve l'ha detto?» «Io», dissi. Aprì la bocca e la richiuse. A un signore, una cosa così, non l'avevo mai detta."],
              effetti: [{ legame: ["c5_comitato", -1] }] },
            { id: "tutti_mezza", detto: "mezza", se: { fatto: ["c5_lista", "a_modo_tuo"] }, etichetta: "«Tutti.»",
              testo: ["Tirò il fiato. Del nome mio non gli dissi niente. Avrebbe voluto sapere il perché, e il perché era affare di casa mia."],
              effetti: [{ legame: ["c5_comitato", 1] }] },
            { id: "no_vero", detto: "verita", se: { fatto: ["c5_lista", "disobbedito"] }, etichetta: "«No. Il foglio ce l'ho in tasca.»",
              testo: ["Diventò bianco. «Allora ne rispondete voi», disse. «Io rispondo di tutto», dissi, e mi parve di aver detto una gran cosa. Il giorno dopo, a Venosa, me la ricordai."],
              effetti: [{ legame: ["c5_comitato", -1] }] },
            { id: "no_falso", detto: "bugia", se: { fatto: ["c5_lista", "disobbedito"] }, etichetta: "«Tutti, a memoria.»",
              testo: ["Tirò il fiato, si asciugò la fronte e se ne andò a dormire. Io il foglio me lo sentivo in tasca a ogni passo."] }
          ]
        },
        prossimo: "c5_mappa"
      },

      // -------------------------------------------- c5_ep_venosa, «Le scale»
      c5_presa: {
        tipo: "narrazione", luogo: "Venosa", anno: "10 aprile 1861", titolo: "Le scale",
        immagine: vignetta("c5_venosa"),
        testo: [
          "Venosa era una città, ottomila persone e un castello. Una trentina di loro erano venuti a chiamarci.",
          "Dentro c'era la guardia della città, e militi arrivati da Palazzo San Gervasio. Avevano fatto le barricate, e da una porta ci spararono. Girammo intorno. Dall'altra parte sventolavano panni bianchi. Uno gridava ai suoi: «Non sparate, sono fratelli nostri». E dalle case ci calarono le scale. Una città presa così non l'ho vista più. Nel ricordo sono il primo sulla scala. Ma le scale erano tante, e noi settecento.",
          "Quelli armati si chiusero nel castello. Si arresero quando promisi la vita a tutti. Per le case non avevo promesso niente. Poi aprimmo le carceri, e chi usciva dal carcere sapeva bene dove stavano di casa gli altri.",
          "Venne sera. A come prenderla ci avevo pensato. A che cosa farne, dopo, no."
        ],
        prossimo: "c5_tenere"
      },

      c5_tenere: {
        tipo: "ordine_dato", luogo: "Venosa", anno: "10 aprile 1861, la sera", titolo: "La città è nostra",
        testo: [
          "Nel castello c'erano quattordici prigionieri, e avevo dato la parola. C'era un magazzino di grano, con la gente davanti. Per le strade i miei entravano e uscivano dalle porte degli altri. E i signori mi aspettavano a cena, con la tovaglia.",
          "Dove si metteva Ninco Nanco non si avvicinava nessuno. Savino gli affamati li conosceva: era uno di loro. Arcangelo camminava con le pezze ai piedi, perché le scarpe del re le aveva consumate tornando a casa, e i piedi li guardava a tutti. Al castello lui non lo volevo: tra i prigionieri c'era uno con cui aveva un conto.",
          { se: { flag: "c5_sabatino_morto" }, testo: "Savino ascoltava. Da Ripacandida non mi aveva più guardato in faccia." },
          "«Generale», disse Arcangelo, «che facciamo?»"
        ],
        persone: ["ninco_nanco", "c5_arcangelo", "c5_savino", "io"],
        compiti: [
          { id: "castello", etichetta: "stare al castello coi prigionieri", frase: "stai al castello, coi prigionieri", frase_io: "sto al castello, coi prigionieri", solo: ["ninco_nanco", "c5_savino", "io"], unico: true },
          { id: "grano", etichetta: "aprire il magazzino e dare il grano", frase: "apri il magazzino e dai il grano alla gente", frase_io: "apro il magazzino e do il grano alla gente", unico: true },
          { id: "strade", etichetta: "girare per le strade", frase: "giri per le strade e li fai uscire dalle case", frase_io: "giro per le strade e li faccio uscire dalle case" },
          { id: "tavola", etichetta: "andare a cena dai signori", frase: "vai a cena dai signori", frase_io: "vado a cena dai signori", solo: ["io"] }
        ],
        modi: [{ id: "mani", etichetta: "non si tocca nessuno", frase: "e non si tocca nessuno" }],
        obbligatori: ["castello", "grano"],
        repliche: {
          ninco_nanco: {
            castello: "«Quattordici», dice. Li ha già contati.",
            grano: "«Glielo devo dare o glielo devo togliere?»",
            strade: "«E se non escono?»"
          },
          c5_arcangelo: {
            grano: "«Agli ordini.» Si guarda i piedi e va.",
            strade: "«Casa per casa?» Si guarda i piedi e va."
          },
          c5_savino: {
            castello: "«E che gli dico?» Poi va a cercare un secchio, per portargli l'acqua.",
            grano: "«Quella è gente che conosco», dice. «È peggio.»",
            strade: "«Io? Quelli hanno bevuto.»"
          }
        },
        // La sorte del calzolaio si decide qui e non si dice: Carmine quella notte non la vede.
        // Si salva se l'ordine diceva «non si tocca nessuno», o se gli uomini ci tengono (banda alta).
        esiti: [
          { se: { tutti: [{ non: { modo: { c5_arcangelo: "mani" } } }, { non: { qualita: ["banda", ">=", 6] } }, { assegna: { ninco_nanco: "castello" } }] },
            testo: SERA_DI_VENOSA, effetti: [{ flag: "c5_eligio_morto" }, { flag: "c5_tredici" }] },
          { se: { tutti: [{ non: { modo: { c5_arcangelo: "mani" } } }, { non: { qualita: ["banda", ">=", 6] } }] },
            testo: SERA_DI_VENOSA, effetti: [{ flag: "c5_eligio_morto" }] },
          { se: { assegna: { ninco_nanco: "castello" } },
            testo: SERA_DI_VENOSA, effetti: [{ flag: "c5_tredici" }] },
          { testo: SERA_DI_VENOSA }
        ],
        prossimo: "c5_morti"
      },

      c5_morti: {
        tipo: "scelta", luogo: "Portoferraio, il carcere", anno: "primi anni del Novecento", titolo: "Tre nomi",
        immagine: vignetta("portoferraio"),
        testo: [
          "Fin qui ho dettato svelto. Adesso il signore mi ferma. «A Venosa ci furono dei morti», dice. Prende un foglio e legge. Il dottor Nitti, medico, vecchio. Un contadino, Ghiura. E un ragazzo, il figlio di Montrone, quello che faceva l'orefice.",
          "«Lei dov'era?»",
          { se: { ordinato: ["c5_tenere", "io", "tavola"] }, testo: "A tavola. C'era la tovaglia. Mi ricordo il padrone di casa che versava il vino, e che fuori si gridava." },
          { se: { non: { ordinato: ["c5_tenere", "io", "tavola"] } }, testo: "Da un'altra parte. Quella notte, dovunque stessi, ero sempre da un'altra parte." }
        ],
        opzioni: [
          { id: "scrivete", etichetta: "«Scriveteli. Coi nomi.»",
            testo: ["Li scrive. Poi mi chiede se ce ne furono altri. «Altri sì», dico. «Ma i nomi non me li», e non finisco.", "Il signore aspetta un poco, poi mette il punto lui."],
            effetti: [{ qualita: ["cuore", 1] }, { memoria: "Nitti, Ghiura, il ragazzo Montrone. Li ho fatti scrivere." }] },
          { id: "non_sapevo", etichetta: "«Non lo sapevo.»",
            testo: ["«Ma era lei il generale», dice lui. «E il ragazzo aveva dodici anni. Così è scritto qui.»", "A dodici anni io portavo le pecore, gli rispondo. Non so perché l'ho detto. Non c'entra niente, e lui l'ha scritto."],
            effetti: [{ qualita: ["ombra", 1] }, { memoria: "Dei tre morti di Venosa ho detto: non lo sapevo." }] },
          { id: "fermai", se: { non: { ordinato: ["c5_tenere", "io", "tavola"] } }, etichetta: "«Appena lo seppi corsi a fermarli.»",
            testo: ["E corro, mentre lo dico. Mi viene il fiato corto per davvero. Il medico lo trovo in piedi sulla porta. I miei abbassano le scuri, e lui mi ringrazia.", "Il signore ha scritto tutto. Poi guarda il foglio suo. «Qui è morto», dice."],
            effetti: [{ qualita: ["ombra", 1] }, { memoria: "Nel ricordo il medico di Venosa sta in piedi sulla porta, e mi ringrazia." }] }
        ],
        prossimo: "c5_carte_venosa"
      },

      c5_carte_venosa: {
        tipo: "carte", titolo: "Venosa, tre morti in due modi", anno: "10 aprile 1861", immagine: vignetta("carte"),
        voci: [
          { chi: "Basilide Del Zio, medico dei distaccamenti militari", fonte: "Il brigante Crocco e la sua autobiografia, 1903, pp. 129–130", tono: "accusatorio", etichetta: "controverso",
            testo: ["I cittadini si difesero sulle barricate, finché non furono sopraffatti. Il vecchio dottor Nitti fu ucciso a colpi di scure e di fucile, perché la famiglia stava con l'Italia. Ghiura era fuori paese: gli chiesero chi viva, rispose *viva Garibaldi*, e morì. Il giovane Montrone fu ucciso per l'oro del padre."] },
          { chi: "Marco Monnier, scrittore", fonte: "Notizie storiche documentate sul brigantaggio, 1862", tono: "accusatorio", etichetta: "controverso",
            testo: ["Ghiura fu fucilato in piazza, perché aveva esitato a gridare *viva Francesco II*. Il figlio di Montrone aveva dodici anni, e lo uccisero davanti al padre. Una giovane, per sfuggire a un brigante, si gettò dalla finestra."] },
          { chi: "Carmine Crocco", fonte: "Autobiografia, 1903", tono: "indulgente", etichetta: "controverso",
            testo: ["Della presa della città scrive che fu «un attacco incruente». Dei quattro giorni dopo, che lui e i suoi rimasero a Venosa «spogliando, depredando, imponendo taglie, distruggendo uomini e case». Di quegli uomini, nelle sue memorie, non c'è un nome."] },
          { chi: "Carmine Pinto, storico", fonte: "Il brigante e il generale, 2022, «Il generale dei briganti»", tono: "neutro", etichetta: "controverso",
            testo: ["Scrive che i briganti avevano indicazioni precise. La risposta *viva Garibaldi* lui la mette in bocca al dottor Nitti. Il figlio Vincenzo guidava la difesa della città."] },
          { chi: "Questa partita", tono: "neutro", etichetta: "inventato",
            testo: [
              { se: { ordinato: ["c5_tenere", "io", "tavola"] }, testo: "Crocco, quella notte, cenava dai signori." },
              { se: { non: { ordinato: ["c5_tenere", "io", "tavola"] } }, testo: "Crocco, quella notte, diede degli ordini, e non bastarono." },
              { se: { scelto: ["c5_morti", "fermai"] }, testo: "Che corse a fermarli lo dice il vecchio, oggi. Nelle fonti che abbiamo letto non c'è." },
              "Nitti, Ghiura e Montrone muoiono comunque."
            ] }
        ],
        sblocca: ["c5_arch_venosa", "c5_arch_ninco", "c5_arch_forze"], prossimo: "c5_mappa"
      },

      // ------------------------------------- c5_ep_scarpe, «Le scarpe nuove»
      c5_rapporti: {
        tipo: "scelta", luogo: "Venosa, il castello", anno: "11 aprile 1861, mattina", titolo: "Tutto a posto",
        immagine: vignetta("c5_scarpe"),
        testo: [
          "La mattina vennero a riferire. Io stavo seduto e loro in piedi. Era la prima volta.",
          "«Tutto a posto, generale», disse Arcangelo. «Un po' di grida, qualche porta. Niente di più.» Aveva un paio di scarpe nuove. Vide che le guardavo. «Pagate», disse.",
          { se: { flag: "c5_eligio_morto" }, testo: "Erano di cuoio buono, cucite bene. A ogni passo il tallone gli usciva di due dita." },
          { se: { non: { flag: "c5_eligio_morto" } }, testo: "Erano di cuoio buono, cucite bene. Gli andavano precise." },
          { se: { flag: "c5_tredici" }, testo: "«Tredici», disse Ninco Nanco. La sera erano quattordici. «Uno l'ho mandato a casa. Gridava, non si poteva dormire.» Mentre lo diceva puliva il coltello." },
          { se: { non: { flag: "c5_tredici" } }, testo: "Al castello i prigionieri erano quattordici, come la sera prima." },
          "Fuori dalla porta ce n'erano altri venti, e ognuno voleva qualcosa. Avevo tempo per una domanda."
        ],
        opzioni: [
          { id: "bene", etichetta: "«Bene. Andate.»",
            testo: ["Arcangelo salutò alla militare e uscì. Le scarpe nuove si sentirono per tutta la scala.", "Avevano detto tutto a posto. A me serviva che fosse tutto a posto."],
            effetti: [{ qualita: ["testa", -1] }, { memoria: "«Tutto a posto, generale.» Dissi: bene." }] },
          { id: "scarpe", etichetta: "«Arcangelo, chi te le ha fatte, le scarpe?»",
            testo: [
              { se: { flag: "c5_eligio_morto" }, testo: "«Un calzolaio, sotto l'arco. Eligio.»" },
              { se: { flag: "c5_eligio_morto" }, testo: "«E la misura non te l'ha presa?»" },
              { se: { flag: "c5_eligio_morto" }, testo: "Si guardò i piedi. Ci mise un poco. «Non ha fatto in tempo», disse." },
              { se: { flag: "c5_eligio_morto" }, testo: "Nella stanza non parlò nessuno. Fuori bussavano. «Vai», gli dissi. E lui andò." },
              { se: { non: { flag: "c5_eligio_morto" } }, testo: "«Un calzolaio, sotto l'arco. Eligio. Mi ha preso la misura con lo spago, dice che ho il piede da signore.»" },
              { se: { non: { flag: "c5_eligio_morto" } }, testo: "Continuavo a guardarlo. «Pagate a metà», disse allora. «L'altra metà gli ho detto che la dà il re.»" }
            ],
            effetti: [{ qualita: ["testa", 1] }, { memoria: "Chiesi ad Arcangelo chi gli aveva fatto le scarpe." }] },
          { id: "prigioniero", se: { flag: "c5_tredici" }, etichetta: "«Ninco, il quattordicesimo dov'è?»",
            testo: ["Smise di pulire il coltello. «A casa sua. L'ho detto.»", "Non gli credetti, e lui se ne accorse. Chiuse il coltello e uscì senza salutare. Arcangelo, dietro di lui, camminava svelto."],
            effetti: [{ legame: ["ninco_nanco", -2] }, { memoria: "A Ninco Nanco ho chiesto del quattordicesimo, e non gli ho creduto." }] }
        ],
        prossimo: "c5_scarpe"
      },

      c5_scarpe: {
        tipo: "scelta", luogo: "Venosa, l'uscita della città", anno: "14 aprile 1861", titolo: "La misura",
        testo: [
          "Restammo quattro giorni. Il 14 mettemmo in fila i muli e uscimmo.",
          { se: { flag: "c5_tredici" }, testo: "Su una porta c'era un uomo in camicia. Appena vide Ninco Nanco corse dentro. Era il quattordicesimo, vivo, e gridava ancora. Ninco Nanco non disse niente. Si voltò verso di me e aspettò che lo guardassi." },
          { se: { flag: "c5_eligio_morto" }, testo: "Più avanti c'era una donna con una forma di legno in mano, di quelle che servono ai calzolai per tenere la misura di un piede. Guardava le scarpe ai miei, uno per uno, mentre passavano. Mi fermò il cavallo. «Sono la figlia di Eligio, il calzolaio», disse. «Chi è stato?»" },
          { se: { tutti: [{ flag: "c5_eligio_morto" }, { scelto: ["c5_rapporti", "scarpe"] }] }, testo: "Io lo sapevo da tre giorni." },
          { se: { tutti: [{ flag: "c5_eligio_morto" }, { non: { scelto: ["c5_rapporti", "scarpe"] } }] }, testo: "Mi venne in mente Arcangelo, col tallone che usciva dalla scarpa. L'avevo visto la prima mattina." },
          { se: { non: { flag: "c5_eligio_morto" } }, testo: "Più avanti un vecchio col grembiule di cuoio si piantò davanti al mio cavallo. Era Eligio, il calzolaio. «Generale, c'è un paio di scarpe», disse. «Metà me l'ha pagata quello là. L'altra metà dice che me la dà il re.»" },
          { se: { tutti: [{ non: { flag: "c5_eligio_morto" } }, { non: { scelto: ["c5_rapporti", "scarpe"] } }] }, testo: "Allora Arcangelo le aveva pagate davvero. A metà, ma le aveva pagate. E io da tre giorni pensavo male." }
        ],
        opzioni: [
          { id: "dico", se: { flag: "c5_eligio_morto" }, etichetta: "«È stato uno dei miei.»",
            testo: ["Feci levare le scarpe ad Arcangelo, lì, davanti a tutti. Le mise per terra. La donna ne prese una, la girò, guardò la cucitura. Poi la posò accanto all'altra.", "«Non ero venuta per le scarpe», disse.", "Arcangelo fece la strada scalzo e non mi rivolse più la parola fino a Lavello. Altro, ad Arcangelo, non feci. Mi serviva."],
            effetti: [{ qualita: ["cuore", 1] }, { legame: ["c5_arcangelo", -2] }, { legame: ["c5_savino", 1] }, { memoria: "Le scarpe di Eligio posate per terra, una accanto all'altra." }] },
          { id: "nego", se: { tutti: [{ flag: "c5_eligio_morto" }, { non: { scelto: ["c5_rapporti", "scarpe"] } }] }, etichetta: "«Non ne so niente.»",
            testo: ["Lo dissi da sopra il cavallo. E non era una bugia. Nessuno me l'aveva detto, e io non l'avevo chiesto.", "Lei tornò a guardare i piedi. Eravamo in tanti. Quando arrivò ad Arcangelo, io ero già passato."],
            effetti: [{ flag: "c5_non_ho_chiesto" }, { flag: "c5_negato" }, { qualita: ["cuore", -1] }, { memoria: "Una donna con una forma di legno in mano. «Non ne so niente.»" }] },
          { id: "nego_sapendo", se: { tutti: [{ flag: "c5_eligio_morto" }, { scelto: ["c5_rapporti", "scarpe"] }] }, etichetta: "«Non ne so niente.»",
            testo: ["Lo dissi da sopra il cavallo, con la voce ferma. Arcangelo mi sentì. Da allora mi salutò con più rispetto.", "Lei tornò a guardare i piedi. Eravamo in tanti. Quando arrivò ad Arcangelo, io ero già passato."],
            effetti: [{ flag: "c5_negato" }, { qualita: ["cuore", -1] }, { memoria: "Una donna con una forma di legno in mano. «Non ne so niente», e lo sapevo." }] },
          { id: "ducati", se: { flag: "c5_eligio_morto" }, etichetta: "Le faccio dare dei ducati e passo avanti",
            testo: ["Glieli portò Savino. Lei non chiuse la mano, e i ducati finirono per terra. Si chinarono i miei, a raccoglierli.", "Arcangelo passò con gli altri. Guardava avanti."],
            effetti: [{ qualita: ["cuore", -1] }, { legame: ["c5_savino", -1] }, { memoria: "I ducati per terra, a Venosa, e i miei che li raccoglievano." }] },
          { id: "pago", se: { non: { flag: "c5_eligio_morto" } }, etichetta: "Gli pago l'altra metà",
            testo: ["Gli contai i carlini in mano. Li contò anche lui. Poi mi guardò gli stivali. «Quelli non li ho fatti io», disse. «Si vede.»"],
            effetti: [{ qualita: ["cuore", 1] }, { legame: ["c5_savino", 1] }, { memoria: "Mezzo paio di scarpe, pagato a Eligio." }] },
          { id: "re", se: { non: { flag: "c5_eligio_morto" } }, etichetta: "«Allora aspettate il re.»",
            testo: ["Risero tutti. Lui no. Non si spostò, e la colonna gli dovette girare intorno, muli compresi."],
            effetti: [{ qualita: ["cuore", -1] }, { legame: ["c5_arcangelo", 1] }, { memoria: "Eligio in mezzo alla strada, coi muli che gli giravano intorno." }] }
        ],
        prossimo: "c5_mappa"
      },

      // ----------------------------------- c5_ep_lavello, «Chi ruba è morto»
      c5_lavello: {
        tipo: "narrazione", luogo: "Lavello", anno: "14 aprile 1861", titolo: "Cinquecento ducati",
        testo: [
          "Usciti da Venosa, la sera eravamo a Lavello. Un uomo, Bagnoli, fu ucciso a colpi di pistola. Le case, fu come a Venosa. Poi misi il bando: chi ruba è morto.",
          "Dalla cassa del comune presi cinquecento ducati. Ce n'erano settemila. Il cassiere volle mettere a verbale che glieli toglievo con la forza, e io aspettai in piedi che finisse di scrivere.",
          "In carcere c'erano ventisette liberali, gente che stava col governo nuovo. Dovevano essere fucilati la mattina dopo. La mattina dopo mi chiamarono a Melfi, di corsa, e nella fretta non se ne fece niente. Se volete scrivere che li ho salvati io, scrivetelo."
        ],
        prossimo: "c5_polvere"
      },

      c5_polvere: {
        tipo: "scelta", luogo: "Portoferraio, il carcere", anno: "primi anni del Novecento", titolo: "Chi ruba è morto",
        immagine: vignetta("portoferraio"),
        testo: [
          "«E dopo il bando», chiede il signore, «rubò più nessuno?»",
          "Uno di Atella, gli dico. Aveva svuotato una casa, e per giunta la casa di uno che teneva per il re nostro.",
          "«E lo fece fucilare?»",
          "Ha già la penna sul foglio. Questa la vuole."
        ],
        opzioni: [
          { id: "davvero", etichetta: "«Davanti a tutti.»",
            testo: ["Scrive, contento. Dice che combacia col mio libro. Per forza, gli dico: il libro l'ho scritto io."],
            effetti: [{ qualita: ["paura", 1] }] },
          { id: "finta", se: { qualita: ["paura", "<", 6] }, etichetta: "«Con la polvere, senza la palla.»",
            testo: ["Alza la testa. «Per finta?» Per finta, dico. Però quello non lo sapeva. Cadde per terra lo stesso, e si toccava il petto per cercare il buco."],
            effetti: [{ qualita: ["paura", -1] }] },
          { id: "bianco", etichetta: "«In uno dei due modi. Scegliete voi.»",
            testo: ["«Quali due modi?», chiede. Con la palla o senza, gli dico. Non sceglie. Lascia mezza riga bianca, e va a capo."] }
        ],
        prossimo: "c5_carte_lavello"
      },

      c5_carte_lavello: {
        tipo: "carte", titolo: "Il fucilato", anno: "aprile 1861", immagine: vignetta("carte"),
        voci: [
          { chi: "Carmine Crocco", fonte: "Autobiografia, 1903", tono: "indulgente", etichetta: "controverso",
            testo: ["Racconta di aver fatto fucilare in pubblico, a Melfi, un uomo di Atella, che aveva saccheggiato la casa di un sostenitore dei Borbone."] },
          { chi: "Marco Monnier, scrittore", fonte: "Notizie storiche documentate sul brigantaggio, 1862", tono: "accusatorio", etichetta: "controverso",
            testo: ["Racconta di un condannato fucilato con la polvere sola, a Lavello: uno spettacolo, insomma, senza il morto."] },
          { chi: "Crocco e Monnier, a confronto", fonte: "Autobiografia, 1903; Notizie storiche documentate, 1862", tono: "neutro", etichetta: "controverso",
            testo: ["Monnier scrive di un uomo ucciso a pistolettate, Pietro Bagnoli, e di cinquecento ducati presi dalla cassa del comune. Crocco, di Lavello, scrive solo di aver raccolto «quel poco che ci fu dato trovare»."] },
          { chi: "Questa partita", tono: "neutro", etichetta: "inventato",
            testo: [
              { se: { scelto: ["c5_polvere", "davvero"] }, testo: "Il vecchio ha dato la versione del suo libro." },
              { se: { scelto: ["c5_polvere", "finta"] }, testo: "Il vecchio ha dato una versione che somiglia a quella di Monnier. Nel suo libro ce n'è un'altra." },
              { se: { scelto: ["c5_polvere", "bianco"] }, testo: "Sul quaderno c'è mezza riga bianca." }
            ] }
        ],
        sblocca: ["c5_arch_lavello"], prossimo: "c5_mappa"
      },

      // -------------------------------------- c5_ep_melfi, «Il velluto verde»
      c5_ingresso: {
        tipo: "scelta", luogo: "Melfi", anno: "15 aprile 1861, la sera", titolo: "Il velluto verde",
        immagine: vignetta("c5_melfi"),
        effetti: [{ incontra: "caruso" }, { archivio: "c5_arch_caruso" }, { memoria: "I signori di Melfi sulla scala, col cappello in mano." }],
        testo: [
          "Questa la vedo meglio di stamattina. Due carrozze coi preti, mandate incontro a me, e una divisa di velluto verde. Le campane, la musica, le donne che buttano fiori dalle finestre. Mettetelo tutto.",
          "Sulla scala del palazzo stavano i signori, con un Aquilecchia di Melfi che faceva da capo del governo. Avevano il cappello in mano. Per me.",
          { se: { fatto: ["cappello", "obbedito"] }, testo: "Da ragazzo, una domenica, davanti a gente così il cappello me l'ero levato io. L'aveva detto mio padre, e l'avevo fatto." },
          { se: { fatto: ["cappello", "a_modo_tuo"] }, testo: "Da ragazzo, una domenica, ero uscito senza cappello, per non dovermelo levare davanti a gente così. Loro se l'erano portato apposta." },
          { se: { fatto: ["cappello", "disobbedito"] }, testo: "Da ragazzo, una domenica, davanti a gente così il cappello me l'ero tenuto in testa. Me ne ricordai salendo." },
          { se: { tutti: [{ fatto: ["c5_lista", "disobbedito"] }, { detto: ["c5_lista", "bugia"] }] }, testo: "C'era anche il signore della lista. «Tutti a memoria, vero?», mi disse all'orecchio, e sorrideva, perché c'era gente." },
          { se: { tutti: [{ fatto: ["c5_lista", "disobbedito"] }, { non: { detto: ["c5_lista", "bugia"] } }] }, testo: "C'era anche il signore della lista. Quella casa di Venosa non la nominò. Mi disse solo che la porta era nuova." },
          { se: { tutti: [{ episodio: "c5_ep_lista" }, { non: { fatto: ["c5_lista", "disobbedito"] } }] }, testo: "C'era anche il signore della lista. Stavolta il fazzoletto lo teneva in tasca." },
          "In fondo, appoggiato al muro, uno non gridava viva nessuno. Guardava i cavalli. Giuseppe Caruso, guardiano di campi. Dicevano che aveva sparato a un milite, e che non poteva più tornare a casa. «Sono duecento», mi disse. «Sei zoppicano.»",
          "Il signore ha una carta sotto il gomito. «Qui dice che Melfi si era sollevata da sola, tre giorni prima. Non la prese lei.»"
        ],
        opzioni: [
          { id: "aperta", etichetta: "«No. La trovai aperta.»",
            testo: ["Avevano già fatto a pezzi i ritratti di Garibaldi e di Vittorio Emanuele, e di un lenzuolo una bandiera. Io dovevo solo entrare. Il velluto mi stava largo di spalle: l'avevano cucito senza avermi mai visto."],
            effetti: [{ memoria: "Il velluto verde, largo di spalle." }] },
          { id: "presa", etichetta: "«La presi io. Scrivete così.»",
            testo: ["E la prendo. Entro per primo, a cavallo, col velluto già addosso, e la porta della città cade prima che la tocchi. Dietro di me non c'è nessuno. Non ce n'è bisogno.", "Il signore mi lascia finire. Poi chiede chi me l'aveva dato, il velluto, se la città era ancora da prendere."],
            effetti: [{ qualita: ["ombra", 1] }, { memoria: "Nel ricordo la porta di Melfi cade prima che la tocchi." }] },
          { id: "alto", se: { qualita: ["ombra", ">=", 6] }, etichetta: "«Quello a cavallo era più alto di me.»",
            testo: ["Lo guardo salire la scala. Ha le spalle larghe e non si volta. I signori si inchinano a lui. Io gli vado dietro a piedi, e nessuno mi vede.", "Il signore chiede di chi parlo. Del generale, gli dico. Scrivete."],
            effetti: [{ memoria: "Il generale sale la scala, e io gli vado dietro a piedi." }] }
        ],
        prossimo: "c5_terra"
      },

      c5_terra: {
        tipo: "scelta", luogo: "Melfi, il palazzo", anno: "15 aprile 1861, la notte", titolo: "Da dove si comincia",
        testo: [
          "Eravamo ancora a tavola quando salì Savino, con una ventina di contadini dietro. Lui la scure l'aveva lasciata giù, e non sapeva dove mettere le mani.",
          { se: { scelto: ["c5_cerchio", "terra"] }, testo: "«Nel bosco hai detto tutta», mi disse. «Volevamo sapere da dove si comincia.»" },
          { se: { scelto: ["c5_cerchio", "re"] }, testo: "«Hai detto che il re è sbarcato», mi disse. «Volevamo sapere se gli si può chiedere la terra.»" },
          { se: { scelto: ["c5_cerchio", "carlini"] }, testo: "«I carlini finiscono», mi disse. «Volevamo sapere della terra.»" },
          "I signori smisero di mangiare. I padroni della terra stavano seduti a tavola con me.",
          "«Generale, una cosa per volta», mi disse piano uno di loro. Savino aspettava."
        ],
        opzioni: [
          { id: "dopo", etichetta: "«Prima si vince. La terra quando torna il re.»",
            testo: ["Savino fece sì con la testa. «Quando torna il re», spiegò agli altri scendendo. Uno, sulla scala, si mise a ridere.", "A tavola ripresero a mangiare."],
            effetti: [{ qualita: ["banda", -1] }, { legame: ["c5_savino", -1] }, { memoria: "«Quando torna il re», spiegava Savino scendendo le scale." }] },
          { id: "prendete", etichetta: "«È vostra. Andate a prenderla.»",
            testo: ["Di sotto fecero festa. Di sopra non parlò più nessuno, e uno alla volta si ricordarono tutti che era tardi.", "La mattina dopo Savino tornò. La terra l'avevano trovata, era già seminata, col guardiano. «E la carta?», mi chiese. «Quando voi ve ne andate, noi che carta facciamo vedere?»", "Non seppi che dirgli. Di quella carta, a me, non aveva parlato nessuno."],
            effetti: [{ qualita: ["testa", -1] }, { legame: ["c5_savino", 1] }, { legame: ["c5_comitato", -2] }, { memoria: "«Quando voi ve ne andate, noi che carta facciamo vedere?»" }] },
          { id: "loro", etichetta: "«Chiedetela a loro. Stanno tutti qui.»",
            testo: ["Savino li guardò a uno a uno. Per qualcuno ci aveva zappato. Nessuno disse di no. Dissero che bisognava vedere, misurare, sentire l'avvocato.", "Lui ascoltò fino in fondo, col cappello in mano. Io stavo lì, vestito di velluto verde, e mi guardavo le maniche."],
            effetti: [{ qualita: ["testa", 1] }, { legame: ["c5_comitato", -1] }, { memoria: "Vedere, misurare, sentire l'avvocato." }] },
          // Solo per chi ha la testa, o ha imparato nel capitolo 4 a non credere alle promesse
          { id: "carta", se: { uno: [{ qualita: ["testa", ">=", 6] }, { tratto: "diffidare" }] }, etichetta: "«Savino da qui esce con un foglio. Firmato da voi.»",
            testo: ["Portarono il calamaio. Portarono pure la carta, buona. Il primo disse che toccava al più anziano. Il più anziano disse che senza notaio non valeva.", "Il foglio rimase in mezzo al tavolo, bianco. Savino se lo prese lo stesso, lo piegò e se lo mise in petto. Non sapeva leggere."],
            effetti: [{ qualita: ["testa", 1] }, { legame: ["c5_savino", 1] }, { legame: ["c5_comitato", -1] }, { memoria: "Un foglio bianco, piegato, in petto a Savino." }] }
        ],
        prossimo: "c5_carte_terra"
      },

      c5_carte_terra: {
        tipo: "carte", titolo: "Per chi si combatteva", anno: "aprile 1861", immagine: vignetta("carte"),
        voci: [
          { chi: "Carmine Crocco", fonte: "Autobiografia, 1903", tono: "indulgente", etichetta: "controverso",
            testo: ["Scrive: «ai contadini facevo balenare la certezza di guadagnare i feudi dei loro padroni». E di Francesco II, il re di cui portava la bandiera, aggiunge tra parentesi: «(da me costantemente aborrito)»."] },
          { chi: "Basilide Del Zio, medico dei distaccamenti militari", fonte: "Il brigante Crocco e la sua autobiografia, 1903", tono: "accusatorio", etichetta: "controverso",
            testo: ["Scrive che Melfi insorse il 12 aprile: Crocco arrivò il 15. E sulla bandiera taglia corto: «Il brigante politico è una menzogna»."] },
          { chi: "Giuseppe Massari, deputato, per la commissione d'inchiesta", fonte: "Relazione alla Camera, 1863", tono: "neutro", etichetta: "documentato",
            testo: ["Scrive: «Il brigantaggio diventa in tal guisa la protesta selvaggia e brutale della miseria contro antiche secolari ingiustizie.»"] },
          { chi: "Giacinto De Sivo, storico borbonico", fonte: "I Napolitani al cospetto delle nazioni civili, 1861", tono: "indulgente", etichetta: "controverso",
            testo: ["Scrive a nome di chi combatteva per il re: «Dicono che combattiamo per rapire. Rapire a' Piemontesi che non han nulla, e tutto ci han rapito?»"] },
          { chi: "Francesco Saverio Nitti, economista e politico", fonte: "Eroi e briganti, 1899", tono: "neutro", etichetta: "controverso",
            testo: ["Del popolo di quegli anni scrive: «Odiava sopra tutto i ricchi, e riteneva che il nuovo regime fosse tutto a loro benefizio.»"] },
          { chi: "Questa partita", tono: "neutro", etichetta: "inventato",
            testo: [
              { se: { scelto: ["c5_ingresso", "aperta"] }, testo: "Il vecchio ha detto che trovò Melfi aperta. Le carte dicono lo stesso." },
              { se: { scelto: ["c5_ingresso", "presa"] }, testo: "Il vecchio ha detto che Melfi la prese lui. La città era insorta tre giorni prima." },
              { se: { scelto: ["c5_ingresso", "alto"] }, testo: "Il generale di oggi è più alto del vecchio che lo racconta. Trovò una città già insorta." },
              { se: { scelto: ["c5_cerchio", "terra"] }, testo: "Nel bosco Crocco ha promesso la terra, senza averla." },
              { se: { scelto: ["c5_cerchio", "re"] }, testo: "Nel bosco Crocco ha promesso il re, senza crederci." },
              { se: { scelto: ["c5_cerchio", "carlini"] }, testo: "Nel bosco Crocco ha promesso sei carlini al giorno. Gli hanno chiesto la terra lo stesso." }
            ] }
        ],
        sblocca: ["c5_arch_terra", "c5_arch_melfi", "c5_arch_sbandati"], prossimo: "c5_mappa"
      },

      // ------------------------------------- c5_ep_barile, «Di chi sei figlio»
      c5_battaglia: {
        tipo: "scelta", luogo: "Barile", anno: "16 aprile 1861", titolo: "Di chi sei figlio",
        testo: [
          "Il 16 ci vennero addosso, a Barile. Due compagnie di soldati, che si erano messe a Rionero, e con loro le guardie nazionali di San Fele, di Muro, di Bella. Quelli abitavano dietro la montagna. Da un muro all'altro si gridavano di chi erano figli, e poi si sparavano.",
          { se: { flag: "c5_scappati" }, testo: "C'erano anche i militi che a Ripacandida ci erano usciti dagli orti. I fucili che ci mancavano li avevano loro." },
          "Durò sette ore. Le case bruciarono. Ai giudici dissi che era stata la plebaglia dei paesi, che ne approfittava. Il signore cerca il foglio e lo trova: ho detto proprio così. La plebaglia. Io.",
          "Barile la perdemmo. Rionero non la prendemmo: uno dei miei ci provò, ma dentro c'erano i soldati. Era il paese mio.",
          "«E lei?», dice il signore."
        ],
        opzioni: [
          { id: "melfi", se: { qualita: ["ombra", "<", 6] }, etichetta: "«Io stavo a Melfi, col velluto addosso.»",
            testo: ["Il resto me lo raccontarono. La sera ne riportarono una parte, sui carri. Mi misi a contarli. Arrivai a ventisei, e", "«Ventisei?», chiede il signore.", "Centocinquanta, tra morti e feriti, dicono i libri. Scrivete come i libri."],
            effetti: [{ memoria: "I carri di Barile. Contai fino a ventisei." }] },
          { id: "non_so", se: { qualita: ["ombra", ">=", 6] }, etichetta: "«Non lo so più, dov'ero.»",
            testo: ["Vedo la strada di Barile, col fumo. E vedo la scala di Melfi, coi signori. Sto in tutte e due, vestito uguale.", "«Una delle due è scritta», dice lui. Allora leggetemela voi, gli dico."],
            effetti: [{ memoria: "Il 16 aprile sto a Barile e sto a Melfi, vestito uguale." }] },
          { id: "cero", etichetta: "«In mezzo alla strada, davanti a tutti.»",
            testo: ["Ci sono. Il velluto è strappato su una spalla, il cavallo me l'hanno ammazzato e combatto a piedi. Grido di chi sono figlio, e di là uno abbassa il fucile.", "«E allora come mai fu persa?», chiede il signore.", "Perché a un certo punto non c'ero più, gli dico. Nemmeno io lo capisco bene."],
            effetti: [{ qualita: ["ombra", 1] }, { memoria: "Nel ricordo sto a Barile, a piedi, col velluto strappato." }] }
        ],
        prossimo: "c5_carte_barile"
      },

      c5_carte_barile: {
        tipo: "carte", titolo: "Dov'era il generale", anno: "16 aprile 1861", immagine: vignetta("carte"),
        voci: [
          { chi: "Basilide Del Zio, medico dei distaccamenti militari", fonte: "Il brigante Crocco e la sua autobiografia, 1903, pp. 132–133", tono: "accusatorio", etichetta: "documentato",
            testo: ["Riporta le parole di Crocco ai giudici: «Io però trovandomi in Melfi, non presi, nè poteva prendere alcuna parte a quei conflitti». E aggiunge: «Ed è vero». Delle case bruciate dà la colpa ai briganti e a una parte dei paesani insieme."] },
          { chi: "Marco Monnier, scrittore", fonte: "Notizie storiche documentate sul brigantaggio, 1862", tono: "neutro", etichetta: "documentato",
            testo: ["Pubblica una lettera firmata da Crocco. È datata Melfi, 16 aprile 1861."] },
          { chi: "Carmine Pinto, storico", fonte: "Il brigante e il generale, 2022, «Il generale dei briganti»", tono: "neutro", etichetta: "controverso",
            testo: ["Racconta la battaglia vista da Rionero. Crocco ci mandò due dei suoi, Romaniello e Mastronardi, e furono respinti. Dentro il paese aspettava degli amici, che non si fecero vedere."] },
          { chi: "Carmine Crocco, nel libro", fonte: "Autobiografia, 1903", tono: "indulgente", etichetta: "controverso",
            testo: ["Racconta di aver preso Barile subito dopo Ripacandida, senza fatica. Della battaglia del 16 aprile non dice niente: né che ci fosse, né che non ci fosse."] },
          { chi: "Questa partita", tono: "neutro", etichetta: "inventato",
            testo: [
              { se: { scelto: ["c5_battaglia", "melfi"] }, testo: "Il vecchio e la lettera dicono la stessa cosa." },
              { se: { scelto: ["c5_battaglia", "non_so"] }, testo: "Il vecchio non sa più dov'era. La lettera sì." },
              { se: { scelto: ["c5_battaglia", "cero"] }, testo: "Nel racconto di oggi Crocco combatte a Barile. La lettera lo mette a Melfi." }
            ] }
        ],
        sblocca: ["c5_arch_barile"], prossimo: "c5_mappa"
      },

      // --------------------------------------------- c5_ep_mucchi, «I mucchi»
      c5_spartire: {
        tipo: "ordine_dato", luogo: "Melfi, il palazzo", anno: "17 aprile 1861, la notte", titolo: "I mucchi",
        immagine: vignetta("c5_mucchi"),
        testo: [
          "Prima di muoverci volevo pagare gli uomini. Trentamila ducati, hanno scritto. Nel ricordo il tavolo non finisce mai.",
          "Uno doveva contare a voce alta, uno fare i mucchi, uno stare alla porta. E uno portare alle famiglie la parte di chi era morto.",
          "Ninco Nanco era fuori, coi cavalli. Caruso aveva contato bestie tutta la vita, e per lui un uomo valeva il fucile che portava. Savino contava piano, però a lui credevano tutti.",
          { se: { tutti: [{ flag: "c5_eligio_morto" }, { non: { scelto: ["c5_scarpe", "dico"] } }] }, testo: "Arcangelo contava svelto. Ai piedi aveva sempre le scarpe nuove, e ormai non se le guardava più." },
          { se: { scelto: ["c5_scarpe", "dico"] }, testo: "Arcangelo contava svelto. Era scalzo, e dopo Venosa non scherzava più." },
          { se: { non: { flag: "c5_eligio_morto" } }, testo: "Arcangelo contava svelto, e per lui un esercito aveva i gradi, anche il nostro." },
          { se: { flag: "c5_sabatino_morto" }, testo: "Tra i morti da pagare c'era Sabatino." }
        ],
        persone: ["caruso", "c5_arcangelo", "c5_savino", "io"],
        compiti: [
          { id: "conta", etichetta: "contare a voce alta", frase: "conti i ducati a voce alta", frase_io: "conto i ducati a voce alta", unico: true },
          { id: "mucchi", etichetta: "fare i mucchi", frase: "fai i mucchi", frase_io: "faccio i mucchi", unico: true },
          { id: "porta", etichetta: "stare alla porta", frase: "stai alla porta e li fai entrare uno per volta", frase_io: "sto alla porta e li faccio entrare uno per volta", unico: true },
          { id: "morti", etichetta: "portare la parte dei morti", frase: "porti la parte dei morti alle famiglie", frase_io: "porto la parte dei morti alle famiglie", unico: true }
        ],
        repliche: {
          caruso: {
            conta: "Si tira su le maniche, perché gli vedano i polsi.",
            mucchi: "«Di più a chi ha il fucile», dice. Non è una domanda.",
            porta: "«Così li guardo in faccia.»",
            morti: "«Le strade le conosco. Ditemi le porte.»"
          },
          c5_arcangelo: {
            conta: "«I conti della compagnia li tenevo io.»",
            mucchi: "«Secondo il grado, come si deve.»",
            porta: "«Di guardia. Come una recluta.»",
            morti: "«Ci penso io, generale.» Lo dice subito."
          },
          c5_savino: {
            conta: "Tira fuori di tasca una manciata di fagioli. «Un fagiolo ogni dieci», dice.",
            mucchi: "«Uguali?», chiede. Poi si risponde da solo. «Uguali.»",
            porta: "«E se spingono?»",
            morti: "Si mette a ripetere i nomi sottovoce, per non scordarseli."
          }
        },
        esiti: [
          // Arcangelo, a cui per Eligio nessuno ha chiesto conto, mette le mani nei soldi. Se faccio paura, li rimette
          { se: { tutti: [{ flag: "c5_eligio_morto" }, { non: { scelto: ["c5_scarpe", "dico"] } }, { non: { assegna: { c5_arcangelo: "porta" } } }, { qualita: ["paura", ">=", 6] }] },
            testo: [
              { se: { assegna: { c5_arcangelo: "morti" } }, testo: "Arcangelo partì con la parte dei morti. A metà scala si fermò, tornò su e rimise sul tavolo un sacchetto. «Questo m'era rimasto attaccato», disse." },
              { se: { non: { assegna: { c5_arcangelo: "morti" } } }, testo: "Arcangelo faceva svelto. Alla fine c'erano ancora sei uomini in fila, e sul tavolo più niente. Non dissi una parola. Mi alzai, e basta. «Ecco dov'era», disse Arcangelo, e tirò fuori un sacchetto dalla giacca." },
              "Gli tremava la mano. Furono pagati tutti, fino all'ultimo, e nessuno rideva."
            ],
            effetti: [{ qualita: ["banda", 1] }, { legame: ["c5_arcangelo", -1] }, { memoria: "Arcangelo che rimette il sacchetto sul tavolo. Non gli avevo detto niente." }] },
          { se: { tutti: [{ flag: "c5_eligio_morto" }, { non: { scelto: ["c5_scarpe", "dico"] } }, { non: { assegna: { c5_arcangelo: "porta" } } }] },
            testo: [
              { se: { assegna: { c5_arcangelo: "conta" } }, testo: "Arcangelo contava svelto, con la voce sicura. Alla fine c'erano ancora sei uomini in fila, e sul tavolo più niente. «Mi sarà scappato un sacchetto», disse." },
              { se: { assegna: { c5_arcangelo: "mucchi" } }, testo: "Arcangelo faceva i mucchi svelto, con le spalle alla porta. Alla fine c'erano ancora sei uomini in fila, e sul tavolo più niente. Lui si teneva la giacca chiusa con la mano." },
              { se: { assegna: { c5_arcangelo: "morti" } }, testo: "Arcangelo partì con la parte dei morti e tornò che era ancora notte. «Consegnata», disse. Il cavallo era asciutto. Solo per arrivare a Barile e tornare ci vuole di più." },
              { se: { tutti: [{ assegna: { c5_arcangelo: "morti" } }, { flag: "c5_sabatino_morto" }] }, testo: "Savino mi chiese se a sua sorella era arrivata la parte di Sabatino. Gli dissi di sì." },
              "Nessuno disse la parola. Guardavano me, per capire se me n'ero accorto. Me n'ero accorto.",
              { se: { episodio: "c5_ep_scarpe" }, testo: "Ma avrei dovuto accorgermene a Venosa, e a Venosa ero passato avanti." },
              { se: { non: { episodio: "c5_ep_scarpe" } }, testo: "Guardai pure le scarpe, che erano nuove. Di chi erano non glielo chiesi." }
            ],
            effetti: [{ qualita: ["banda", -1] }, { legame: ["c5_savino", -2] }, { legame: ["c5_arcangelo", 1] }, { memoria: "Arcangelo e i conti che non tornavano. Me n'ero accorto." }] },
          // Caruso fa i mucchi: secondo il fucile
          { se: { assegna: { caruso: "mucchi" } },
            testo: [
              "Caruso fece i mucchi senza alzare la testa. Tre parti a chi aveva il fucile, due alla scure, una alla roncola. Non mancava un carlino.",
              "Quelli della scure guardavano il mucchio, poi guardavano la scure. A Venosa, sulle scale, c'erano saliti anche loro.",
              "«Il fucile costa», disse Caruso. Non aveva rubato nessuno, e uscirono scontenti più di metà."
            ].concat(PARTE_DEI_MORTI),
            effetti: [{ qualita: ["banda", -1] }, { legame: ["c5_savino", -1] }, { legame: ["caruso", 1] }, { memoria: "Tre parti al fucile, due alla scure, una alla roncola." }] },
          // Arcangelo fa i mucchi, onesto: secondo il grado
          { se: { assegna: { c5_arcangelo: "mucchi" } },
            testo: [
              "Arcangelo li fece secondo il grado, come nell'esercito: tanto ai capitani, tanto ai sergenti, tanto ai soldati. Il conto tornava preciso.",
              "Solo che capitani li avevamo fatti noi, quattro giorni prima, a voce. Uno di Rionero, rimasto soldato, chiese al cugino che cosa aveva fatto lui per essere sergente. Il cugino non lo sapeva."
            ].concat(PARTE_DEI_MORTI),
            effetti: [{ qualita: ["banda", -1] }, { legame: ["c5_savino", -1] }, { legame: ["c5_arcangelo", 1] }, { memoria: "I mucchi secondo il grado. E i gradi, dati a voce." }] },
          // Savino fa i mucchi: tutti uguali
          { se: { assegna: { c5_savino: "mucchi" } },
            testo: [
              "Savino li fece tutti uguali. Quello di Ninco Nanco come quello del ragazzo che teneva i muli. E il mio come il loro.",
              "Ninco Nanco entrò, guardò il tavolo e guardò me. «Siamo tutti generali», disse. Però se lo prese. Io pure, e mi costò.",
              "Quella notte, fuori, non si lamentò nessuno. Non era mai successo."
            ].concat(PARTE_DEI_MORTI),
            effetti: [{ flag: "c5_spartito_giusto" }, { tratto: "spartire" }, { qualita: ["banda", 1] }, { legame: ["c5_savino", 2] }, { legame: ["ninco_nanco", -1] }, { memoria: "Tutti i mucchi uguali. Anche il mio." }] },
          // Carmine fa i mucchi, Savino conta
          { se: { assegna: { io: "mucchi", c5_savino: "conta" } },
            testo: [
              "Savino contava coi fagioli, e ci mettemmo mezza notte. Ma ogni dieci diceva il numero forte, e quelli in fila lo ripetevano con lui.",
              "Io facevo i mucchi. Il mio lo feci più alto, e lo dissi: «Questo è il mio, perché comando io».",
              { se: { flag: "diviso" }, testo: "Come quella volta da ragazzo, con gli scudi del fiume. Allora eravamo in tre." },
              "Non protestò nessuno. L'avevano visto fare."
            ].concat(PARTE_DEI_MORTI),
            effetti: [{ flag: "c5_spartito_giusto" }, { tratto: "spartire" }, { qualita: ["banda", 1] }, { legame: ["c5_savino", 2] }, { memoria: "Savino che contava coi fagioli, e la fila che ripeteva il numero." }] },
          // Carmine fa i mucchi, conta un altro
          { testo: [
              { se: { assegna: { caruso: "conta" } }, testo: "Caruso contava come si contano le pecore quando passano dal cancello, toccandole. Non sbagliò." },
              { se: { assegna: { c5_arcangelo: "conta" } }, testo: "Arcangelo, con tutti gli occhi addosso, contò giusto. Svelto e giusto." },
              "Io facevo i mucchi. Il mio lo feci più alto, e lo dissi: «Questo è il mio, perché comando io».",
              { se: { flag: "diviso" }, testo: "Come quella volta da ragazzo, con gli scudi del fiume. Allora eravamo in tre." },
              { se: { qualita: ["banda", "<=", 2] }, testo: "Fuori qualcuno li ricontò al buio, con le dita. Tornavano. Ricontò lo stesso." },
              { se: { qualita: ["banda", ">", 2] }, testo: "Se li misero in tasca e uscirono. Fuori non li ricontò nessuno." }
            ].concat(PARTE_DEI_MORTI),
            effetti: [{ flag: "c5_spartito_giusto" }, { legame: ["c5_savino", 1] }, { memoria: "Il mio mucchio più alto, e detto davanti a tutti." }] }
        ],
        prossimo: "c5_mappa"
      },

      // ------------------------------------------------------------- chiusura
      c5_partenza: {
        tipo: "scelta", luogo: "Melfi", anno: "18 aprile 1861, la notte", titolo: "Restate?",
        immagine: vignetta("c5_partenza"),
        testo: [
          "Il 18 seppi che arrivava la truppa. Di notte caricammo i muli. Lasciai Melfi con le lacrime agli occhi: l'ho scritto, e questo è vero.",
          "Al palazzo qualcuno stava già staccando il lenzuolo dal balcone. Faceva piano, per non farsi sentire. Lo piegò per bene, in quattro.",
          "In strada c'era gente. Tre giorni prima gridavano il mio nome. Uno mi mise la mano sulla briglia. «Generale, ma voi restate?»"
        ],
        opzioni: [
          { id: "avverto", etichetta: "«Ce ne andiamo. Chi ha gridato si nasconda.»",
            testo: ["Lo sentirono in dieci, e in mezz'ora lo sapeva tutto il quartiere. Parecchi ci vennero dietro a piedi, con le coperte in spalla. Ninco Nanco si voltava a guardare loro, e poi guardava me."],
            effetti: [{ qualita: ["cuore", 1] }, { legame: ["ninco_nanco", -1] }, { memoria: "«Chi ha gridato si nasconda.»" }] },
          { id: "domani", etichetta: "«Torniamo domani.»",
            testo: ["Levò la mano dalla briglia, contento, e andò a dirlo agli altri. Io feci fasciare con gli stracci gli zoccoli dei cavalli, perché non ci sentissero uscire."],
            effetti: [{ qualita: ["cuore", -1] }, { memoria: "«Torniamo domani.» E gli stracci agli zoccoli." }] },
          { id: "zitto", etichetta: "Non rispondo e tiro la briglia",
            testo: ["La mano restò lì un altro poco, poi si staccò. Non mi voltai. Dietro di me sentii che lo chiedeva a Ninco Nanco, e nemmeno lui gli rispose."],
            effetti: [{ memoria: "Una mano sulla briglia, e io che non rispondo." }] },
          { id: "minaccia", se: { qualita: ["paura", ">=", 6] }, etichetta: "«Se qualcuno parla, torno io.»",
            testo: ["Levò la mano dalla briglia come se scottasse. Dietro di lui si fece largo, e in un momento la strada era vuota. «Così si parla», disse Ninco Nanco.", "Se restavo, non me lo chiese più nessuno."],
            effetti: [{ qualita: ["paura", 1] }, { memoria: "«Se qualcuno parla, torno io.» E la strada vuota." }] }
        ],
        prossimo: "c5_carte_viva"
      },

      c5_carte_viva: {
        tipo: "carte", titolo: "Viva chi", anno: "dopo il 18 aprile 1861", immagine: vignetta("carte"),
        voci: [
          { chi: "Carmine Crocco", fonte: "Autobiografia, 1903", tono: "indulgente", etichetta: "controverso",
            testo: ["Scrive: «Molti di coloro che avevano gridato, «Viva Francesco II», «Viva Crocco», all'arrivo delle truppe gridarono «Viva Vittorio», «Viva Cialdini»». Scrive anche che a Melfi i nemici furono messi al bando, i beni confiscati, «le case loro saccheggiate»."] },
          { chi: "Basilide Del Zio, medico dei distaccamenti militari", fonte: "Il brigante Crocco e la sua autobiografia, 1903, p. 131", tono: "accusatorio", etichetta: "controverso",
            testo: ["Anche lui, che scrive contro Crocco, lo riconosce: «in Melfi non vi furono vittime». Racconta anche che qualcuno propose al padrone di casa di far uccidere Crocco e i suoi nel sonno, e che quel signore non volle."] },
          { chi: "Carmine Pinto, storico", fonte: "Il brigante e il generale, 2022, «Il generale dei briganti»", tono: "neutro", etichetta: "controverso",
            testo: ["Una vittima lui la conta, appena fuori città: Pasquale Ruggiero, un prete liberale che tornava a Melfi. Gli uomini di Crocco lo presero per strada e lo seviziarono prima che arrivassero i soldati."] },
          { chi: "Questa partita", tono: "neutro", etichetta: "inventato",
            testo: [
              { se: { scelto: ["c5_partenza", "avverto"] }, testo: "Crocco li ha avvertiti. Qualcuno l'ha seguito, a piedi." },
              { se: { scelto: ["c5_partenza", "domani"] }, testo: "Crocco ha detto che tornava il giorno dopo." },
              { se: { scelto: ["c5_partenza", "zitto"] }, testo: "Crocco non ha detto niente a nessuno." },
              { se: { scelto: ["c5_partenza", "minaccia"] }, testo: "Crocco li ha minacciati. Il 20 aprile Aquilecchia e Colabella, che avevano governato la città, furono arrestati lo stesso." }
            ] }
        ],
        sblocca: ["c5_arch_viva", "c5_arch_invenzioni"], prossimo: "c5_strada"
      },

      c5_strada: {
        tipo: "narrazione", luogo: "Fuori Melfi", anno: "18 aprile 1861, la notte", titolo: "Uno vero",
        immagine: vignetta("c5_partenza"),
        testo: [
          { se: { qualita: ["banda", "<=", 2] }, testo: "Eravamo un migliaio, hanno scritto. Sulla strada di Monteverde, al buio, a me sembravano meno. A ogni curva uno si fermava a legarsi una scarpa, e poi non lo vedevo più. Ninco Nanco si mise in fondo, per farli camminare." },
          { se: { qualita: ["banda", ">", 2] }, testo: "Eravamo un migliaio, coi muli in mezzo, sulla strada di Monteverde. Non si sentiva una voce, e non l'avevo ordinato io. Chi aveva il cavallo ci metteva sopra chi era stanco. Ninco Nanco stava in fondo, ma non c'era nessuno da spingere." },
          { se: { uno: [{ flag: "c5_spartito_giusto" }, { non: { flag: "c5_sabatino_morto" } }] }, testo: "Savino c'era. Gli avevano dato un cavallo e lo portava a mano, perché a stare in sella non era buono." },
          { se: { tutti: [{ non: { flag: "c5_spartito_giusto" } }, { flag: "c5_sabatino_morto" }] }, testo: "Savino non c'era. Aveva detto a uno di Barile che tornava a zappare, che quella terra almeno sapeva di chi era." },
          "Alla prima salita ci raggiunse un uomo su un cavallo buono. Lo mandavano gli amici, disse. A Roma, dal re, si stavano muovendo, e presto mi avrebbero mandato un generale.",
          "«Un generale ce l'avete», gli dissi.",
          "Rise, con educazione. «Uno vero», disse.",
          "Mi voltai a guardare Melfi. Non c'era una finestra accesa."
        ],
        effetti: [{ memoria: "«Uno vero», disse, e rise con educazione." }],
        prossimo: [
          { se: { qualita: ["ombra", ">=", 6] }, vai: "c5_fine_velluto" },
          { se: { flag: "c5_negato" }, vai: "c5_fine_scarpe" },
          { se: { flag: "c5_spartito_giusto" }, vai: "c5_fine_mucchi" },
          { vai: "c5_fine_cerchio" }
        ]
      },

      // --------------------------------------------------------------- finali
      c5_fine_velluto: {
        tipo: "fine", luogo: "Portoferraio, il carcere", anno: "primi anni del Novecento", titolo: "La manica",
        capitolo_successivo: "c6",
        immagine: vignetta("portoferraio"),
        testo: [
          "Si è fatta sera. Il signore rilegge gli undici giorni, e io ascolto. È una bella storia. C'è uno a cavallo che entra sempre per primo, e quando le cose vanno male sta da un'altra parte.",
          "I fogli coi nomi di Nitti, di Ghiura e di Montrone il signore li ha messi sotto. Spuntano da un lato.",
          "Allungo il braccio verso la lucerna, per guardarmi la manica. È tela del carcere. Sul muro, però, il braccio è lungo e ha i bottoni.",
          "«Domani mi dica del generale», fa lui.",
          "Ve l'ho detto fino adesso, gli dico.",
          "«Quello vero.»"
        ]
      },

      c5_fine_scarpe: {
        tipo: "fine", luogo: "Portoferraio, il carcere", anno: "primi anni del Novecento", titolo: "Manca nessuno?",
        capitolo_successivo: "c6",
        immagine: vignetta("portoferraio"),
        testo: [
          "Si è fatta sera. Il signore ha le dita nere d'inchiostro. Rilegge i nomi dei morti, dal foglio suo: Anastasia, Nitti, Ghiura, Montrone, Bagnoli.",
          "«Manca nessuno?», chiede.",
          "Di quella con la forma di legno in mano ha scritto *una donna*. Il nome del padre l'avevo detto piano, e lui non l'ha sentito.",
          "«Nessuno», dico.",
          "Sotto lo sgabello gli guardo le scarpe. Sono buone. Gli vanno precise.",
          "Si alza, prova la porta, la guardia apre. «Domani mi dica del generale», fa.",
          "«Quale?»",
          "«Quello vero.»"
        ]
      },

      c5_fine_mucchi: {
        tipo: "fine", luogo: "Portoferraio, il carcere", anno: "primi anni del Novecento", titolo: "Il conto",
        capitolo_successivo: "c6",
        immagine: vignetta("portoferraio"),
        testo: [
          "Si è fatta sera. Il signore conta i nomi dei morti che ha scritto, col pennino, toccandoli.",
          "«Cinque», dice. Quelli di Venosa li aveva già lui, sul foglio.",
          "Poi mi chiede i nostri, quelli morti a Barile. Lascia lo spazio e aspetta.",
          "Quella notte a Melfi i ducati li contammo davanti a tutti, fino all'ultimo. Mi ricordo il tavolo, la lucerna, quanto erano alti i mucchi. Degli uomini non mi ricordo quanti ne mancavano.",
          "«Li lascio in bianco?», chiede.",
          "Lasciateli. E domani portate altra carta, che arriva il generale. Quello vero."
        ]
      },

      c5_fine_cerchio: {
        tipo: "fine", luogo: "Portoferraio, il carcere", anno: "primi anni del Novecento", titolo: "Un'altra volta il cerchio",
        capitolo_successivo: "c6",
        immagine: vignetta("portoferraio"),
        testo: [
          "Si è fatta sera. «Allora, quanti eravate?», chiede il signore. Siamo tornati al punto di stamattina.",
          "Cinquecento quando uscimmo dal bosco. Mille quando ci tornammo.",
          "«E quelli che mancavano?»",
          "Sul foglio suo ne ha cinque: Anastasia, Nitti, Ghiura, Montrone, Bagnoli. Nessuno dei cinque era nostro. Dei nostri non ce n'è uno.",
          "Allora ricomincio dal cerchio, come stavano seduti. Ninco Nanco. D'Amato. Arcangelo. Savino, col nipote accanto.",
          "Dopo Savino uno col cappello, che mi chiese del sale. Poi due fratelli. Le facce le vedo. Il signore tiene la penna alzata e non scrive.",
          "La guardia apre. «Riprendiamo da qui?», chiede lui.",
          "No, dal generale. Quello vero, che poi ci mandarono. Lui sì che sapeva quanti eravamo: si scriveva tutto."
        ]
      }
    }
  });
})(typeof window !== "undefined" ? window : globalThis);
