// Capitolo 4, «La grazia negata» (agosto 1860 – marzo 1861). Formato: docs/SPEC.md. Base storica: docs/fonti_c4_c6.md.
// Un albero di episodi: apertura → c4_mappa → … → voce → radura → fine. Ogni episodio torna a c4_mappa.
(function (root) {
  var B = root.BRIGANTI;

  // Vignette di scena: portoferraio e carte sono comuni a tutti i capitoli, le altre sono in docs/immagini_c4.md.
  var VIGNETTE = {
    portoferraio: ["Un vecchio detenuto dalla barba bianca scrive a un tavolo in una cella; dalla finestra con le sbarre si vede il mare con una vela.", "Portoferraio, il bagno penale."],
    carte: ["Su un tavolo scuro un manoscritto, un fascicolo legato con lo spago e chiuso da un sigillo, un foglio stracciato, un calamaio con la penna.", "Le carte."],
    c4_cucina: ["In una cucina signorile, di notte, un galantuomo scrive su un foglio accanto a una lucerna; davanti a lui un uomo barbuto, seduto con il cappello sulle ginocchia. Il cassetto del tavolo è aperto.", "La cucina di don Placido."],
    c4_piazza: ["Una fila di volontari armati attraversa la piazza di un paese dietro una bandiera; da un lato i signori si levano il cappello, dall'altro i contadini guardano fermi.", "Rionero, agosto 1860."],
    c4_potenza: ["Un colonnello in piedi firma delle carte su un tavolo ingombro; davanti a lui tre uomini armati alla meglio, il primo con il cappello in mano.", "Potenza, davanti al colonnello."],
    c4_campo: ["Un campo di notte: uomini vestiti ognuno a modo suo seduti intorno a un fuoco, i fucili appoggiati insieme, un fiume scuro sullo sfondo.", "Vicino a Capua, a sentire lui."],
    c4_municipio: ["Una trentina di contadini seduti sui gradini di un municipio, le zappe accanto; alla finestra del primo piano la sagoma di un signore.", "I gradini del municipio."],
    c4_bosco: ["Tre uomini intorno a un fuoco basso in un bosco innevato; dietro di loro tre cavalli legati a un albero, più in là una strada bianca.", "Il bosco di Monticchio."],
    c4_volta: ["Una stanza di carcere con il soffitto a volta; in un angolo, in alto, un buco nero nell'intonaco e calcinacci sul pagliericcio.", "Il carcere di Cerignola."],
    c4_cerchio: ["Una radura di sera: decine di uomini in cerchio, chi con la scure, chi con un vecchio fucile, girati verso un uomo in piedi visto di spalle.", "In cerchio."]
  };
  function vignetta(nome) {
    return { src: "img/vignette/" + nome + ".svg", alt: VIGNETTE[nome][0], didascalia: VIGNETTE[nome][1] };
  }
  function disegno(id, alt) {
    return { src: "img/schede/" + id + ".svg", alt: alt, didascalia: "Disegno d'invenzione" };
  }

  var AUTOBIOGRAFIA = "Carmine Crocco, autobiografia, in Eugenio Massa (a cura di), Gli ultimi briganti della Basilicata, Melfi 1903; ristampata come Come divenni brigante";
  var DBI = "Luigi Agnello, «Crocco Donatelli, Carmine», Dizionario Biografico degli Italiani, vol. 31, 1985";
  var DEL_ZIO = "Basilide Del Zio, Il brigante Crocco e la sua autobiografia, Melfi 1903";
  var INTERROGATORIO = "Interrogatorio di Crocco a Potenza, 3–4 agosto 1872 (estratto in rete)";
  var CINNELLA = "Ettore Cinnella, Carmine Crocco. Un brigante nella grande storia";
  var RIBOLLA = "Intervista a Crocco in R. Ribolla, Voci dall'ergastolo, 1903";
  var PINTO = "Carmine Pinto, Il brigante e il generale, Laterza 2022";
  var RACIOPPI = "Giacomo Racioppi, Storia dei moti di Basilicata e delle provincie contermine nel 1860, Napoli 1867";

  // Le qualità (docs/BIBBIA.md §8). Soglie del capitolo 4: alta >= 5, bassa <= 1. Chi comincia da qui
  // parte da zero, perciò quasi tutto si apre appena la qualità non è più bassa.
  function q(id, delta) { return { qualita: [id, delta] }; }
  function ALTA(id) { return { qualita: [id, ">=", 5] }; }
  function NON_BASSA(id) { return { qualita: [id, ">", 1] }; }

  // Quanti uomini arrivano nella radura: decide il cerchio e il finale.
  var MOLTI = { uno: [{ flag: "c4_molti" }, { flag: "c4_soldi_prima" }] };
  // Il margine del quaderno, in fondo a ogni finale: quanto il racconto si è staccato dalle carte.
  var CROCETTE = [
    { se: NON_BASSA("ombra"), testo: "Il signore volta il quaderno, e vedo il margine. Dove le carte dicono un'altra cosa fa una crocetta a matita. Oggi ne ha fatte tante che si toccano." },
    { se: { non: NON_BASSA("ombra") }, testo: "Il signore volta il quaderno, e vedo il margine. Dove le carte dicono un'altra cosa fa una crocetta a matita. Oggi sono poche. Un po' mi dispiace." }
  ];

  // Chi passa da don Placido, nel consiglio del bosco, vede il cassetto: vale in ogni esito.
  var DA_PLACIDO = [
    { se: { assegna: { c4_oronzo: "placido" } }, testo: "Da don Placido andò Oronzo, e tornò allegro: gli avevano dato da bere. «Nel cassetto ne ha due», disse. «Due che?» «Coccarde. Quella a tre colori e una rossa.» Il rosso era il colore di chi teneva per il re Francesco." },
    { se: { assegna: { c4_bernardo: "placido" } }, testo: "Da don Placido andò Bernardo. Lo tennero due ore sulla scala. Però dalla scala si vedeva il cassetto aperto. «Di coccarde ne ha due», mi disse. «Una è rossa.» Il rosso era il colore di chi teneva per il re Francesco." },
    { se: { assegna: { io: "placido" } }, testo: "Da don Placido ci andai io, dal retro. Il cassetto era mezzo aperto, e accanto alla coccarda a tre colori ce n'era una rossa, il colore di chi teneva per il re Francesco. Lo chiuse col ginocchio, continuando a parlare." }
  ];
  function conPlacido(testo) { return testo.concat(DA_PLACIDO); }
  // I soldi e gli sbandati, nella raccolta degli uomini: valgono in ogni esito.
  var DAI_SOLDATI = [
    { se: { assegna: { c4_ilario: "soldati" } }, testo: "Ilario portò una ventina di soldati, in fila per due, senza che nessuno glielo ordinasse." },
    { se: { assegna: { c4_oronzo: "soldati" } }, testo: "Oronzo portò una ventina di soldati, e metà non si reggeva in piedi." },
    { se: { assegna: { io: "soldati" } }, testo: "Dai soldati andai io. Mi bastò dire in che reggimento ero stato. Volevano che qualcuno gli dicesse dove dormire." }
  ];
  var DAI_SIGNORI = [
    { se: { assegna: { io: "soldi" } }, testo: "Da don Placido andai io. Contò i soldi due volte, poi volle lui la ricevuta. Firmai: *Francesco Libutti*." },
    { se: { assegna: { c4_oronzo: "soldi" } }, testo: "Da don Placido andò Oronzo. Mi disse subito quanto mancava, e in quale osteria." },
    { se: { assegna: { c4_ilario: "soldi" } }, testo: "Da don Placido andò Ilario, e contò i soldi davanti a lui. Mancavano dei carlini. Don Placido li aggiunse." }
  ];
  function conSoldi(testo) { return DAI_SOLDATI.concat(testo, DAI_SIGNORI); }
  var QUALCUNO_ALLA_STRADA = { uno: [{ assegna: { c4_oronzo: "strada" } }, { assegna: { c4_bernardo: "strada" } }, { assegna: { io: "strada" } }] };

  B.registra({
    capitolo: {
      id: "c4",
      numero: 4,
      titolo: "La grazia negata",
      sottotitolo: "Vita di Carmine Crocco, raccontata da lui e da altri",
      periodo: "1860–1861",
      inizio: "c4_apertura",
      orme: "scarpa"
    },

    // ============================================================== persone
    persone: {
      c4_placido: {
        nome: "Don Placido", chiamata: "Don Placì", ruolo: "galantuomo di Rionero", legame_iniziale: 0,
        impressioni: {
          bassa: "Mi parla guardando la porta.",
          media: "Mi fa sedere, ma in cucina.",
          alta: "Mi versa da bere lui, senza chiamare il servo."
        }
      },
      c4_bernardo: {
        nome: "Bernardo, bracciante", chiamata: "Bernardo", ruolo: "zappa a giornata la terra degli altri", legame_iniziale: 0,
        impressioni: {
          bassa: "Mi risponde, ma guarda il fuoco.",
          media: "Fa una domanda sola, e aspetta la risposta.",
          alta: "Mi cammina accanto anche quando non c'è motivo."
        }
      },
      c4_oronzo: {
        nome: "Oronzo, mulattiere", chiamata: "Oronzo", ruolo: "porta sale e farina con i muli, e parla con tutti", legame_iniziale: 0,
        impressioni: {
          bassa: "Con me sta zitto, e gli costa.",
          media: "Racconta. Qualche volta è pure vero.",
          alta: "Dice in giro che siamo cresciuti insieme."
        }
      },
      c4_ilario: {
        nome: "Ilario, soldato", chiamata: "Ilario", ruolo: "soldato del re Francesco, rimasto senza esercito", legame_iniziale: 0,
        impressioni: {
          bassa: "Dice signorsì, e poi fa a modo suo.",
          media: "Vuole sapere le cose prima. In caserma non gliele dicevano mai.",
          alta: "Quando parlo io fa stare zitti gli altri."
        }
      }
    },

    // =============================================================== tratti
    tratti: {
      diffidare: { nome: "Non credo alle promesse scritte", descrizione: "A quelle dette a voce avevo già smesso. Adesso prima guardo chi c'è dietro la porta." }
    },

    // ============================================================= archivio
    archivio: {
      c4_arch_placido: {
        titolo: "Don Placido e il suo cassetto", etichetta: "inventato",
        testo: [
          "Don Placido non è mai esistito, e dietro di lui non c'è nessun signore preciso. Crocco parlò di persone che non voleva nominare; il gioco ne ha fatta una sola.",
          "Sono inventati la cucina, la lista dei reati, le due coccarde nello stesso cassetto, il posto di capitano della guardia nazionale, i colloqui di agosto, novembre e marzo, le carte che il vecchio può dire di aver bruciato e la paga anticipata.",
          "Che in quei mesi alcuni notabili abbiano cambiato bandiera, o siano stati sospettati di aiutare i briganti, lo dicono invece le fonti."
        ],
        fonti: [INTERROGATORIO, DBI]
      },
      c4_arch_compagni: {
        titolo: "Bernardo, Oronzo, Ilario e il pane", etichetta: "inventato",
        testo: [
          "Bernardo, Oronzo e Ilario non sono mai esistiti. Sono inventati anche i discorsi con il padre, i contadini sui gradini del municipio, l'elenco dei nomi, l'avviso notturno, le guardie che si fermano ai primi alberi, la discesa a prendere il pane, la sorella che lo passa dalla finestra, e il modo in cui a marzo si raccolgono gli uomini.",
          "Che Crocco, saputo del mandato, sia tornato nei boschi di Monticchio lo scrive lui. Ma non racconta di tre uomini in cerca di pane: racconta di viandanti aggrediti, di sequestri e di una ventina di briganti ben armati. Davanti ai giudici, per i primi di gennaio, parlò di cinque o sei compagni."
        ],
        fonti: [AUTOBIOGRAFIA + " (per Monticchio)", DEL_ZIO + ", pp. 124–125"]
      },
      c4_arch_promessa: {
        titolo: "La promessa", etichetta: "controverso",
        testo: [
          "Che una promessa ci sia stata lo dicono in tanti. Non sono d'accordo su chi la fece. Per gli atti riportati da Del Zio fu il colonnello Boldoni; per Crocco, interrogato nel 1872, il governatore Albini; per il Dizionario Biografico i capi liberali di Potenza. Nell'autobiografia Crocco non fa nomi. Lo storico Ettore Cinnella non ha dubbi che il perdono gli fu promesso, purché servisse bene il governo nuovo.",
          "Anche su chi lo presentò a Boldoni le versioni sono più di una. Crocco, ai giudici, nomina il capitano Ottavio Mennuni, Attanasio Santangelo e Pasquale Corona, un proprietario di Rionero. Per Cinnella contò soprattutto Corona. Per Carmine Pinto fu Corona a mandarlo dai garibaldini, e a garantire per lui fu Davide Mennuni, di Genzano.",
          "Da vecchio, a chi lo intervistò in carcere, Crocco raccontò un'altra cosa ancora: «Il prefetto del Governo venuto da Torino mi invitò a presentarmi: ma io non accettai per paura che mi facessero subire un processo». Qui non è la promessa a essere tradita: è lui che non si fida.",
          "Non abbiamo trovato né un atto di grazia per lui, né un rifiuto scritto.",
          "Le parole che Boldoni e Vincenzo D'Amato dicono nel gioco sono inventate, e così la ricevuta per il cavallo. Che Crocco e altri ebbero cavalli e armi dagli insorti lo dichiara agli atti il capitano Carmine Siviglia.",
          "Il compagno che Crocco chiama Vincenzo D'Amato ha più di un nome: Del Zio parla anche di un Vincenzo Mastronardi, Monnier di un Vincenzo Nardi, detto D'Amati. È lo stesso uomo. Una relazione stampata nel maggio del 1861, che Del Zio ripubblica, nomina «Vincenzo Mastronardi, comunemente d'Amato, di Ferrandina», barbiere; Cinnella lo conferma. Era evaso anche lui. Il gioco tiene il nome che usa Crocco."
        ],
        fonti: [DEL_ZIO + ", pp. 122–124", INTERROGATORIO, DBI, AUTOBIOGRAFIA, CINNELLA + ", cap. IV", PINTO + ", «Il mestiere del brigante»", RIBOLLA]
      },
      c4_arch_garibaldino: {
        titolo: "Volturno o Melfi", etichetta: "controverso",
        testo: [
          "Interrogato nel 1872, Crocco disse di aver seguito Garibaldi fino al Volturno. Nelle sue memorie, qui, tace: il Volturno non c'è, e di Garibaldi scrive solo che le sue vittorie fecero insorgere i paesi. A chi lo intervistò da vecchio, e gli chiese se avesse conosciuto Garibaldi, rispose: «Personalmente no». Altri testimoni lo ricordano a Melfi, per circa due mesi, agli ordini del sottoprefetto Decio Lordi. Le due cose si conciliano male.",
          "I due storici che abbiamo letto non dicono proprio la stessa cosa. Per Ettore Cinnella «nulla di certo si sa» sulla sua parte nelle battaglie di quell'autunno. Carmine Pinto è più netto: il Crocco garibaldino è un mito, e la notizia fu smentita al processo. Forse, aggiunge, Crocco fece la guardia alle strade intorno ad Auletta.",
          "Sicuro è invece il servizio a Melfi. Un canonico, Luigi Rubino, disse che durò circa un mese, e che Crocco era pieno di zelo; prendeva una paga giornaliera e il foraggio per il cavallo. A ottobre aiutò a portare la gente a votare per l'Italia unita, a Ripacandida.",
          "Giustino Fortunato, che allora aveva dodici anni, lo ricordò poi nella piazza di Rionero, alto e magro, con la fascia tricolore e il berretto della guardia nazionale.",
          "Lo studente intorno al fuoco, il mulattiere fermato di notte, la stretta di mano di Garibaldi e ogni comando di Crocco in quella battaglia sono inventati. Le frasi su Garibaldi le dice un vecchio inventato a un visitatore inventato."
        ],
        fonti: [INTERROGATORIO, DEL_ZIO + ", p. 122", CINNELLA + ", cap. IV", PINTO + ", «Il mestiere del brigante»", AUTOBIOGRAFIA, RIBOLLA]
      },
      c4_arch_terra: {
        titolo: "La terra, dopo Garibaldi", etichetta: "documentato",
        testo: [
          "Nel 1848, in Basilicata, le terre erano già state occupate. Racioppi scrive che, «a tumulto di plebe, talvolta tinta di sangue come a Venosa», la gente si prese quelle dei comuni; Pinto aggiunge che nel Vulture si cominciò dalle tenute dei Fortunato, a Gaudiano. Bernardo, l'uomo del gioco, dice di essere entrato nel bosco di Lagopesole: è una notizia che circola, ma nei libri dell'epoca che abbiamo letto non c'è.",
          "Tra le cause del brigantaggio in Basilicata si contano le assegnazioni di terra promesse e non fatte, le tasse, i prezzi.",
          "Nell'estate e nell'autunno del 1860 il governo nuovo parlò di dividere le terre dei comuni, e intanto difese la proprietà con altri decreti. Di concreto si fece poco. Il 24 dicembre il governatore Gemelli scrisse che da quattro mesi si ripetevano al popolo le stesse cose, e che il popolo non ci credeva più.",
          "Una lite precisa per le terre di Rionero in quei mesi non l'abbiamo trovata. La mattina davanti al municipio è una scena del gioco."
        ],
        fonti: ["Regione Basilicata, scheda sul brigantaggio", RACIOPPI + ", p. 13", CINNELLA + ", cap. V", PINTO + ", cap. I (per il 1848)"]
      },
      c4_arch_mandato: {
        titolo: "Un processo già aperto", etichetta: "documentato",
        testo: [
          "Il 5 settembre 1860, mentre Crocco era ancora dalla parte degli insorti, il procuratore generale di Potenza ordinò di procedere per il sequestro di Michele Anastasia, di Ripacandida, avvenuto a luglio. Il giudice di Barile fece obiezione. Il 17 rispose un altro ufficio, quello del governatore, con la firma di G. Racioppi: senza una legge il processo andava fatto, e dei servizi si sarebbe tenuto conto a tempo debito.",
          "Nella sentenza del 1872 ci sono anche tre cavalli tolti a Gennaro Fortunato il 14 maggio 1860, il sequestro del canonico Vincenzo Mugnolo, il 18 giugno, e quello di Francesco Megale, il 21 agosto. Dunque i giudici non gli contavano solo i reati vecchi, ma anche quelli di pochi mesi prima.",
          "Sul caso Megale le carte non vanno d'accordo. La data della sentenza cade quando Potenza era già insorta e Crocco si era già presentato. Pinto scrive invece che Megale fu rilasciato il 14 agosto, prima dell'insurrezione. E Cinnella ricorda che perfino il procuratore, al processo, riconobbe che tra il 4 agosto 1860 e l'8 gennaio 1861 i certificati penali di Crocco «tacciono». Anche per il canonico Mugnolo Pinto dà un altro giorno, il 24 giugno. Sui cavalli di Fortunato un suo massaro, Francesco Libutti, testimoniò che Crocco li aveva restituiti.",
          "Michele Anastasia, secondo Pinto, riuscì a scappare quando era stata pagata solo una parte del riscatto. In autunno era capitano della guardia nazionale, e a Ripacandida si trovò davanti, in servizio, l'uomo che l'aveva sequestrato. La sua denuncia, scrive Cinnella, fu decisiva.",
          "Nelle sue memorie Crocco parla di «delitti prima compiuti», e non dice quali. Tace dei sequestri del 1860: né Anastasia, né Mugnolo, né Megale. Dà la colpa ai nemici che aveva a Rionero.",
          "Sulla data dell'avviso Crocco si contraddice: novembre nell'autobiografia, tra dicembre e gennaio nell'interrogatorio. A novembre lo mette anche Racioppi, lo stesso che a settembre aveva firmato la risposta. Nel suo libro del 1867 scrive che a eseguire il mandato furono mandate le milizie dei paesi, in mancanza di meglio, e che i due ricercati «ebbero fortuna o favore di fuggirsene ai boschi»."
        ],
        fonti: [DEL_ZIO + ", pp. 123–124 e 209–216", AUTOBIOGRAFIA, INTERROGATORIO, CINNELLA + ", capp. III–IV", PINTO + ", «Il mestiere del brigante»", RACIOPPI + ", pp. 251–252"]
      },
      c4_arch_cerignola: {
        titolo: "Cerignola", etichetta: "documentato",
        testo: [
          "Crocco fu arrestato a Cerignola alla fine di gennaio del 1861: il 27, secondo il Dizionario Biografico. Il 31 il giudice Francesco Racchia lo interrogò, insieme a un altro arrestato. Disse di chiamarsi Francesco Libutti, fu Michele. Il giudice insistette, e lui diede il nome vero e quello del padre, soprannominato il Capraro. Il verbale è firmato *Carmine Crocco*. Evase nella notte tra il 3 e il 4 febbraio: da un buco nella volta, secondo gli atti; dalla porta, secondo gli studi più recenti. Nelle sue memorie Crocco, qui, tace: le abbiamo cercate da cima a fondo, e non ci sono né l'arresto, né il giudice, né il nome falso, né la fuga. Cerignola c'è una volta sola: è una delle fiere che girava da ragazzo.",
          "Pinto aggiunge che l'aveva preso la guardia nazionale in una locanda, che l'altro arrestato era Mastronardi, e che Francesco Libutti esisteva davvero: era un massaro di Gennaro Fortunato. Crocco aveva con sé un cavallo di Gennaro, e disse che era rubato.",
          "In quell'interrogatorio dichiarò di essere stato condannato per l'omicidio di un uomo di Monteverde, «un tale Nicola Maria di Michele». Il registro della condanna parla invece di furti, commessi tra il 1852 e il 1853. Anche la data dell'evasione da Brindisi non torna: disse marzo del 1860, e per gli atti era il 13 dicembre 1859. Perché lo disse non si sa: le spiegazioni del vecchio sono inventate, come le parole del giudice, il soldato che fa un passo indietro e il piede zoppo.",
          "Nel 1872 fu dichiarato colpevole anche del sequestro di Pasquale Anastasia, l'8 gennaio, e dell'uccisione di Gaetano Fabrizio a San Fele, il 27 febbraio. Se il vecchio li tace o li sposta su altri, ne parlano le carte."
        ],
        fonti: [DEL_ZIO + ", pp. 120–125, 211 e 216", DBI, CINNELLA + ", capp. III–IV", PINTO + ", «Il mestiere del brigante»"]
      },
      c4_arch_fortunato: {
        titolo: "I Fortunato e la fuga", etichetta: "controverso",
        testo: [
          "Il Dizionario Biografico scrive che Crocco uscì da Cerignola grazie alla potente famiglia dei Fortunato, di Rionero. Gli atti riportati da Del Zio parlano solo del buco nella volta, e non nominano nessuno. Cinnella scrive soltanto che riuscì a evadere. Pinto, sulla base delle ricerche di Giuseppe Clemente, dice che il buco era un trucco, che aprì il custode, e che dietro c'era Federico Pavoncelli, un commerciante amico dei Fortunato. Le carte su Pavoncelli, al processo, risultarono smarrite.",
          "I fratelli Fortunato furono arrestati come favoreggiatori alla fine del 1861. Pinto dà tre date: Giuseppe il 30 novembre, Pasquale il 2 dicembre, Gennaro l'8, a Napoli. Furono prosciolti nell'estate seguente per mancanza di prove, con sentenze che per il Dizionario Biografico non tolsero i sospetti. Molte carte sono perdute. D'altra parte Gennaro Fortunato risulta tra i derubati da Crocco.",
          "Pinto riporta le ricostruzioni che fanno di Gennaro la mente della cospirazione, e una sua lettera dell'11 settembre 1860: «Crocco non è più qui». I difensori dissero che era vittima dell'invidia dei borghesi di Rionero, e portarono ufficiali a testimoniare per la famiglia. Pasquale era il padre di Giustino, lo studioso, che passò anni a raccogliere documenti su quei fatti.",
          "Il gioco non sceglie. La risposta del vecchio su chi lo aiutò è inventata."
        ],
        fonti: [DBI, DEL_ZIO + ", pp. 122 e 209–213", CINNELLA + ", cap. IV", PINTO + ", capp. I–III"]
      },
      c4_arch_riscatto: {
        titolo: "Pasquale Anastasia", etichetta: "documentato",
        testo: [
          "L'8 gennaio 1861 Pasquale Anastasia, di Ripacandida, fu sequestrato per denaro. Come andò si racconta in due modi. Crocco disse ai giudici che fu un caso: stava scappando da Ginestra con i compagni, perché arrivavano le guardie, e lo incontrarono per strada; l'idea l'ebbe un altro, «forse Ninco-Nanco». Pinto scrive invece che ci andarono a colpo sicuro, a Ginestra, dove Anastasia faceva il vino; poi lo portarono nel bosco di Atella, e il riscatto fu pagato subito. Nel 1872 Crocco ne fu dichiarato colpevole. Nelle sue memorie tace: scrive in generale di «ricchi sequestri», e di Pasquale Anastasia non dice niente. Che tenesse i cavalli mentre ci andavano altri è una piega del vecchio di questo gioco: la sentenza non la conosce.",
          "Come fu tenuto lo raccontò lui stesso, vivo, al processo. Uno dei malviventi l'aveva ferito leggermente al viso, e Crocco gli aveva asciugato il sangue col fazzoletto. Lui era andato a cavallo e Crocco a piedi. In aula Crocco lo chiamava «zì Pasquale», e lui disse: «mi hanno trattato bene, e Crocco mi ha dato financo il rhum la mattina». Era pur sempre un uomo sequestrato, che testimoniava davanti a chi l'aveva preso.",
          "Quanto pagò non l'abbiamo trovato. Il fazzoletto sugli occhi, la lettera a casa, la coperta, la calza, la data e l'attesa al freddo sono inventati.",
          "Non va confuso con Michele Anastasia, anche lui di Ripacandida, sequestrato nel luglio del 1860."
        ],
        fonti: [DEL_ZIO + ", pp. 124–125, 211 e 216", CINNELLA + ", cap. III", PINTO + ", «Il mestiere del brigante»", AUTOBIOGRAFIA]
      },
      c4_arch_ombra: {
        titolo: "Dove il vecchio piega il racconto", etichetta: "inventato",
        testo: [
          "In questo capitolo Crocco ricorda da vecchio, in cella, e il gioco gli lascia ingrandire, tacere e spostare le cose. Quello che dice al signore col quaderno è inventato. Le carte no.",
          { se: { episodio: "c4_ep_volturno" }, testo: "Il Volturno: lo disse Crocco ai giudici nel 1872. Un riscontro non l'abbiamo trovato, due testimoni lo mettono a Melfi, e per lo storico Carmine Pinto è un mito." },
          "Cerignola: nell'autobiografia l'arresto manca davvero. Il verbale c'è, con la sua firma. Il buco nella volta sta negli atti, ma forse uscì dalla porta.",
          { se: { episodio: "c4_ep_riscatto" }, testo: "Pasquale Anastasia: la sentenza dichiara colpevole Crocco, chiunque tenesse i cavalli." },
          "Gaetano Fabrizio: la sentenza dichiara colpevole Crocco. Non abbiamo trovato parole sue su quella morte; le due risposte del vecchio sono del gioco."
        ],
        fonti: [INTERROGATORIO, DEL_ZIO + ", pp. 120–125 e 209–216", AUTOBIOGRAFIA, PINTO]
      },
      c4_arch_chiamata: {
        titolo: "Persone che non nomina", etichetta: "controverso",
        testo: [
          "Crocco racconta di essere stato chiamato in segreto a guidare una rivolta per Francesco II, che nell'autobiografia dice di aver «costantemente aborrito». Chi lo chiamò non volle dirlo nemmeno ai giudici. Raccontò però di aver ricevuto ottocento fucili e ottocento berretti. Del Zio, che era di Melfi, scrive che la rivolta fu istigata dalle famiglie più ricche del circondario, e nemmeno lui fa i nomi.",
          "Il Dizionario Biografico scrive che gruppi borbonici gli diedero uomini e denaro. Pinto fa anche i nomi: gli studiosi lucani, scrive, mettono in cima Gennaro Fortunato e Luigi Aquilecchia, di Melfi. Un capobanda catturato, Michele La Rotonda, confessò che armi, denaro e masserie venivano dai signori. Gennaro Fortunato e Aquilecchia furono arrestati, e nessuno dei due fu condannato. Un'inchiesta del 1861, quella di Camillo Battista, accusava in generale i «potentotti di paese».",
          "Pinto scrive pure che già a Cerignola Crocco avrebbe avuto un grosso anticipo in oro, e che il 28 febbraio 1861 ricevette la nomina a generale firmata da Francesco II. La notizia viene da una lettera di Crocco. Nel diario del generale Borjes, a ottobre, lui il brevetto lo chiede ancora.",
          "Nel libro Crocco racconta la stessa cosa al rovescio: fu lui, scrive, a capire il vantaggio di farsi «banditore d'una lotta reazionaria», e a tirarsi dietro i borbonici. Poi, poche righe dopo, dice di essersi trovato a capo della rivolta «quasi involontariamente».",
          "Gaetano Fabrizio, ucciso a San Fele il 27 febbraio, era un boscaiolo. Nelle sue memorie Crocco non lo nomina. Secondo Pinto si era solo ribellato alle prepotenze di Crocco e di Mastronardi.",
          "La paga di sei carlini al giorno è quella che, secondo Monnier, fu promessa ai contadini il 7 aprile; il gioco la anticipa di qualche giorno. Il colloquio, le due persone che non si presentano e la ricevuta per il denaro sono inventati."
        ],
        fonti: [INTERROGATORIO, DEL_ZIO + ", p. 126", AUTOBIOGRAFIA, DBI, "M. Monnier, Notizie storiche documentate sul brigantaggio, 1862", CINNELLA + ", cap. V", PINTO + ", «Il generale dei briganti»"]
      }
    },

    // =============================================================== schede
    schede: {
      c4_garibaldi: {
        nome: "Giuseppe Garibaldi", tipo: "persona", etichetta: "documentato",
        nomi: ["Garibaldi"],
        testo: [
          "Nel 1860, con un esercito di volontari, tolse ai Borbone il Regno delle Due Sicilie, che entrò a far parte dell'Italia unita.",
          "Che Crocco lo abbia seguito fino a Capua lo racconta soltanto Crocco, e gli storici ne dubitano."
        ],
        immagine: disegno("c4_garibaldi", "Un uomo a cavallo visto da lontano, con il mantello corto e il cappello tondo, davanti a una fila di volontari.")
      },
      c4_vittorio_emanuele: {
        nome: "Vittorio Emanuele II", tipo: "persona", etichetta: "documentato",
        nomi: ["Vittorio Emanuele"],
        testo: [
          "Il re di casa Savoia, che regnava a Torino. Con la fine del Regno delle Due Sicilie divenne re anche nel Mezzogiorno, e nel marzo del 1861 prese il titolo di re d'Italia."
        ],
        immagine: disegno("c4_vittorio_emanuele", "Un ritratto di re con grandi baffi, appeso al muro di un ufficio al posto di un quadro tolto da poco.")
      },
      c4_francesco_ii: {
        nome: "Francesco II", tipo: "persona", etichetta: "documentato",
        nomi: ["Francesco II", "re Francesco"],
        testo: [
          "L'ultimo re delle Due Sicilie, figlio di Ferdinando II. Salì al trono nel 1859 e perse il Regno con l'arrivo di Garibaldi.",
          "Nell'autobiografia Crocco dice di averlo sempre aborrito."
        ],
        immagine: disegno("c4_francesco_ii", "Un giovane re in uniforme, magro, i baffi sottili, in piedi accanto a una sedia vuota.")
      },
      c4_piemontesi: {
        nome: "I piemontesi", tipo: "persona", etichetta: "documentato",
        nomi: ["piemontesi"],
        testo: [
          "Così nel Mezzogiorno si chiamavano i soldati e i funzionari del nuovo governo, da qualunque parte d'Italia venissero, perché il re era quello di Torino."
        ],
        immagine: disegno("c4_piemontesi", "Tre soldati con lo zaino e il cappotto lungo, fermi a un bivio, uno guarda una carta.")
      },
      c4_fortunato: {
        nome: "I Fortunato di Rionero", tipo: "persona", etichetta: "documentato",
        nomi: ["I Fortunato", "dei Fortunato"],
        testo: [
          "Una delle famiglie più potenti di Rionero. Secondo i giudici, nel maggio del 1860 Crocco portò via tre cavalli a uno di loro, Gennaro.",
          "Sui loro rapporti con Crocco, dopo, le fonti non sono d'accordo."
        ],
        immagine: disegno("c4_fortunato", "Un palazzo di paese con il portone grande e le persiane accostate; una carrozza ferma davanti.")
      },
      c4_boldoni: {
        nome: "Camillo Boldoni", tipo: "persona", etichetta: "documentato",
        nomi: ["Camillo Boldoni", "Boldoni"],
        testo: [
          "Colonnello, capo militare dell'insurrezione di Potenza nell'agosto del 1860.",
          "Secondo gli atti riportati da Del Zio fu lui a promettere a Crocco libertà e perdono. Le parole che dice in questo gioco sono inventate."
        ],
        immagine: disegno("c4_boldoni", "Un ufficiale con la barba curata e la fascia in vita, in piedi, che firma un foglio senza sedersi.")
      },
      c4_albini: {
        nome: "Giacinto Albini", tipo: "persona", etichetta: "documentato",
        nomi: ["Giacinto Albini"],
        testo: [
          "Governatore della Basilicata nel 1860, dopo la cacciata dei Borbone.",
          "Crocco, nel 1872, disse di aver avuto da lui la promessa che le vecchie colpe sarebbero state dimenticate."
        ],
        immagine: disegno("c4_albini", "Un uomo in abito civile con una fascia tricolore, dietro una scrivania piena di lettere.")
      },
      c4_mennuni: {
        nome: "Il capitano Mennuni", tipo: "persona", etichetta: "documentato",
        nomi: ["Mennuni"],
        testo: [
          "Capitano dei volontari nell'agosto del 1860. Crocco racconta di essersi unito ai suoi uomini, e di essere stato presentato da lui a Potenza. Lo chiama Ottavio.",
          "Per lo storico Carmine Pinto era Davide Mennuni, di Genzano, comandante di volontari a cavallo."
        ],
        immagine: disegno("c4_mennuni", "Un uomo con gli stivali infangati e la sciabola, che conta i volontari sulla strada.")
      },
      c4_lordi: {
        nome: "Decio Lordi", tipo: "persona", etichetta: "documentato",
        nomi: ["Decio Lordi"],
        testo: [
          "Sottoprefetto di Melfi, cioè il funzionario che comandava nel distretto per conto del governo nuovo.",
          "Secondo alcuni testimoni Crocco fu ai suoi ordini per uno o due mesi."
        ],
        immagine: disegno("c4_lordi", "Un funzionario magro che dà un foglio a un uomo armato, sulla porta di un ufficio.")
      },
      c4_placido: {
        nome: "Don Placido", tipo: "persona", etichetta: "inventato",
        nomi: ["don Placido", "Don Placido"],
        testo: [
          "Personaggio inventato dal gioco: un signore di Rionero. Crocco disse di aver trattato con persone di cui non voleva fare il nome.",
          "Non è il ritratto di nessuno, e nessuna famiglia vera va riconosciuta in lui."
        ],
        immagine: disegno("c4_placido", "Un signore di mezza età in veste da camera, con una chiave in mano, accanto a un tavolo da cucina.")
      },
      c4_bernardo: {
        nome: "Bernardo", tipo: "persona", etichetta: "inventato",
        nomi: ["Bernardo"],
        testo: ["Personaggio inventato dal gioco: un bracciante, uno cioè che zappava a giornata la terra degli altri."],
        immagine: disegno("c4_bernardo", "Un contadino magro sui trent'anni, con la zappa sulla spalla e il cappello in testa.")
      },
      c4_oronzo: {
        nome: "Oronzo", tipo: "persona", etichetta: "inventato",
        nomi: ["Oronzo"],
        testo: ["Personaggio inventato dal gioco: un mulattiere, che portava merci da un paese all'altro con i suoi muli."],
        immagine: disegno("c4_oronzo", "Un uomo che ride, con la frusta al collo, appoggiato a un mulo carico di sacchi.")
      },
      c4_ilario: {
        nome: "Ilario", tipo: "persona", etichetta: "inventato",
        nomi: ["Ilario"],
        testo: [
          "Personaggio inventato dal gioco: uno dei soldati di Francesco II tornati a casa dopo la fine del Regno. Li chiamavano sbandati.",
          "Alla fine del 1860 il governo nuovo ordinò a quelli come lui di ripresentarsi. Molti non lo fecero."
        ],
        immagine: disegno("c4_ilario", "Un ragazzo con la giacca da soldato senza bottoni e i piedi fasciati, seduto su un tronco.")
      },
      c4_galantuomini: {
        nome: "I galantuomini", tipo: "cosa", etichetta: "documentato",
        nomi: ["galantuomini"],
        testo: [
          "I signori del paese: chi aveva terra e non la lavorava con le proprie mani. La parola non diceva se fossero onesti.",
          "Nelle carte del 1860 e del 1861 alcuni di loro compaiono prima dalla parte di un governo e poi dall'altra."
        ],
        immagine: disegno("c4_galantuomini", "Quattro cilindri in fila su una panca, due con la stessa coccarda e due senza.")
      },
      c4_guardia_nazionale: {
        nome: "La guardia nazionale", tipo: "cosa", etichetta: "documentato",
        nomi: ["guardia nazionale"],
        testo: [
          "Uomini del posto, armati per tenere l'ordine nel paese a nome del governo nuovo. Non erano soldati di mestiere."
        ],
        immagine: disegno("c4_guardia_nazionale", "Un bottegaio col grembiule e il fucile a tracolla, di guardia davanti a un portone.")
      },
      c4_comitati: {
        nome: "I comitati segreti", tipo: "cosa", etichetta: "documentato",
        nomi: ["comitati"],
        testo: [
          "Gruppi clandestini che nel 1860 preparavano la rivolta contro i Borbone. Raccoglievano uomini, armi e denaro.",
          "Secondo Crocco, quelli della sua zona facevano capo a Corleto."
        ],
        immagine: disegno("c4_comitati", "Quattro uomini chini su un tavolo, le imposte chiuse, una sola candela.")
      },
      c4_coccarda: {
        nome: "La coccarda", tipo: "cosa", etichetta: "documentato",
        nomi: ["coccarda", "Coccarde", "coccarde"],
        testo: [
          "Un nastro piegato a rosetta, che si appuntava sulla giacca o sul cappello per far vedere da che parte si stava.",
          "Verde, bianca e rossa per l'Italia; rossa per il re Borbone."
        ],
        immagine: disegno("c4_coccarda", "Due coccarde di nastro in un cassetto aperto, una a tre fasce e una di un colore solo.")
      },
      c4_prodittatoriale: {
        nome: "Il governo prodittatoriale", tipo: "cosa", etichetta: "documentato",
        nomi: ["governo prodittatoriale"],
        testo: [
          "Il governo provvisorio del 1860. Garibaldi aveva preso il titolo di dittatore, che allora voleva dire capo con pieni poteri per il tempo della guerra; i prodittatori governavano al posto suo."
        ],
        immagine: disegno("c4_prodittatoriale", "Un manifesto appena incollato sopra un altro più vecchio, su un muro di paese.")
      },
      c4_volturno: {
        nome: "Il Volturno", tipo: "luogo", etichetta: "documentato",
        nomi: ["Volturno"],
        testo: [
          "Un fiume che passa vicino a Capua. Nell'autunno del 1860 i volontari di Garibaldi vi combatterono contro l'esercito dei Borbone.",
          "Sulla presenza di Crocco non abbiamo trovato conferme."
        ],
        immagine: disegno("c4_volturno", "Un fiume largo e lento tra i canneti, con un ponte lontano nella nebbia.")
      },
      c4_cerignola: {
        nome: "Cerignola", tipo: "luogo", etichetta: "documentato",
        nomi: ["Cerignola"],
        testo: ["Città della pianura pugliese. Crocco vi fu arrestato nel gennaio del 1861; nell'autobiografia non lo racconta."],
        immagine: disegno("c4_cerignola", "Una città bassa in mezzo a una pianura senza alberi, sotto un cielo d'inverno.")
      }
    },

    // ================================================================= nodi
    nodi: {

      // ------------------------------------------------------------ attacco
      c4_apertura: {
        tipo: "narrazione", luogo: "Portoferraio, il carcere", anno: "primi anni del Novecento", titolo: "Una pagina pulita",
        immagine: vignetta("portoferraio"),
        effetti: [{ archivio: "arch_autobiografia" }],
        testo: [
          "Il signore stamattina mi guarda la caviglia, dove stava il ferro. Tiro giù il calzone. È una caviglia.",
          "«Oggi Garibaldi», dice, e apre il quaderno a una pagina pulita.",
          "«L'avete conosciuto?», gli chiedo. «Io no. Da ragazzo avevo il ritratto in camera.» «E com'era?» «A cavallo.» Io invece ci arrivai a piedi.",
          "Nell'agosto del 1860 ero scappato dal bagno penale da otto mesi. Stavo nei boschi di Monticchio con altri due ricercati, Vincenzo D'Amato e Michele Di Biase, e cercavo uno che mi perdonasse.",
          "Di quei mesi mi sono rimasti dei pezzi: una cucina, un foglio, un soffitto. Quello che manca ce lo metto io, la notte. E dopo tanti anni non so più quali erano i pezzi veri.",
          "«C'è un signore di Rionero, in questa storia», gli dico. «Il nome non l'ho dato nemmeno ai giudici. Scrivete don Placido.»"
        ],
        prossimo: "c4_mappa"
      },

      c4_mappa: {
        tipo: "mappa", luogo: "Portoferraio, il carcere", anno: "primi anni del Novecento", titolo: "Da dove cominciamo",
        immagine: vignetta("portoferraio"),
        testo: [
          { se: { non: { uno: [{ episodio: "c4_ep_lista" }, { episodio: "c4_ep_promessa" }, { episodio: "c4_ep_cerignola" }] } }, testo: "Sul tavolo il signore ha una cartella legata con lo spago. Sopra c'è scritto *Cerignola*. «Da dove cominciamo?», dice. Della cartella non parla." },
          { se: { tutti: [{ uno: [{ episodio: "c4_ep_lista" }, { episodio: "c4_ep_promessa" }] }, { non: { episodio: "c4_ep_cerignola" } }] }, testo: "La cartella di Cerignola sta sempre lì, legata. Ogni tanto il signore la raddrizza." },
          { se: { tutti: [{ episodio: "c4_ep_cerignola" }, { non: { episodio: "c4_ep_mandato" } }] }, testo: "La cartella l'ha richiusa. «Torniamo all'estate», dice. In quell'estate, quando ci ripenso, c'è sempre il sole." },
          { se: { tutti: [{ episodio: "c4_ep_cerignola" }, { episodio: "c4_ep_mandato" }, { non: { episodio: "c4_ep_rosso" } }] }, testo: "«E allora passò dall'altra parte», dice il signore. A dirlo ci vuole un momento. Io ci misi un inverno." },
          { se: { tutti: [{ episodio: "c4_ep_cerignola" }, { episodio: "c4_ep_rosso" }] }, testo: "Mi è rimasto il bosco, una sera di primavera. Quella la vedo bene. Ci ho pensato più che alle altre." }
        ],
        episodi: [
          { id: "c4_ep_lista", titolo: "La lista", nota: "Don Placido mi chiama in cucina, e scrive.", vai: "c4_lista" },
          { id: "c4_ep_promessa", titolo: "Il colonnello", nota: "A Potenza, con la coccarda sul petto.", vai: "c4_potenza", obbligato: true },
          { id: "c4_ep_volturno", titolo: "Il fiume grande", nota: "Il signore vuole la battaglia.", vai: "c4_dove", dopo: ["c4_ep_promessa"] },
          { id: "c4_ep_ritorno", titolo: "I gradini", nota: "Di nuovo a casa. I contadini chiedono della terra.", vai: "c4_letto", dopo: ["c4_ep_promessa", "c4_ep_lista"] },
          { id: "c4_ep_mandato", titolo: "Bussano piano", nota: "Una notte di novembre, a Rionero.", vai: "c4_avviso", obbligato: true, dopo: ["c4_ep_promessa"] },
          { id: "c4_ep_pane", titolo: "Il pane", nota: "Tre uomini nel bosco, e la neve.", vai: "c4_bosco", dopo: ["c4_ep_mandato"] },
          { id: "c4_ep_rosso", titolo: "L'altra coccarda", nota: "Mi richiamano, e stavolta mi fanno salire.", vai: "c4_rosso", obbligato: true, dopo: ["c4_ep_mandato"] },
          { id: "c4_ep_cerignola", titolo: "La cartella", nota: "Nel libro, a gennaio, c'è un salto.", vai: "c4_gennaio", obbligato: true },
          // Chi tace gennaio non lo riapre: la pagina sparisce.
          { id: "c4_ep_riscatto", titolo: "Ripacandida", nota: "Un altro foglio di quel gennaio.", vai: "c4_riscatto", dopo: ["c4_ep_cerignola"], se: { non: { flag: "c4_taciuto" } } }
        ],
        esci: "Gli racconto come raccolsi gli uomini",
        prossimo: "c4_voce"
      },

      // --------------------------------------------- c4_ep_lista, «La lista»
      c4_lista: {
        tipo: "ordine_ricevuto", da: "c4_placido", luogo: "Rionero in Vulture", anno: "agosto 1860", titolo: "La lista",
        immagine: vignetta("c4_cucina"),
        testo: [
          "Venne a cercarmi un servo, di notte. Don Placido mi voleva parlare, e dovevo entrare dalla cucina. Stava con i comitati, gente che di nascosto preparava la rivolta contro il re. Gli serviva qualcuno che sapesse sparare.",
          "Dal cassetto del tavolo tirò fuori una coccarda, un nastro verde, bianco e rosso fatto a rosetta, e la mise davanti a me. Poi prese un foglio.",
          "«Chi ci aiuta sarà perdonato», disse. «Ma bisogna sapere di che cosa.»"
        ],
        ordine: "Dimmi tutto quello che hai fatto, dal principio. Io lo scrivo, e quello che sta scritto è perdonato.",
        esecuzioni: [
          { id: "tutto", fatto: "obbedito", etichetta: "Gli dico tutto, anche le cose di quest'anno",
            testo: ["Cominciai dalla diserzione. Poi i furti di sette, otto anni prima, che li avevo già pagati con i ferri. Poi quell'anno: a maggio tre cavalli a Gennaro Fortunato, a giugno un prete, il canonico Mugnolo, tenuto finché non pagarono, a luglio Anastasia di Ripacandida.", "Riempì il foglio davanti e dietro e lo chiuse nel cassetto, a chiave. «Bravo», disse. Un signore che mi diceva bravo per dei cavalli rubati non mi era mai capitato."],
            effetti: [q("testa", -1), { legame: ["c4_placido", 1] }, { memoria: "Un foglio scritto davanti e dietro, nel cassetto di don Placido." }] },
          { id: "vecchio", fatto: "a_modo_tuo", etichetta: "Gli dico solo le cose vecchie",
            testo: ["Gli dissi la diserzione, i furti, la condanna, la fuga da Brindisi. Tutta roba che stava già nei registri. Di quell'anno gli dissi che aveva fatto un gran caldo.", "Venne mezzo foglio. Lui si affacciò a guardare il cavallo con cui ero venuto, che era un gran bel cavallo. Poi chiuse il foglio nel cassetto, a chiave."],
            effetti: [q("testa", 1), { memoria: "A don Placido ho detto solo quello che si sapeva già." }] },
          { id: "niente", fatto: "disobbedito", etichetta: "«Prima scrivete il perdono, poi parlo.»",
            testo: ["Restò con la penna per aria. «Il perdono non lo firmo io», disse. «E allora non c'è fretta», dissi.", "Gli scappò da ridere. «E chi te le ha insegnate, queste cose? Un notaio?» Il foglio rimase bianco. Lui ci mise la data lo stesso, e lo chiuse nel cassetto, a chiave."],
            effetti: [q("testa", 1), { legame: ["c4_placido", -1] }, { memoria: "Un foglio bianco, con la data." }] }
        ],
        prossimo: "c4_piazza"
      },

      c4_piazza: {
        tipo: "scelta", luogo: "Rionero in Vulture", anno: "18 agosto 1860", titolo: "Di giorno, per la piazza",
        immagine: vignetta("c4_piazza"),
        effetti: [{ archivio: "arch_quarantotto" }, { incontra: "c4_bernardo" }],
        testo: [
          "Pochi giorni dopo partii con i volontari, la coccarda sul petto e il fucile in spalla. Attraversai Rionero di giorno. Non lo facevo da anni.",
          "In piazza c'erano i galantuomini, e quando passò la bandiera si levarono il cappello. Subito dietro la bandiera c'ero io. A ricordarmelo adesso, se lo levano per me.",
          { se: { fatto: ["cappello", "obbedito"] }, testo: "Mi venne in mente quella domenica: quattro volte giù e quattro volte su, davanti a questi stessi signori. Stavolta li contai. Erano undici." },
          { se: { fatto: ["cappello", "a_modo_tuo"] }, testo: "Una domenica, da ragazzo, ero uscito senza cappello per non doverlo levare a loro. Adesso ce l'avevo, e me lo tenni in testa." },
          { se: { fatto: ["cappello", "disobbedito"] }, testo: "Una domenica, da ragazzo, li avevo guardati io, col cappello calcato fino alle orecchie. Qualcuno se lo ricordava, lo vidi dalla faccia." },
          "I contadini stavano dall'altra parte, e non gridavano. Uno mi si mise accanto. Si chiamava Bernardo, zappava a giornata. Nel Quarantotto era entrato con gli altri nel bosco di Lagopesole a chiedere la terra. Aspettava da allora.",
          "«Carmine, ma questa terra ce la danno?»"
        ],
        opzioni: [
          { id: "si", etichetta: "«Ce la danno. Prepara la zappa.»",
            testo: ["Tornò indietro a dirlo agli altri. Lo sentii ripeterlo tre o quattro volte, e ogni volta la terra era un po' di più."],
            effetti: [{ flag: "c4_terra_promessa" }, { legame: ["c4_bernardo", 1] }, { memoria: "«Ce la danno», ho detto a Bernardo. Non lo sapevo." }] },
          { id: "non_so", etichetta: "«Non lo so. Io vado per la grazia mia.»",
            testo: ["Ci pensò un poco. «Almeno me lo dici», fece. Mi camminò accanto fino all'ultima casa, poi tornò a lavorare."],
            effetti: [q("cuore", 1), { legame: ["c4_bernardo", 1] }] },
          { id: "chiedi", etichetta: "«Chiedilo a don Placido. Sta là, col cappello in mano.»",
            testo: ["Ci andò davvero. Mi voltai a guardare: Bernardo parlava, e don Placido faceva di sì con la testa, con gli occhi alla bandiera."],
            effetti: [{ flag: "c4_terra_placido" }] }
        ],
        prossimo: "c4_mappa"
      },

      // ------------------------- c4_ep_promessa, «Il colonnello» (obbligato)
      c4_potenza: {
        tipo: "scelta", luogo: "Potenza", anno: "19 agosto 1860", titolo: "Il colonnello",
        immagine: vignetta("c4_potenza"),
        testo: [
          "Il 18 agosto Potenza si sollevò e il governo dei Borbone finì. Noi tre partimmo coi volontari del capitano Mennuni. Il giorno dopo ci portarono davanti alla Giunta, quelli che avevano preso il comando. Il capo militare era un colonnello, Camillo Boldoni.",
          "«Sai sparare?», mi chiese. «Sono stato artigliere.» «Di chi?» «Di Ferdinando II.» «Non fa niente», disse.",
          { se: { tratto: "soldato" }, testo: "Mi ero messo sull'attenti senza pensarci. Lui se ne accorse, e gli piacque." },
          "Ci davano cavalli e armi. E a guerra finita, disse, libertà e perdono. Lo disse in piedi, mentre firmava un'altra cosa.",
          "D'Amato mi diede di gomito. Toccava a me."
        ],
        opzioni: [
          { id: "parola", etichetta: "«Mi basta la parola di un colonnello.»",
            testo: ["Gli fece piacere. Mi diede la mano, sopra le carte. «E il cavallo, dopo, me lo tengo?», chiesi. Risero tutti. «Vedremo», disse.", "Per le scale D'Amato disse che era meglio farsela scrivere, quella parola. Io ero contento. Del perdono non dubitavo. Era del cavallo che non mi fidavo."],
            effetti: [{ flag: "c4_fidato" }, { memoria: "Il colonnello mi ha dato la mano, sopra le carte." }] },
          { id: "scritto", etichetta: "«Me lo mettete per iscritto, colonnello?»",
            testo: ["Smisero tutti di parlare. Boldoni prese un foglio, scrisse tre righe, firmò e me lo diede. Per le scale lo lessi. *Si consegnano al volontario Crocco un cavallo e un fucile.* Del perdono non c'era una parola. Mi aveva fatto la ricevuta di quello che dovevo restituire."],
            effetti: [q("testa", 1), { flag: "c4_ricevuta" }, { memoria: "Una carta firmata dal colonnello: un cavallo e un fucile." }] }
        ],
        prossimo: "c4_carte_promessa"
      },

      c4_carte_promessa: {
        tipo: "carte", titolo: "Chi promise", anno: "agosto 1860", immagine: vignetta("carte"),
        intro: ["«Ma la promessa, precisamente, chi gliela fece?», dice il signore. Ha un foglio per ogni risposta."],
        voci: [
          { chi: "Gli atti del processo", fonte: "In B. Del Zio, Il brigante Crocco e la sua autobiografia, 1903, p. 122", tono: "neutro", etichetta: "documentato",
            testo: ["Il colonnello Boldoni promise a Crocco libertà e perdono, per prudenza o perché ne aveva bisogno."] },
          { chi: "Carmine Crocco, davanti ai giudici", fonte: "Interrogatorio di Potenza, agosto 1872", tono: "indulgente", etichetta: "controverso",
            testo: ["Dice che fu Giacinto Albini, il governatore messo dagli insorti, e che lo fece a guerra finita: sulle vecchie colpe non si sarebbe più tornati."] },
          { chi: "Carmine Crocco, nel libro", fonte: "Autobiografia, 1903", tono: "indulgente", etichetta: "controverso",
            testo: ["Non fa il nome di nessuno. Scrive di essere stato «sicuro di avere ottenuto una tacita grazia». Tacita vuol dire che nessuno l'aveva detta."] },
          { chi: "Carmine Crocco, intervistato in carcere", fonte: "In R. Ribolla, Voci dall'ergastolo, 1903", tono: "popolare", etichetta: "controverso",
            testo: ["Racconta che fu invitato a presentarsi, e che disse di no: «io non accettai per paura che mi facessero subire un processo e mi diedi di nuovo alla macchia»."] },
          { chi: "Ettore Cinnella, storico", fonte: "Carmine Crocco. Un brigante nella grande storia, cap. IV", tono: "neutro", etichetta: "documentato",
            testo: ["Che il perdono gli fu promesso lo dà per certo. Ma era una promessa con una condizione: servire con lealtà il governo nuovo. A presentarlo al colonnello fu Pasquale Corona, un proprietario di Rionero."] },
          { chi: "Questa partita", tono: "neutro", etichetta: "inventato",
            testo: [
              { se: { flag: "c4_fidato" }, testo: "Il vecchio dice che si fidò. Di scritto non chiese niente." },
              { se: { flag: "c4_ricevuta" }, testo: "Il vecchio dice che chiese una carta, e che parlava di un cavallo e di un fucile. Nelle fonti che abbiamo letto quella carta non c'è." }
            ] }
        ],
        sblocca: ["c4_arch_promessa"], prossimo: "c4_mappa"
      },

      // ------------------------------------ c4_ep_volturno, «Il fiume grande»
      c4_dove: {
        tipo: "scelta", luogo: "Portoferraio, il carcere", anno: "primi anni del Novecento", titolo: "Il fiume grande",
        testo: [
          "«E poi il Volturno», dice il signore. È un fiume vicino a Capua: là i volontari di Garibaldi si batterono con l'esercito del re.",
          "«Voi ci sareste andato?», gli chiedo. «Di corsa», dice, e diventa rosso come un ragazzo.",
          "Ai giudici, nel 1872, dissi che c'ero. Nel libro non ne ho parlato. E c'è gente che giura di avermi visto a Melfi, in quei due mesi, a fare la pattuglia sulle strade."
        ],
        opzioni: [
          { id: "volturno", etichetta: "«C'ero, coi garibaldini. Scrivete.»",
            testo: ["Comincia a scrivere prima che cominci io."], prossimo: "c4_campo" },
          { id: "comandavo", se: ALTA("ombra"), etichetta: "«C'ero, e un pezzo della battaglia la comandai io.»",
            testo: [
              "Gli racconto il fumo, il ponte, gli uomini che si voltavano a guardare me. Mi viene facile. Dico pure il colore del cavallo.",
              "Lui scrive due pagine, e non mi ferma mai. Quando ho finito tira fuori i fogli suoi e li allinea sul tavolo, piano piano. Così capisco che non mi ha creduto."
            ],
            effetti: [q("ombra", 1), { memoria: "Al Volturno, dico io, comandavo." }], prossimo: "c4_carte_dove" },
          { id: "melfi", etichetta: "«Stavo a Melfi, di pattuglia.»",
            testo: ["Il pennino si ferma. «A Melfi», ripete. Lo scrive, ma piccolo."], prossimo: "c4_melfi" }
        ],
        prossimo: "c4_campo"
      },

      c4_campo: {
        tipo: "scelta", luogo: "Vicino a Capua", anno: "autunno 1860, a sentire lui", titolo: "Con il Generale",
        immagine: vignetta("c4_campo"),
        testo: [
          "Andammo dietro al Generale: Napoli, Santa Maria, Capua, il Ponte della Valle. Li dico in fila, e il signore li scrive in fila.",
          "C'era gente del nord che parlava e non si capiva niente. Uno studente, la sera, volle sapere per che cosa combattevo. «Per la grazia», dissi. Lui capì la grazia di Dio, e mi lasciò dormire.",
          { se: { flag: "c4_ricevuta" }, testo: "Gli feci vedere la carta del colonnello, perché studiava da avvocato. La lesse due volte. «È valida», disse. «Per il cavallo.»" },
          "«E la battaglia?», dice il signore. Fumo, gli dico. A starci in mezzo non si vede niente. Aspetta. Poi gli esce, piano: «E lui, da vicino, com'era?»"
        ],
        opzioni: [
          { id: "lontano", etichetta: "«L'ho visto una volta sola, da lontano.»",
            testo: ["«E com'era?» «Piccolo», gli dico. «Era lontano.» Scrive *da lontano*. Ci è rimasto male, e un poco ci rimango male pure io."],
            effetti: [q("ombra", 1), q("paura", -1)] },
          { id: "mano", etichetta: "«Mi diede la mano.»",
            testo: ["«E che cosa le disse?» Ci devo pensare. «Che faceva freddo.» Lo scrive, parola per parola. Se l'avessi detto io, che faceva freddo, non l'avrebbe scritto."],
            effetti: [q("ombra", 1), { memoria: "Garibaldi mi ha dato la mano, e ha detto che faceva freddo." }] }
        ],
        prossimo: "c4_carte_dove"
      },

      c4_melfi: {
        tipo: "scelta", luogo: "La strada di Melfi", anno: "settembre 1860", titolo: "Chi va là",
        testo: [
          "A Melfi comandava Decio Lordi, il sottoprefetto, cioè l'uomo del governo nuovo per tutto il distretto. Noi giravamo per le strade, di notte, a fermare chi portava armi o lettere per quelli del re.",
          "Una notte fermammo un uomo con due muli carichi di farina. Parlava, parlava, e carte non ne aveva. L'ordine era di portare a Melfi chi non aveva carte."
        ],
        opzioni: [
          { id: "porta", etichetta: "Lo porto a Melfi. L'ordine è quello",
            testo: ["Parlò per tutta la strada. Lo consegnai all'alba, con i muli e la farina, e mi dissero bravo. Lui lo lasciarono andare dopo due giorni. Dei muli gliene ridiedero uno."],
            effetti: [q("cuore", -1), { flag: "c4_s_porta" }] },
          { id: "passa", etichetta: "Lo lascio passare",
            testo: ["«Vai», gli dissi, «e statti zitto.» Mi baciò le mani. Zitto non ci stette: lo sentii cantare fino al ponte."],
            effetti: [q("banda", 1), { flag: "c4_s_passa" }] },
          { id: "carta", etichetta: "Gli faccio una carta io",
            testo: ["Appoggiai il foglio sulla schiena del mulo e scrissi: *Può passare. Crocco, volontario.* Lui non sapeva leggere. Se la mise nel cappello. Passò due posti di guardia, con la firma mia."],
            effetti: [q("banda", 1), { flag: "c4_s_carta" }, { memoria: "«Può passare. Crocco, volontario.»" }] }
        ],
        prossimo: "c4_carte_dove"
      },

      c4_carte_dove: {
        tipo: "carte", titolo: "Dov'era Crocco", anno: "agosto–ottobre 1860", immagine: vignetta("carte"),
        intro: ["Questi fogli, si vede, il signore avrebbe preferito non portarli."],
        voci: [
          { chi: "Carmine Crocco, davanti ai giudici", fonte: "Interrogatorio di Potenza, agosto 1872", tono: "indulgente", etichetta: "controverso",
            testo: ["«Seguimmo il Generale a Napoli, S. Maria, Capua, Ponte della Valle». Nel libro uscito nel 1903 di tutto questo non c'è niente."] },
          { chi: "Carmine Crocco, intervistato in carcere", fonte: "In R. Ribolla, Voci dall'ergastolo, 1903", tono: "popolare", etichetta: "controverso",
            testo: ["Gli chiesero se avesse conosciuto Garibaldi. «Personalmente no», rispose."] },
          { chi: "Due testimoni", fonte: "In B. Del Zio, 1903, p. 122", tono: "neutro", etichetta: "documentato",
            testo: ["Lo ricordano a Melfi, di pattuglia agli ordini del sottoprefetto, per circa due mesi. Uno dei due è un canonico."] },
          { chi: "Due storici, Ettore Cinnella e Carmine Pinto", fonte: "Carmine Crocco, cap. IV; Il brigante e il generale, «Il mestiere del brigante»", tono: "neutro", etichetta: "controverso",
            testo: ["Per Cinnella «nulla di certo si sa» su Crocco in quelle battaglie. Per Pinto è un mito, smentito al processo: al massimo avrà fatto la guardia alle strade di Auletta."] },
          { chi: "Il vecchio, al signore col quaderno", tono: "indulgente", etichetta: "inventato",
            testo: [
              { se: { scelto: ["c4_campo", "lontano"] }, testo: "Dice che al Volturno c'era, e che Garibaldi lo vide da lontano. Un riscontro non l'abbiamo trovato." },
              { se: { scelto: ["c4_campo", "mano"] }, testo: "Dice che al Volturno c'era, e che Garibaldi gli diede la mano. La mano non sta in nessuna carta, nemmeno nelle sue." },
              { se: { scelto: ["c4_dove", "comandavo"] }, testo: "Dice che al Volturno comandava. Questo non lo disse nemmeno ai giudici." },
              { se: { scelto: ["c4_dove", "melfi"] }, testo: "Dice che stava a Melfi, e che il Volturno non lo vide. Ai giudici aveva detto il contrario." }
            ] }
        ],
        sblocca: ["c4_arch_garibaldino"], prossimo: "c4_mappa"
      },

      // ------------------------------------------- c4_ep_ritorno, «I gradini»
      c4_letto: {
        tipo: "scelta", luogo: "Rionero in Vulture", anno: "ottobre 1860", titolo: "La carta",
        effetti: [{ incontra: "padre" }],
        testo: [
          "A ottobre tornai a Rionero da uomo libero. La prima notte nel letto non presi sonno, era troppo morbido. Mi stesi per terra, e la mattina mia sorella mi trovò lì.",
          "Mio padre era invecchiato, e parlava ancora meno. Mi girò intorno per tre giorni, poi una sera chiuse la porta e si sedette. «Quando uscii io», disse, «mi diedero una carta, con il bollo. La portavo sempre addosso. Tu ce l'hai, la carta?»"
        ],
        opzioni: [
          { id: "non_serve", etichetta: "«Adesso non serve più, tata. Sono cambiate le cose.»",
            testo: ["Guardò dalla finestra. Passava don Placido, e salutava la gente. «Sono cambiate», disse mio padre. «E quello chi è?»"] },
          { id: "colonnello", se: { flag: "c4_ricevuta" }, etichetta: "Gli faccio vedere quella del colonnello",
            testo: ["Non sapeva leggere. Cercò il bollo con il dito, e non lo trovò. «Che dice?» «Che ho avuto un cavallo.» La piegò con attenzione e me la ridiede. «Le scarpe tienile vicino al letto», disse."],
            effetti: [q("cuore", 1)] },
          { id: "vero", etichetta: "«No, tata. Non ce l'ho.»",
            testo: ["Fece di sì con la testa. Andò a prendere il fiasco e me ne versò un bicchiere. «Allora le scarpe tienile vicino al letto», disse."],
            effetti: [q("cuore", 1), { legame: ["padre", 1] }] }
        ],
        prossimo: "c4_municipio"
      },

      c4_municipio: {
        tipo: "ordine_ricevuto", da: "c4_placido", luogo: "Rionero in Vulture", anno: "ottobre 1860", titolo: "A suo tempo",
        immagine: vignetta("c4_municipio"),
        testo: [
          "In paese comandavano gli stessi di prima. Don Placido adesso era capitano della guardia nazionale, la gente del paese che il governo nuovo aveva armato.",
          "Una mattina una trentina di contadini si sedettero sui gradini del municipio. Volevano sapere della terra. In mezzo c'era Bernardo.",
          { se: { flag: "c4_terra_promessa" }, testo: "«L'ha detto pure Carmine», ripeteva, e mi indicava." },
          { se: { flag: "c4_terra_placido" }, testo: "«Don Placido ad agosto mi ha detto di sì», ripeteva, e faceva vedere come: con la testa." },
          "Don Placido mi chiamò di sopra e mi portò vicino alla finestra."
        ],
        ordine: "Tu sei uno di loro, ti danno retta. Digli che la terra si darà a suo tempo, e che se ne tornino a casa.",
        esecuzioni: [
          { id: "dico", fatto: "obbedito", etichetta: "Scendo e glielo dico",
            testo: ["Lo dissi parola per parola. *A suo tempo.* Detto da me suonava anche peggio. Si alzarono uno alla volta, pulendosi i calzoni. «A suo tempo quando?», mi chiese Bernardo. Non lo sapevo."],
            effetti: [q("banda", -1), { legame: ["c4_bernardo", -1] }] },
          { id: "elenco", fatto: "a_modo_tuo", etichetta: "Gli faccio mettere i nomi su un foglio",
            testo: ["«Se non sta scritto, quelli dicono che non siete mai venuti», gli dissi. Mi sedetti sul gradino e feci l'elenco: il nome, e accanto quanta terra voleva. Chiedevano poco. Poi se ne andarono a casa, contenti che ci fosse una carta."],
            effetti: [{ flag: "c4_elenco" }, { legame: ["c4_bernardo", 1] }] },
          { id: "siedo", fatto: "disobbedito", etichetta: "Scendo e mi siedo con loro",
            testo: ["Si strinsero e mi fecero posto. Restammo lì tutta la mattina. La guardia nazionale guardava noi, noi guardavamo la finestra. Poi venne giù l'acqua, e a casa ci mandò quella."],
            effetti: [q("banda", 1), { legame: ["c4_bernardo", 1] }] }
        ],
        rapporto: {
          domanda: "Se ne sono andati tutti? E chi è che parla per loro?",
          risposte: [
            { id: "canio", detto: "verita", etichetta: "«Tutti. Parla Bernardo.»",
              testo: ["Se lo segnò su un pezzetto di carta. A Bernardo non fecero niente, non lo toccarono nemmeno. Solo che da quella settimana nessuno lo chiamò più a zappare."],
              effetti: [{ flag: "c4_bernardo_nome" }, { archivio: "c4_arch_terra" }, { legame: ["c4_bernardo", -3] }, { memoria: "«Parla Bernardo», ho detto. Non l'hanno toccato nemmeno." }] },
            { id: "io", detto: "bugia", etichetta: "«Tutti. Per loro parlo io.»",
              testo: ["Non era vero, e mi piacque dirlo. Mi guardò come se fossi entrato in quel momento. Poi prese un pezzetto di carta e si segnò un nome. Corto. Il mio."],
              effetti: [{ flag: "c4_parlo_io" }, { archivio: "c4_arch_terra" }, { legame: ["c4_bernardo", 2] }, { memoria: "«Per loro parlo io.» Mi piacque dirlo." }] },
            { id: "foglio", detto: "verita", se: { flag: "c4_elenco" }, etichetta: "«Sta tutto scritto. Ecco l'elenco.»",
              testo: ["Glielo diedi io, con le mani mie. Trentuno nomi, e il primo era Bernardo, perché stava seduto accanto a me. Credevo che servisse per la terra. Servì a loro, per sapere chi non chiamare più a giornata."],
              effetti: [{ flag: "c4_bernardo_nome" }, { flag: "c4_elenco_dato" }, { archivio: "c4_arch_terra" }, { legame: ["c4_bernardo", -3] }, { memoria: "Trentuno nomi, scritti da me, consegnati da me." }] }
          ]
        },
        prossimo: "c4_mappa"
      },

      // -------------------------- c4_ep_mandato, «Bussano piano» (obbligato)
      c4_avviso: {
        tipo: "narrazione", luogo: "Rionero in Vulture", anno: "novembre 1860", titolo: "Bussano piano",
        effetti: [{ incontra: "c4_bernardo" }],
        testo: [
          "*Vivevo tranquillo*, ho scritto nel libro, ed è vero. Stavo da mio padre, e la domenica i galantuomini rispondevano al saluto.",
          { se: { non: { flag: "c4_bernardo_nome" } }, testo: "Una notte di novembre bussarono piano. Era Bernardo, uno che zappava a giornata, con le scarpe in mano per non farsi sentire. «C'è un mandato col nome tuo», disse. «Scaricavo la legna da don Placido, e parlavano forte.»" },
          { se: { flag: "c4_bernardo_nome" }, testo: "Una notte di novembre bussarono piano. Quando aprii non c'era più nessuno. Sotto la porta avevano infilato un foglietto: *C'è un mandato per Crocco*. La firma non c'era. Pensai a chi poteva essere stato. Bernardo lo esclusi subito." },
          "Un mandato d'arresto. Per che cosa, non si sapeva. Pensai alla fuga da Brindisi. Pensai ai cavalli, e a quello di Ripacandida, che a luglio ci eravamo tenuti finché non pagarono. Il governo era cambiato, ma per il giudice io ero sempre quello.",
          { se: { tutti: [{ episodio: "c4_ep_ritorno" }, { non: { scelto: ["c4_letto", "non_serve"] } }] }, testo: "Le scarpe stavano vicino al letto, come aveva detto mio padre. Lui era sveglio, e non chiese niente." },
          { se: { scelto: ["c4_letto", "non_serve"] }, testo: "Le scarpe non le trovavo. Me le diede mio padre. Le teneva lui, vicino al letto suo." },
          "Andai da don Placido, dalla cucina."
        ],
        prossimo: "c4_cassetto"
      },

      c4_cassetto: {
        tipo: "scelta", luogo: "Rionero in Vulture", anno: "novembre 1860", titolo: "Il cassetto",
        immagine: vignetta("c4_cucina"),
        testo: [
          "Era sveglio, e vestito. Sulla giacca aveva sempre la coccarda a tre colori.",
          { se: { flag: "c4_fidato" }, testo: "«Il colonnello me l'aveva promesso», dissi. «E dove sta scritto?», disse lui. Lo chiese con gentilezza." },
          { se: { flag: "c4_ricevuta" }, testo: "Gli misi davanti la carta del colonnello. La lesse e me la restituì. «Qui c'è scritto che hai avuto un cavallo», disse. «L'hai riportato?»" },
          { se: { fatto: ["c4_lista", "obbedito"] }, testo: "«Voi avete il foglio», dissi. «Quello che sta scritto è perdonato.» Si guardò le mani. «Il foglio me l'ha chiesto il giudice», disse." },
          { se: { fatto: ["c4_lista", "a_modo_tuo"] }, testo: "Tirò fuori il mezzo foglio di agosto. «Tutto questo è perdonato», disse. «Ma il giudice parla di tre cavalli, e qui cavalli non ne vedo.»" },
          { se: { fatto: ["c4_lista", "disobbedito"] }, testo: "Tirò fuori il foglio bianco, con la data. «Tu non mi hai voluto dire niente», disse. «Che cosa dovevo far perdonare?»" },
          "Poi disse che un modo c'era. Se mi presentavo, dei miei servizi avrebbero tenuto conto, a tempo debito. Mi mise in mano il cappello. «Domattina vai dal giudice. Da solo, e senza armi.»"
        ],
        opzioni: [
          { id: "vado", etichetta: "Domattina ci vado",
            testo: ["Ci andai davvero. Mi feci la barba, lasciai il fucile e arrivai fino all'angolo. Davanti alla porta del giudice c'erano quattro guardie, e una aveva la corda in mano. Tornai indietro camminando piano. Fuori dal paese mi misi a correre."],
            effetti: [q("testa", -1), { memoria: "Mi ero fatto la barba per andare dal giudice." }] },
          { id: "mando", etichetta: "Dico di sì, e mando qualcuno a vedere",
            testo: ["«Domattina», dissi. Ma alla porta del giudice ci mandai un ragazzino a vendere le uova. Mi portò indietro le uova e la notizia: quattro guardie nel cortile, con la corda. Io stavo già sopra il paese, da dove si vede la strada."],
            effetti: [q("testa", 1), { tratto: "diffidare" }, { memoria: "Un ragazzino con le uova, mandato a contare le guardie." }] },
          { id: "no", etichetta: "«E la prima promessa che fine ha fatto?»",
            testo: ["Non rispose. Si mise a cercare qualcosa sul tavolo. «Allora tenetevi pure la seconda», dissi, e uscii dal portone davanti, quello dei signori. Prima di giorno ero nel bosco di Monticchio."],
            effetti: [q("paura", 1), { tratto: "diffidare" }, { memoria: "Sono uscito dal portone, non dalla cucina." }] },
          { id: "cassetto", se: NON_BASSA("paura"), etichetta: "Mi alzo e il cassetto lo apro io",
            testo: ["Lui tirò indietro la sedia e non disse una parola. Un signore che in casa sua aspetta che tu abbia finito: questo mi fece impressione. Presi tutte le carte che c'erano e le misi nella stufa.", "«Il giudice ne ha già le copie», disse, quando furono cenere. Lo disse piano, però. Il cappello me lo rimisi da solo."],
            effetti: [{ flag: "c4_cassetto_aperto" }, { tratto: "diffidare" }, { memoria: "Le carte di don Placido nella stufa, e lui che guarda." }] }
        ],
        prossimo: "c4_carte_mandato"
      },

      c4_carte_mandato: {
        tipo: "carte", titolo: "Perché la grazia non arrivò", anno: "settembre–novembre 1860", immagine: vignetta("carte"),
        intro: ["«Guardi la data», dice il signore. «Settembre. A settembre lei aveva ancora la coccarda sul petto.»"],
        voci: [
          { chi: "Carmine Crocco", fonte: "Autobiografia, 1903", tono: "indulgente", etichetta: "controverso",
            testo: ["Scrive che viveva «tranquillo in paese da due mesi», quando a novembre fu «segretamente avvertito, esservi per me un mandato d'arresto»."] },
          { chi: "Due uffici di Potenza", fonte: "Lettere del 5 e 17 settembre 1860, in Del Zio, pp. 123–124", tono: "neutro", etichetta: "documentato",
            testo: ["Il 5 il procuratore generale ordina di procedere per il sequestro di Michele Anastasia, di Ripacandida, preso a luglio. Il giudice del posto obietta che Boldoni ha dato la libertà a quegli uomini. Il 17 risponde l'ufficio del governatore: il governo prodittatoriale, quello provvisorio di Garibaldi, non ha fatto nessuna legge di perdono. Il processo va avanti, e dei servizi si terrà conto a tempo debito."] },
          { chi: "La sentenza del 1872", fonte: "Corte d’assise di Potenza, 11 settembre 1872, letta in una trascrizione in rete", tono: "accusatorio", etichetta: "documentato",
            testo: ["Lo condanna anche per il sequestro di Francesco Megale, il 21 agosto 1860: due giorni dopo quello in cui, dice Crocco, lo presentarono al colonnello."] },
          { chi: "Carmine Pinto, storico", fonte: "Il brigante e il generale, 2022, «Il mestiere del brigante»", tono: "neutro", etichetta: "controverso",
            testo: ["Per lui Megale fu rilasciato il 14 agosto, prima che Potenza insorgesse: una settimana prima della data che dà la sentenza. A ottobre, scrive, Crocco era di servizio alla votazione di Ripacandida, e il capitano della guardia nazionale era Michele Anastasia. Lo riconobbe."] },
          { chi: "Carmine Crocco, davanti ai giudici", fonte: "Interrogatorio di Potenza, agosto 1872", tono: "indulgente", etichetta: "controverso",
            testo: ["Prometteva e ordinava lo stesso governatore, dice. «Non essendoci stata mantenuta la prima promessa noi non credemmo alla seconda.»"] },
          { chi: "Carmine Crocco, nel libro", fonte: "Autobiografia, 1903", tono: "indulgente", etichetta: "controverso",
            testo: ["Sospetta di due persone: il governatore e il sottoprefetto Decio Lordi, proprio quello che gli aveva dato armi e cavalli per la rivoluzione. Ma scrive: «non so con quanta verità». Del sequestro di Michele Anastasia, che era il motivo del processo, nelle sue memorie tace."] },
          { chi: "Questa partita", tono: "neutro", etichetta: "inventato",
            testo: [
              "Il vecchio parla di cavalli e di un sequestro di luglio. Di Francesco Megale non dice niente.",
              { se: { flag: "c4_cassetto_aperto" }, testo: "Le carte di don Placido, dice, le bruciò lui. Quelle di Potenza sono ancora qui." }
            ] }
        ],
        sblocca: ["c4_arch_mandato"], prossimo: "c4_mappa"
      },

      // ------------------------------------------------ c4_ep_pane, «Il pane»
      c4_bosco: {
        tipo: "ordine_dato", luogo: "Il bosco di Monticchio", anno: "dicembre 1860", titolo: "Il pane",
        immagine: vignetta("c4_bosco"),
        testo: [
          "Quando penso a quell'inverno siamo sempre in tre. Eravamo di più, ma gli altri non mi vengono.",
          { se: { flag: "c4_bernardo_nome" }, testo: "Uno era Bernardo. In paese non lavorava più, e sapeva chi aveva fatto il suo nome. Me lo disse la prima sera, e poi non ne parlò più." },
          { se: { non: { flag: "c4_bernardo_nome" } }, testo: "Uno era Bernardo, salito dietro a me. «La terra non la danno», disse, e si mise a spaccare la legna." },
          "L'altro era Oronzo, un mulattiere: conosceva tutte le osterie e parlava con tutti.",
          { se: { flag: "c4_s_porta" }, testo: "Era quello che avevo consegnato a Melfi. Il mulo che non gli avevano ridato me lo ricordava ogni sera." },
          { se: { flag: "c4_s_passa" }, testo: "Era quello che avevo lasciato passare sulla strada di Melfi. Raccontava che gli avevo salvato la vita." },
          { se: { flag: "c4_s_carta" }, testo: "Era quello della strada di Melfi. La carta che gli avevo fatto la teneva ancora nel cappello." },
          "Il pane era finito. A Rionero mia sorella ce lo passava dalla finestra di dietro, ma le guardie giravano. E io volevo sapere che aria tirava da don Placido.",
          "Bernardo in paese non lo guardava nessuno, uno zappatore è uno zappatore. Oronzo passava dappertutto, però se trovava da chiacchierare si fermava. A me mi cercavano. Dall'alto si vedeva la strada. E c'erano tre cavalli da tenere buoni."
        ],
        persone: ["c4_oronzo", "c4_bernardo", "io"],
        compiti: [
          { id: "pane", etichetta: "scendere a prendere il pane", frase: "scendi da mia sorella a prendere il pane", frase_io: "scendo da mia sorella a prendere il pane", unico: true },
          { id: "placido", etichetta: "passare da don Placido", frase: "passi da don Placido e senti che aria tira", frase_io: "passo da don Placido e sento che aria tira", unico: true },
          { id: "strada", etichetta: "guardare la strada", frase: "guardi la strada, e se viene qualcuno fischi", frase_io: "guardo la strada, e se viene qualcuno fischio" },
          { id: "cavalli", etichetta: "restare con i cavalli", frase: "resti con i cavalli", frase_io: "resto con i cavalli", unico: true }
        ],
        modi: [
          { id: "zitto", etichetta: "senza chiacchiere", frase: "e non ti fermi a parlare con nessuno" },
          { id: "presto", etichetta: "prima di giorno", frase: "e torni prima che faccia giorno" }
        ],
        obbligatori: ["pane"],
        repliche: {
          c4_oronzo: {
            pane: "«Da tua sorella? Allora mi lavo la faccia.»",
            placido: "«Quello il vino ce l'ha buono.»",
            strada: "«A guardare la strada? E con chi parlo?»",
            cavalli: "«Io capisco i muli. I cavalli si credono signori.»"
          },
          c4_bernardo: {
            pane: "«Passo davanti a casa mia.» Lo dice, e resta lì un momento.",
            placido: "«Quello mi fa aspettare per le scale.» Però si alza.",
            strada: "«Va bene.» E va a cercarsi un posto asciutto.",
            cavalli: "Va dai cavalli e non dice niente. Con le bestie parla di più."
          }
        },
        esiti: [
          // Carmine scende, qualcuno guarda la strada
          { se: { tutti: [{ assegna: { io: "pane" } }, QUALCUNO_ALLA_STRADA] },
            testo: conPlacido([
              "Scesi io. Mia sorella aveva già aperto la finestra. Mi passò tre pani dentro un panno, caldi, e mi tenne la mano un momento. «Sei magro», disse.",
              { se: { assegna: { c4_bernardo: "strada" } }, testo: "Poi sentii il fischio di Bernardo, dal monte, uno solo e lungo." },
              { se: { assegna: { c4_oronzo: "strada" } }, testo: "Poi sentii fischiare Oronzo, dal monte. Fischiò tanto che si svegliarono pure i cani." },
              "Le guardie salivano dalla piazza. Io ero già nell'orto, col pane sotto la giacca. Quando ne mangiammo era ancora tiepido."
            ]),
            effetti: [q("banda", 1), { legame: ["c4_bernardo", 1] }, { memoria: "«Sei magro», disse mia sorella dalla finestra." }] },
          // Carmine scende, nessuno guarda la strada
          { se: { assegna: { io: "pane" } },
            testo: conPlacido([
              "Scesi io, e a guardare la strada non avevo messo nessuno. Me ne ricordai quando sentii gli scarponi in fondo al vicolo.",
              "Mia sorella chiuse la finestra e fece bene. Scappai per gli orti con un pane solo. Una scarpa rimase nel fango, e la strada fino al bosco la feci con un piede nudo nella neve. Nessuno mi domandò niente, ma tutti e due mi guardavano il piede."
            ]),
            effetti: [q("banda", -1), { memoria: "Una scarpa nel fango, e nessuno sulla strada a fischiare." }] },
          // Oronzo scende, avvertito di non parlare
          { se: { tutti: [{ assegna: { c4_oronzo: "pane" } }, { modo: { c4_oronzo: "zitto" } }] },
            testo: conPlacido([
              "Oronzo tornò che faceva giorno, con tre pani e una faccia da funerale. Aveva incontrato un compare, il sagrestano e un tale che gli doveva dei soldi, e non aveva detto una parola a nessuno. «Nemmeno per i soldi?» «Avevi detto con nessuno.»",
              "Poi si sedette e parlò fino a mezzogiorno. Lo lasciammo parlare."
            ]),
            effetti: [q("banda", 1), { legame: ["c4_oronzo", 2] }, { memoria: "Oronzo zitto per una notte intera." }] },
          // Oronzo scende e chiacchiera, ma la strada è guardata
          { se: { tutti: [{ assegna: { c4_oronzo: "pane" } }, QUALCUNO_ALLA_STRADA] },
            testo: conPlacido([
              "Oronzo il pane lo prese subito. Poi passò davanti all'osteria. A mezzogiorno sulla strada c'era lui, che saliva cantando, e un pezzo più indietro c'erano sei guardie che salivano senza cantare.",
              { se: { assegna: { c4_bernardo: "strada" } }, testo: "Li vide Bernardo, e fischiò." },
              { se: { assegna: { io: "strada" } }, testo: "Li vidi io, e fischiai." },
              "Facemmo in tempo a prendere i cavalli e a cambiare posto. Il fuoco lo lasciammo acceso, e la pentola sopra. Che a Oronzo bisognava dirlo prima, lo sapevo."
            ]),
            effetti: [q("banda", -1), { legame: ["c4_oronzo", -1] }, { memoria: "Oronzo che sale cantando, e sei guardie dietro." }] },
          // La strada non la guarda nessuno, ma il nome di Carmine basta a fermare le guardie
          { se: { tutti: [{ assegna: { c4_oronzo: "pane" } }, NON_BASSA("paura")] },
            testo: conPlacido([
              "Oronzo il pane lo prese subito. Poi passò davanti all'osteria, e lì gli offrirono da bere. Arrivò nel bosco cantando, e dietro di lui c'erano sei guardie. Sulla strada non avevo messo nessuno.",
              "Arrivarono ai primi alberi e si fermarono. Li sentivamo parlare. «Là dentro c'è Crocco», disse uno. Restarono lì il tempo di una pipa, poi tornarono giù."
            ]),
            effetti: [q("banda", 1), { memoria: "Sei guardie ferme ai primi alberi. «Là dentro c'è Crocco.»" }] },
          // Oronzo scende e chiacchiera, e la strada non la guarda nessuno
          { se: { assegna: { c4_oronzo: "pane" } },
            testo: conPlacido([
              "Oronzo il pane lo prese subito. Poi passò davanti all'osteria, e lì gli offrirono da bere. A mezzogiorno arrivò nel bosco cantando. Dietro di lui c'erano le guardie, e sulla strada non avevo messo nessuno.",
              { se: { assegna: { c4_bernardo: "cavalli" } }, testo: "Bernardo i cavalli li slegò tutti e tre, uno per volta. Due servirono a me e a Oronzo. Lui lo presero con la cavezza dell'ultimo in mano." },
              { se: { non: { assegna: { c4_bernardo: "cavalli" } } }, testo: "Io e Oronzo scappammo con i cavalli. Bernardo era più in basso, a spaccare la legna, e lo presero con l'accetta in mano." },
              "Oronzo pianse tutta la notte. «Potevi dirmelo, di stare zitto», mi disse. Potevo."
            ]),
            effetti: [q("banda", -1), { flag: "c4_bernardo_preso" }, { legame: ["c4_oronzo", -1] }, { memoria: "Hanno preso Bernardo. Sulla strada non c'era nessuno a guardare." }] },
          // Bernardo scende e torna presto
          { se: { modo: { c4_bernardo: "presto" } },
            testo: conPlacido([
              "Bernardo tornò che era ancora buio, con tre pani. Davanti a casa sua c'era passato. «E ti sei fermato?» «Mi avevi detto prima di giorno.» Li posò sulla pietra vicino al fuoco e si mise a dormire, girato dall'altra parte. Io non gli domandai di casa sua."
            ]),
            effetti: [q("banda", -1), { legame: ["c4_bernardo", -1] }, { memoria: "Bernardo è passato davanti a casa sua, e non si è fermato." }] },
          // Bernardo scende, senza fretta
          { testo: conPlacido([
              "Bernardo tornò a giorno fatto, col sole sulla neve, e lo potevano vedere da mezza valle. Portava un pane e mezzo.",
              { se: { flag: "c4_bernardo_nome" }, testo: "«Erano tre», disse. «L'altra metà l'ho lasciata a casa mia. A casa mia non entra una giornata da ottobre.» Non mi guardava. Guardava il pane, e aspettava che dicessi qualcosa." },
              { se: { non: { flag: "c4_bernardo_nome" } }, testo: "«Erano tre», disse. «L'altra metà l'ho lasciata a casa mia.» Oronzo fece i conti con le dita e aprì la bocca. Lo guardai, e la richiuse." },
              "Facemmo le parti con quello che c'era."
            ]),
            effetti: [q("banda", 1), { legame: ["c4_bernardo", 2] }, { memoria: "Un pane e mezzo. L'altra metà Bernardo l'ha lasciata a casa sua." }] }
        ],
        prossimo: "c4_mappa"
      },

      // --------------------------- c4_ep_cerignola, «La cartella» (obbligato)
      c4_gennaio: {
        tipo: "scelta", luogo: "Portoferraio, il carcere", anno: "primi anni del Novecento", titolo: "Un salto",
        testo: [
          "«E nel gennaio del Sessantuno?», dice il signore. «Nel libro, dall'inverno, lei passa alla primavera.»",
          "Ha ragione, c'è un salto. Chiedo l'acqua, così intanto penso.",
          "Il signore tiene la mano sulla cartella, sopra la scritta *Cerignola*."
        ],
        opzioni: [
          { id: "taccio", etichetta: "«A gennaio nevicava. Stavo nel bosco.»",
            testo: ["Scrive *neve*. Poi apre la cartella, senza dire niente, e la gira dalla parte mia."],
            effetti: [q("ombra", 1), { flag: "c4_taciuto" }, { memoria: "Al signore ho detto: nevicava." }], prossimo: "c4_cartella" },
          { id: "dico", etichetta: "«A gennaio stavo a Cerignola, in carcere.»",
            testo: ["Alza la testa. «Nel libro non c'è.» «No», gli dico. «Nel libro non ce l'ho messo.»"], prossimo: "c4_cerignola" }
        ],
        prossimo: "c4_cerignola"
      },

      c4_cartella: {
        tipo: "scelta", luogo: "Portoferraio, il carcere", anno: "primi anni del Novecento", titolo: "La cartella",
        testo: [
          "È una copia, scritta da poco. Cerignola, in Puglia, 31 gennaio 1861. Un arrestato dice di chiamarsi Francesco Libutti. Il giudice insiste, e quello cambia nome. In fondo c'è la firma, a lettere grosse. *Carmine Crocco*.",
          "«La firma è la sua», dice il signore. Quando ha ragione diventa ancora più gentile. «Volevo solo capire perché nel libro manca.»"
        ],
        opzioni: [
          { id: "non_io", etichetta: "«Di Libutti ce ne sono tanti.»",
            testo: ["«E di Carmine Crocco?», dice, e mette il dito sulla firma. Non gli rispondo. Fuori passa una barca, e la guardiamo tutti e due finché non finisce la finestra.", "Poi lui lega la cartella. Altri fogli di quel gennaio, se ce n'erano, non me li fa vedere."],
            prossimo: "c4_carte_cerignola" },
          { id: "sono_io", etichetta: "«E va bene. Sono io.»",
            testo: ["Toglie il dito dalla firma. Su *neve* tira una riga, sottile, che sotto si legge ancora."],
            effetti: [q("ombra", -1), { togli_flag: "c4_taciuto" }], prossimo: "c4_cerignola" }
        ],
        prossimo: "c4_carte_cerignola"
      },

      c4_cerignola: {
        tipo: "scelta", luogo: "Cerignola", anno: "31 gennaio 1861", titolo: "Francesco Libutti",
        testo: [
          "Ero di nuovo ricercato, e me ne volevo andare. In Puglia c'erano le barche, e di là dal mare c'era la Grecia. Della Grecia sapevo solo che non era né di Francesco né di Vittorio Emanuele.",
          { se: { tratto: "tratturi" }, testo: "Scesi di notte, per i tratturi che conoscevo da ragazzo." },
          "Il mare non lo vidi. Mi presero a Cerignola, una città in mezzo alla pianura, me e un altro, e ci portarono davanti al giudice. Dissi che mi chiamavo Francesco Libutti, figlio del fu Michele. Francesco come mio padre; il cognome era pure di famiglia.",
          { se: { tratto: "mentire" }, testo: "Una cosa vera in mezzo e gli occhi fermi: questo lo sapevo fare da piccolo. Quella volta non bastò." },
          "«Tu ti chiami in un altro modo», disse il giudice. Lo disse e lo ridisse, senza alzare la voce, e io non sapevo quanto sapeva. Alla fine glielo diedi, il nome mio, e pure quello di mio padre. «Allora, Crocco. Per che cosa ti avevano condannato?» «Per un omicidio», dissi. «Uno di Monteverde.» Il soldato che mi teneva per il braccio fece un passo indietro.",
          "Il signore si ferma. «Nel registro ci sono dei furti», dice. «Omicidi no. Perché disse così?»"
        ],
        opzioni: [
          { id: "rispetto", etichetta: "«Per un ladro di cavalli nessuno fa un passo indietro.»",
            testo: ["Lo scrive per intero. Quell'omicidio poi l'ho detto altre volte. A forza di dirlo, l'uomo di Monteverde ce l'ho davanti agli occhi. Ha pure il cappello."],
            effetti: [q("paura", 1), { memoria: "«Per un omicidio», ho detto, e il soldato ha fatto un passo indietro." }] },
          { id: "fifa", etichetta: "«Avevo paura, e mi uscì così.»",
            testo: ["Non scrive subito. «Paura di che cosa?» «Del giudice», gli dico. «Voi non ne avete mai avuta, di un giudice?» Dice di no, poi ci ripensa."],
            effetti: [q("paura", -1), { memoria: "Al signore ho detto che ebbi paura di un giudice." }] }
        ],
        prossimo: "c4_volta"
      },

      c4_volta: {
        tipo: "narrazione", luogo: "Cerignola", anno: "febbraio 1861", titolo: "La volta",
        immagine: vignetta("c4_volta"),
        testo: [
          "Mi fecero firmare. Firmai grosso, col nome vero, e mi misero al secondo piano. Il soffitto era a volta, e in un angolo l'intonaco veniva via da solo.",
          { se: { tratto: "carcerato" }, testo: "Ero stato in un posto peggiore, e sapevo già a che ora le guardie contano e a che ora dormono." },
          "La notte tra il 3 e il 4 febbraio passai per un buco nella volta. Poi saltai giù, dal secondo piano. Avevo i calcinacci nei capelli, e zoppicai per un mese.",
          "Il signore mi guarda le mani. «Da solo?», dice. Nella cartella c'è un cognome sottolineato. Lo vedo da qui, alla rovescia.",
          "«Se anche fosse, il nome non ve lo dico.» «Sono passati quarant'anni.» «Per me», gli dico. «Quelli i figli e i nipoti ce li hanno ancora là.»"
        ],
        prossimo: "c4_carte_cerignola"
      },

      c4_carte_cerignola: {
        tipo: "carte", titolo: "Quello che nel libro manca", anno: "gennaio–febbraio 1861", immagine: vignetta("carte"),
        voci: [
          { chi: "Carmine Crocco", fonte: "Autobiografia, 1903", tono: "indulgente", etichetta: "controverso",
            testo: ["Di quell'inverno scrive che aggrediva i viandanti e faceva «ricchi sequestri», con una ventina di briganti ben armati. Dell'arresto, del giudice, del nome falso e della fuga, nelle sue memorie, nemmeno una parola. Cerignola la nomina una volta, tra le fiere dove andava da ragazzo."] },
          { chi: "Gli atti", fonte: "In B. Del Zio, 1903, pp. 120–122", tono: "neutro", etichetta: "documentato",
            testo: ["Il 31 gennaio 1861 uno dei due arrestati dice di chiamarsi Francesco Libutti, fu Michele. Il giudice insiste, e lui ammette di essere Carmine Crocco. Dice che l'avevano condannato per l'omicidio di uno di Monteverde; nel registro della condanna ci sono solo furti, soprattutto di cavalli. Evade la notte tra il 3 e il 4 febbraio, da un buco nella volta. Di chi l'abbia aiutato non c'è traccia."] },
          { chi: "La sentenza del 1872", fonte: "Corte d’assise di Potenza, 11 settembre 1872, letta in una trascrizione in rete", tono: "accusatorio", etichetta: "documentato",
            testo: ["Lo dichiara colpevole di aver sequestrato per denaro Pasquale Anastasia, a Ripacandida, l'8 gennaio 1861."] },
          { chi: "Dizionario Biografico degli Italiani", fonte: "Voce di L. Agnello, 1985", tono: "neutro", etichetta: "controverso",
            testo: ["Evase, scrive, grazie alla potente famiglia dei Fortunato, di Rionero. Ma tra i derubati, nella sentenza, c'è un Fortunato, Gennaro."] },
          { chi: "Carmine Pinto, storico", fonte: "Il brigante e il generale, 2022, che segue le ricerche di Giuseppe Clemente", tono: "neutro", etichetta: "controverso",
            testo: ["Il buco nella volta fu fatto per ingannare: un uomo grosso come Crocco non ci passava. La porta gliel'avrebbe aperta il custode, Antonio Russo, e fuori aspettava un compagno coi cavalli. Il custode morì un mese dopo, e si disse avvelenato."] },
          { chi: "Il vecchio, al signore col quaderno", tono: "indulgente", etichetta: "inventato",
            testo: [
              { se: { flag: "c4_taciuto" }, testo: "Dice che a gennaio nevicava. Il foglio l'ha letto, e non cambia idea." },
              { se: { scelto: ["c4_cartella", "sono_io"] }, testo: "Dice che nevicava. Poi legge il foglio, e dice che era lui." },
              { se: { scelto: ["c4_gennaio", "dico"] }, testo: "Dice che era a Cerignola, e che nel libro non l'ha messo. Perché, non lo dice." }
            ] }
        ],
        sblocca: ["c4_arch_cerignola", "c4_arch_fortunato"], prossimo: "c4_mappa"
      },

      // ---------------------------------------- c4_ep_riscatto, «Ripacandida»
      c4_riscatto: {
        tipo: "scelta", luogo: "Portoferraio, il carcere", anno: "primi anni del Novecento", titolo: "Otto gennaio",
        testo: [
          "«Visto che siamo a gennaio», dice il signore, e tira fuori un altro foglio. «Ripacandida, il giorno otto. Pasquale Anastasia, preso per denaro.»",
          { se: { episodio: "c4_ep_pane" }, testo: "«Del pane me l'ha raccontato», aggiunge. «Di questo no.»" },
          "Di quell'inverno, la notte, mi tornano il freddo e la fame. Quest'uomo non mi torna mai. Me l'ha portato lui, stamattina, su un foglio.",
          "«Chi ci andò?»"
        ],
        opzioni: [
          { id: "mio", etichetta: "«Io. L'ordine fu mio.»",
            testo: ["Scrive *io*. Non mi chiede altro, e allora vado avanti da solo."],
            effetti: [q("paura", 1), { memoria: "Pasquale Anastasia. L'ordine fu mio." }] },
          { id: "altri", etichetta: "«Ci andarono altri. Io tenevo i cavalli.»",
            testo: ["«Altri chi?» «Cinque o sei», gli dico. «Era buio, non si vedeva niente.» Lo scrive."],
            effetti: [q("ombra", 1), { memoria: "Di Pasquale Anastasia ho detto che tenevo i cavalli." }] }
        ],
        prossimo: "c4_riscatto_notte"
      },

      c4_riscatto_notte: {
        tipo: "narrazione", luogo: "Un bosco, a sentire lui", anno: "gennaio 1861", titolo: "La lettera a casa",
        testo: [
          { se: { scelto: ["c4_riscatto", "mio"] }, testo: "Lo portammo nel bosco con un fazzoletto sugli occhi. Glielo levai io, perché doveva scrivere a casa. Scrisse sulle ginocchia, e la mano gli andava per conto suo. Ci mise pure la data, da persona precisa." },
          { se: { scelto: ["c4_riscatto", "mio"] }, testo: "La notte gli diedi la mia coperta. Il signore qui alza gli occhi, contento. Gli dico di non scriverlo come una cosa buona. Se si ammalava, non pagava nessuno." },
          { se: { scelto: ["c4_riscatto", "altri"] }, testo: "Io non mi mossi dai cavalli. Lo portarono con un fazzoletto sugli occhi, una calza sì e una no, perché l'avevano tirato giù dal letto. Scrisse a casa sulle ginocchia, e ci mise pure la data, da persona precisa." },
          { se: { scelto: ["c4_riscatto", "altri"] }, testo: "«E dai cavalli si vedeva la data?», dice il signore. C'era la luna, gli dico. Lui torna su di due righe, dove ha scritto *buio*, e non lo cancella." },
          "Poi si aspettò. In questi casi si fa così. Quello batteva i denti, e a sentirlo veniva freddo pure a noi.",
          "Il signore ha lasciato lo spazio per la cifra. Quanto pagarono non me lo ricordo. La data sì."
        ],
        prossimo: "c4_carte_riscatto"
      },

      c4_carte_riscatto: {
        tipo: "carte", titolo: "Chi prese Pasquale Anastasia", anno: "gennaio 1861", immagine: vignetta("carte"),
        voci: [
          { chi: "La sentenza del 1872", fonte: "Corte d’assise di Potenza, 11 settembre 1872, letta in una trascrizione in rete", tono: "accusatorio", etichetta: "documentato",
            testo: ["Il colpevole di quel sequestro, per i giudici, è Crocco. Lui, per i primi di gennaio, parlava di cinque o sei compagni."] },
          { chi: "Carmine Crocco, davanti ai giudici", fonte: "Interrogatorio, in B. Del Zio, 1903, pp. 124–125", tono: "indulgente", etichetta: "controverso",
            testo: ["Dice che l'incontrarono per strada, mentre scappavano dalle guardie. E che a proporre il sequestro fu uno dei compagni, «forse Ninco-Nanco»: bisognava far vedere al governo che non gli ubbidivano. «Così sequestrammo il signor Pasquale Anastasia.»"] },
          { chi: "Carmine Crocco, nel libro", fonte: "Autobiografia, 1903", tono: "indulgente", etichetta: "controverso",
            testo: ["Qui tace. Di quell'inverno scrive di «ricchi sequestri», al plurale, e nessuno dei sequestrati ha un nome."] },
          { chi: "Pasquale Anastasia, al processo", fonte: "Udienza del 1872, in E. Cinnella, Carmine Crocco, cap. III", tono: "indulgente", etichetta: "documentato",
            testo: ["Racconta che uno dei banditi lo ferì al viso, e che Crocco gli asciugò il sangue col fazzoletto. Lui andava a cavallo e Crocco a piedi. «Sissignore, mi hanno trattato bene, e Crocco mi ha dato financo il rhum la mattina.»"] },
          { chi: "Questa partita", tono: "neutro", etichetta: "inventato",
            testo: [
              { se: { scelto: ["c4_riscatto", "mio"] }, testo: "Il vecchio dice che l'ordine fu suo. Su questo punto lui e la sentenza vanno d'accordo." },
              { se: { scelto: ["c4_riscatto", "altri"] }, testo: "Il vecchio dice che teneva i cavalli. Della calza e della data, però, si ricorda lui." }
            ] }
        ],
        sblocca: ["c4_arch_riscatto"], prossimo: "c4_mappa"
      },

      // -------------------------- c4_ep_rosso, «L'altra coccarda» (obbligato)
      c4_rosso: {
        tipo: "ordine_ricevuto", da: "c4_placido", luogo: "Un palazzo di Rionero", anno: "marzo 1861", titolo: "L'altra coccarda",
        testo: [
          "A marzo don Placido mi mandò a chiamare di nuovo, di notte. Stavolta mi fece salire di sopra e mi diede una sedia con la stoffa. Mi dava del voi. C'erano altri due signori, che non si presentarono.",
          "Il re Francesco aveva perso il Regno e lo rivoleva. I soldi c'erano. Per le campagne giravano i soldati suoi, rimasti senza paga. Mancava uno che li sapesse comandare.",
          "«E la grazia?», chiesi. «Quella ve la dà il re, quando torna», disse il più vecchio.",
          { se: { tratto: "diffidare" }, testo: "Disse che me la metteva anche per iscritto. «Lasciate stare», gli risposi. «Fatemi vedere i soldi.» Me li fecero vedere." },
          { se: { non: { tratto: "diffidare" } }, testo: "Me la scrisse pure, su un mezzo foglio. La lessi due volte, me la misi in petto, e solo sulle scale vidi che non era firmata." },
          { se: { flag: "c4_cassetto_aperto" }, testo: "Don Placido, prima di aprire il cassetto, mi guardò le mani." },
          "Dal cassetto prese una coccarda rossa, quella del Borbone. Sulla giacca portava ancora quella a tre colori."
        ],
        ordine: "Mettetevi questa. E quell'altra buttatela.",
        esecuzioni: [
          { id: "metto", fatto: "obbedito", etichetta: "Mi metto la rossa e butto l'altra",
            testo: ["L'altra ce l'avevo in tasca da ottobre, tutta sfilacciata. La gettai nel camino. Don Placido la guardò bruciare, e intanto si toccava la sua."],
            effetti: [{ memoria: "La coccarda a tre colori, nel camino di don Placido." }] },
          { id: "due", fatto: "a_modo_tuo", etichetta: "Mi metto la rossa, e l'altra me la tengo",
            testo: ["«L'altra me la tengo», dissi. «E a che vi serve?» «A quello che serve a voi.» Uno dei due signori si mise a ridere, poi vide che non rideva nessuno."],
            effetti: [{ flag: "c4_due_coccarde" }] },
          { id: "tavolo", fatto: "disobbedito", etichetta: "La lascio sul tavolo",
            testo: ["«Gli uomini li trovo», dissi. «I nastri metteteli voi.» Ebbi paura di averli offesi. Non si offese nessuno: a loro servivano gli uomini."] },
          { id: "soldi", fatto: "a_modo_tuo", se: NON_BASSA("testa"), etichetta: "«Prima la paga di una settimana, qui sul tavolo.»",
            testo: ["Si guardarono. Poi il più vecchio contò, e don Placido ricontò dietro a lui. Io li feci contare una terza volta. Quando il sacchetto fu mio presi la coccarda, e me la misi in tasca insieme ai soldi."],
            effetti: [{ flag: "c4_soldi_prima" }, { memoria: "La paga di una settimana, contata tre volte." }] }
        ],
        prossimo: "c4_perche"
      },

      c4_perche: {
        tipo: "scelta", luogo: "Portoferraio, il carcere", anno: "primi anni del Novecento", titolo: "Al posto mio",
        testo: [
          "Il signore si è alzato in piedi. «Ma lei era stato dall'altra parte!», dice. «Coi volontari! Sette mesi prima!» Gli è caduta una goccia sulla pagina.",
          "«Sedetevi», gli dico. «Cercavo uno che mi perdonasse. Il primo non l'aveva fatto. E voi, al posto mio?» Si siede. Guarda la mia caviglia. «Non lo so», dice. Gliel'avevo chiesto per saperlo.",
          "Asciuga la macchia, e sotto la carta asciugante c'è un altro foglio. «San Fele, 27 febbraio», legge. «Gaetano Fabrizio, ucciso. Questo viene prima di marzo.»"
        ],
        opzioni: [
          { id: "giudici", etichetta: "«I giudici dissero che fui io. Scrivetelo.»",
            testo: ["Lo scrive: Gaetano Fabrizio, nome e cognome, su una riga sola. Poi gira il quaderno e me la fa vedere. Erano anni che quel nome non lo leggevo."],
            effetti: [q("cuore", 1), { memoria: "Gaetano Fabrizio, su una riga sola." }] },
          { id: "conto", etichetta: "«A chi ha fama gli mettono in conto tutto.»",
            testo: ["«Quindi non fu lei.» «Quindi scrivete quello che ho detto.» Lui lo scrive. Accanto ci mette il nome, Gaetano Fabrizio, e un punto interrogativo piccolo."],
            effetti: [q("ombra", 1), { memoria: "Di San Fele ho detto che me l'hanno messo in conto." }] }
        ],
        prossimo: "c4_carte_chiamata"
      },

      c4_carte_chiamata: {
        tipo: "carte", titolo: "Chi lo chiamò", anno: "febbraio–marzo 1861", immagine: vignetta("carte"),
        voci: [
          { chi: "Carmine Crocco, davanti ai giudici", fonte: "Interrogatorio di Potenza, agosto 1872", tono: "indulgente", etichetta: "controverso",
            testo: ["«Fui chiamato in segreto da talune persone che io non nomino». I nomi non li fece nemmeno dopo."] },
          { chi: "Carmine Crocco, nel libro", fonte: "Autobiografia, 1903", tono: "indulgente", etichetta: "controverso",
            testo: ["Qui nessuno lo chiama. Scrive che capì da sé il vantaggio di farsi «banditore d'una lotta reazionaria». Di Gaetano Fabrizio tace."] },
          { chi: "Basilide Del Zio, medico dei distaccamenti militari", fonte: "Il brigante Crocco e la sua autobiografia, 1903", tono: "accusatorio", etichetta: "controverso",
            testo: ["«Il brigante politico è una menzogna», scrive. Riporta anche la sentenza del 1872: Crocco è colpevole dell'uccisione di Gaetano Fabrizio, a San Fele, il 27 febbraio 1861."] },
          { chi: "Carmine Pinto, storico", fonte: "Il brigante e il generale, 2022, «Il generale dei briganti»", tono: "neutro", etichetta: "controverso",
            testo: ["I nomi, scrive, li fanno gli studiosi lucani: Gennaro Fortunato di Rionero e Luigi Aquilecchia di Melfi, sopra tutti. Arrestati tutti e due, non furono mai condannati. Di Gaetano Fabrizio scrive che aveva solo reagito alle prepotenze di Crocco e di un compagno."] },
          { chi: "Questa partita", tono: "neutro", etichetta: "inventato",
            testo: [
              { se: { fatto: ["c4_rosso", "obbedito"] }, testo: "La coccarda tricolore finisce nel camino." },
              { se: { flag: "c4_due_coccarde" }, testo: "Crocco esce con due coccarde, una sulla giacca e una in tasca." },
              { se: { flag: "c4_soldi_prima" }, testo: "Crocco esce con i soldi di una settimana. La coccarda è nella stessa tasca." },
              { se: { fatto: ["c4_rosso", "disobbedito"] }, testo: "La coccarda rossa resta sul tavolo." },
              { se: { scelto: ["c4_perche", "giudici"] }, testo: "Di Gaetano Fabrizio il vecchio dice che cosa dissero i giudici. Che cosa dice lui, non lo dice." },
              { se: { scelto: ["c4_perche", "conto"] }, testo: "Di Gaetano Fabrizio il vecchio dice che glielo misero in conto. La sentenza dice colpevole." }
            ] }
        ],
        sblocca: ["c4_arch_chiamata", "c4_arch_placido"], prossimo: "c4_mappa"
      },

      // ----------------------------------------------------------- chiusura
      c4_voce: {
        tipo: "ordine_dato", luogo: "Un bosco sotto il Vulture", anno: "marzo 1861", titolo: "Che cosa gli diciamo",
        effetti: [{ incontra: "c4_ilario" }],
        testo: [
          "Servivano uomini, e in fretta: i soldati sbandati, tornati a casa a piedi quando l'esercito del re Francesco era finito, e i braccianti. E bisognava prendere i soldi da don Placido.",
          { se: { episodio: "c4_ep_pane" }, testo: "Oronzo si era già messo il cappello." },
          { se: { non: { episodio: "c4_ep_pane" } }, testo: "Con me c'era Oronzo, un mulattiere che parlava con tutti, e quello che non sapeva lo aggiungeva." },
          "E c'era un ragazzo, Ilario, che il soldato l'aveva fatto fino all'autunno. Il governo nuovo lo richiamava, e lui non ci voleva andare. Quello che gli dicevi di dire, quello diceva. «Ma se mi chiedono che cosa gli diamo», disse, «io che rispondo?»",
          "I signori avevano parlato di sei carlini al giorno, quanto si prendeva in tre giornate di zappa. Della terra non avevano parlato."
        ],
        persone: ["c4_oronzo", "c4_ilario", "io"],
        compiti: [
          { id: "soldati", etichetta: "cercare i soldati sbandati", frase: "cerchi i soldati sbandati", frase_io: "cerco i soldati sbandati", unico: true },
          { id: "braccianti", etichetta: "parlare con i braccianti", frase: "vai a parlare con i braccianti", frase_io: "vado a parlare con i braccianti", unico: true },
          { id: "soldi", etichetta: "prendere i soldi da don Placido", frase: "vai a prendere i soldi da don Placido", frase_io: "vado a prendere i soldi da don Placido", unico: true }
        ],
        modi: [
          { id: "niente", etichetta: "senza promettere", frase: "e non prometti niente" },
          { id: "paga", etichetta: "promettendo la paga", frase: "e gli dici sei carlini al giorno" },
          { id: "terra", etichetta: "promettendo la terra", frase: "e gli dici che avranno la terra" }
        ],
        repliche: {
          c4_oronzo: {
            soldati: "«I soldati hanno sempre sete. Ci capiamo.»",
            braccianti: "«A quelli bisogna fargli venire l'acquolina.»",
            soldi: "«Tutti in mano a me?» È commosso davvero."
          },
          c4_ilario: {
            soldati: "«Signorsì.» Poi si vergogna di averlo detto.",
            braccianti: "«Mi prendono per uno che viene a cercare i renitenti.»",
            soldi: "«Li conto davanti a lui?», chiede."
          }
        },
        esiti: [
          // Oronzo promette la terra ai braccianti: la promessa cresce per strada
          { se: { tutti: [{ assegna: { c4_oronzo: "braccianti" } }, { modo: { c4_oronzo: "terra" } }] },
            testo: conSoldi([
              "Oronzo cominciò con mezzo tomolo a testa. Al secondo paese erano due, al terzo ci aveva messo pure la mula. Me lo raccontò lui, contento. «E quelli?» «Quelli vengono tutti», disse. «Ci credono anche i vecchi.»"
            ]),
            effetti: [q("cuore", -1), { flag: "c4_terra_giurata" }, { flag: "c4_molti" }, { legame: ["c4_oronzo", 1] }, { memoria: "Oronzo che promette due tomoli e una mula." }] },
          // Ilario promette la terra ai braccianti: parola per parola
          { se: { tutti: [{ assegna: { c4_ilario: "braccianti" } }, { modo: { c4_ilario: "terra" } }] },
            testo: conSoldi([
              "Ilario andò dai braccianti e disse: «Avrete la terra». Così, senza metterci niente. Gli credettero proprio per quello. Uno gli chiese di giurarlo, e lui venne da me a domandare se poteva.",
              "«Giura», gli dissi. Che la terra non fosse mia, e nemmeno di quelli che pagavano, lo sapevo benissimo."
            ]),
            effetti: [q("cuore", -1), { flag: "c4_terra_giurata" }, { flag: "c4_molti" }, { memoria: "Ilario ha giurato che avranno la terra. Gliel'ho detto io." }] },
          // la terra promessa ai soldati arriva lo stesso ai braccianti
          { se: { uno: [{ tutti: [{ assegna: { c4_oronzo: "soldati" } }, { modo: { c4_oronzo: "terra" } }] }, { tutti: [{ assegna: { c4_ilario: "soldati" } }, { modo: { c4_ilario: "terra" } }] }] },
            testo: conSoldi([
              "Ai soldati avevo fatto dire della terra. Ma i soldati, prima, zappavano pure loro, e ognuno aveva un padre o un cognato che zappava ancora. I braccianti lo sapevano già tutti. Chiedevano solo quanta, e da che parte."
            ]),
            effetti: [q("cuore", -1), { flag: "c4_terra_giurata" }, { flag: "c4_molti" }, { memoria: "La terra l'ho promessa ai soldati, e l'hanno sentita tutti." }] },
          // dai braccianti va Carmine, e gli uomini suoi parlano per lui
          { se: { tutti: [{ assegna: { io: "braccianti" } }, NON_BASSA("banda")] },
            testo: conSoldi([
              "Dai braccianti ci andai io, di domenica, dietro una chiesa di campagna. Sentiti i sei carlini, uno chiese: «E dopo?»",
              "Non feci in tempo a rispondere. «Dopo si mangia tutti dallo stesso pane», disse uno in fondo. «Con lui si fa così.» Io non l'avevo mai visto. Qualcuno dei miei doveva aver parlato bene. Vennero quasi tutti."
            ]),
            effetti: [{ flag: "c4_molti" }, { memoria: "«Con lui si fa così», disse uno che non conoscevo." }] },
          // dai braccianti va Carmine, e nessuno parla per lui
          { se: { assegna: { io: "braccianti" } },
            testo: conSoldi([
              "Dai braccianti ci andai io, di domenica, dietro una chiesa di campagna. Sentiti i sei carlini, uno chiese: «E dopo?»",
              { se: { flag: "c4_terra_promessa" }, testo: "Un altro si ricordava di agosto. «A Rionero avevi detto la terra», fece. Non lo disse per rimproverarmi. Voleva sapere se valeva ancora." },
              { se: { flag: "c4_parlo_io" }, testo: "«Al municipio parlavi tu per noi», disse una voce. «E poi?» E poi ero scappato." },
              "«Dopo si vede», risposi. Si guardarono, e parecchi se ne andarono. Rimasero quelli che avevano più fame."
            ]),
            effetti: [{ memoria: "«E dopo?», mi hanno chiesto. «Dopo si vede.»" }] },
          // Oronzo dai braccianti, senza poter promettere
          { se: { tutti: [{ assegna: { c4_oronzo: "braccianti" } }, { modo: { c4_oronzo: "niente" } }] },
            testo: conSoldi([
              "Oronzo dai braccianti, senza poter promettere, durò mezza giornata. «Mi hanno chiesto che cosa ero venuto a fare», disse. «E non lo sapevo più nemmeno io.» Ne portò cinque."
            ]),
            effetti: [{ legame: ["c4_oronzo", -1] }, { memoria: "Oronzo senza promesse: cinque uomini." }] },
          // Oronzo dai braccianti, con la paga o con niente di detto
          { se: { assegna: { c4_oronzo: "braccianti" } },
            testo: conSoldi([
              "Oronzo dai braccianti disse dei sei carlini, e poi che il re stava già in viaggio, con gli austriaci e due vescovi. «E questo chi te l'ha detto?» «Nessuno», rispose. «Ma ci stava bene.» Vennero in parecchi."
            ]),
            effetti: [{ flag: "c4_molti" }, { legame: ["c4_oronzo", 1] }, { memoria: "Il re già in viaggio, con due vescovi. L'aveva inventato Oronzo." }] },
          // Ilario dai braccianti, con la paga
          { se: { modo: { c4_ilario: "paga" } },
            testo: conSoldi([
              "Ilario andò dai braccianti con la giacca da soldato, perché altre non ne aveva. Lo videro arrivare, e i giovani sparirono tutti. Sei carlini al giorno, disse ai vecchi. Glielo fecero ripetere, e la sera i giovani vennero da soli a cercarlo."
            ]),
            effetti: [{ flag: "c4_molti" }, { legame: ["c4_ilario", 1] }, { memoria: "Ilario con la giacca da soldato, e i giovani che scappano." }] },
          // Ilario dai braccianti, senza niente da promettere
          { testo: conSoldi([
              "Ilario andò dai braccianti con la giacca da soldato, e i giovani sparirono tutti. I vecchi gli chiesero che cosa dava, questo Crocco. «Non lo so», disse Ilario, ed era vero. Uno lo ringraziò di non averlo preso in giro. Uomini, però, non gliene diede."
            ]),
            effetti: [{ legame: ["c4_ilario", 1] }, { memoria: "«Non lo so», disse Ilario ai vecchi. Era vero." }] }
        ],
        prossimo: "c4_radura"
      },

      c4_radura: {
        tipo: "narrazione", luogo: "Il bosco di Lagopesole", anno: "primavera 1861", titolo: "Quelli che vennero",
        immagine: vignetta("c4_cerchio"),
        effetti: [{ archivio: "c4_arch_compagni" }, { archivio: "c4_arch_ombra" }],
        testo: [
          "Ci trovammo nel bosco di Lagopesole. Di briganti vecchi eravamo tre, io e due compagni. Gli altri erano soldati che i piemontesi richiamavano a servire Vittorio Emanuele, braccianti con la scure, gente che aveva perso il posto.",
          { se: MOLTI, testo: "Arrivarono tutta la sera, a gruppi, e a un certo punto smisi di contarli. Ilario contava i fucili, e ci mise poco. Mi disse il numero in un orecchio, per non farlo sentire agli altri." },
          { se: { non: MOLTI }, testo: "Quella prima sera furono pochi. Ogni volta che si muoveva un ramo ci voltavamo tutti, ed era il vento. Gli altri vennero nei giorni dopo, quando seppero che si mangiava." },
          { se: { flag: "c4_soldi_prima" }, testo: "La paga della prima settimana gliela misi in mano io, uno per uno. Qualcuno la morse, per vedere se era buona." },
          { se: { flag: "c4_terra_giurata" }, testo: "Uno aveva portato uno spago con i nodi, per misurare il pezzo suo." },
          { se: { flag: "c4_bernardo_preso" }, testo: "Bernardo era ancora in carcere. Al posto suo venne un fratello, più giovane, con la stessa faccia. «Sto qua per Bernardo», mi disse. Gli chiesi se voleva mangiare, e disse di no." },
          { se: { tutti: [{ non: { flag: "c4_bernardo_preso" } }, { flag: "c4_bernardo_nome" }] }, testo: "Bernardo c'era. Stava in piedi, un po' lontano dagli altri, e quando lo guardai non abbassò gli occhi." },
          { se: { tutti: [{ non: { flag: "c4_bernardo_preso" } }, { non: { flag: "c4_bernardo_nome" } }] }, testo: "Bernardo c'era. Si era portato la zappa. «È quello che ho», disse, e si mise accanto a me." },
          { se: { flag: "c4_elenco_dato" }, testo: "Ne riconobbi altri sette o otto. Stavano nell'elenco che avevo scritto io, sui gradini del municipio." },
          { se: { flag: "c4_due_coccarde" }, testo: "Avevo la rossa sulla giacca. L'altra la tenevo in tasca, e ci giocavo con le dita." },
          "Don Placido mandò una damigiana di vino. Lui aveva un impegno."
        ],
        prossimo: [
          { se: { flag: "c4_taciuto" }, vai: "c4_fine_neve" },
          { se: MOLTI, vai: "c4_fine_garanzia" },
          { vai: "c4_fine_parola" }
        ]
      },

      // ------------------------------------------------------------- finali
      // Ha taciuto Cerignola: si chiude in cella, sul bianco del quaderno.
      c4_fine_neve: {
        tipo: "fine", luogo: "Portoferraio, il carcere", anno: "primi anni del Novecento", titolo: "Quattro dita di bianco",
        capitolo_successivo: "c5",
        immagine: vignetta("c4_cerchio"),
        testo: [
          "Il signore torna indietro di qualche pagina. Dove ha scritto *neve* lascia uno spazio bianco, quattro dita. «Se le torna in mente», dice.",
          "Non mi torna in mente. Mi torna in mente il bosco, quella sera, il fuoco grande e tutti in cerchio.",
          { se: MOLTI, testo: "Uno smise di parlare, poi un altro. Quando si zittirono tutti si sentì solo il fuoco." },
          { se: { non: MOLTI }, testo: "Si erano seduti larghi, per sembrare di più." },
          "Guardavano me."
        ].concat(CROCETTE, [
          "«E lei che cosa disse?», fa il signore. Ha già la penna sul foglio. La guardia batte sul ferro."
        ])
      },

      // Sono venuti in tanti, e vogliono sapere chi garantisce.
      c4_fine_garanzia: {
        tipo: "fine", luogo: "Il bosco di Lagopesole", anno: "primavera 1861", titolo: "Chi ce lo garantisce",
        capitolo_successivo: "c5",
        immagine: vignetta("c4_cerchio"),
        testo: [
          "Accesero un fuoco grande e si misero in cerchio senza che nessuno lo dicesse. Quelli dietro stavano in piedi, per vedermi. Forse non erano tanti così. Io di notte ne vedo sempre di più.",
          "Ilario alzò la mano, come in caserma. «E chi ce lo garantisce?»",
          { se: { flag: "c4_fidato" }, testo: "Era quello che ad agosto, a Potenza, non avevo chiesto al colonnello. Adesso lo chiedevano a me." },
          { se: { flag: "c4_ricevuta" }, testo: "Era quello che avevo chiesto io ad agosto, a Potenza. A me il colonnello aveva risposto con la ricevuta di un cavallo." },
          "Smisero di parlare, uno alla volta. Pure Oronzo. Guardavano me."
        ].concat(CROCETTE, [
          "«E lei che cosa disse?», fa il signore. La guardia ha già aperto la porta. Lui non si alza, tiene la penna sul foglio."
        ])
      },

      // Sono venuti in pochi: resta solo la parola sua.
      c4_fine_parola: {
        tipo: "fine", luogo: "Il bosco di Lagopesole", anno: "primavera 1861", titolo: "La parola mia",
        capitolo_successivo: "c5",
        immagine: vignetta("c4_cerchio"),
        testo: [
          "Il cerchio veniva piccolo. Ci sedemmo più larghi, e qualche posto restò vuoto lo stesso.",
          "«Siamo questi?», chiese uno. Nessuno gli rispose. Un altro si era già rimesso le scarpe per tornare a casa, e aspettava di vedere se si alzava qualcuno prima di lui.",
          { se: { flag: "c4_fidato" }, testo: "Mi venne in mente il colonnello Boldoni, in piedi, che prometteva e intanto firmava un'altra cosa. A me, quella volta, la parola era bastata." },
          { se: { flag: "c4_ricevuta" }, testo: "Mi venne in mente il colonnello Boldoni, e la ricevuta del cavallo. Io a questi non potevo dare nemmeno quella." },
          "Se dicevo una parola sbagliata, se ne andavano. Guardavano me."
        ].concat(CROCETTE, [
          "«E lei che cosa disse?», fa il signore. È ora, la guardia lo aspetta. Chiude il quaderno, ma ci tiene il dito in mezzo."
        ])
      }
    }
  });
})(typeof window !== "undefined" ? window : globalThis);
