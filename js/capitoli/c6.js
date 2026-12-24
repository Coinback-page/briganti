// Capitolo 6, «Borjes» (ottobre–novembre 1861). Formato: docs/SPEC.md. Base storica: docs/fonti_c4_c6.md.
(function (root) {
  var B = root.BRIGANTI;

  // Vignette di scena, con alt e didascalia da docs/immagini_c6.md: la stessa può servire a più nodi.
  var VIGNETTE = {
    portoferraio: ['Un vecchio detenuto dalla barba bianca scrive a un tavolo in una cella; dalla finestra con le sbarre si vede il mare con una vela.', 'Portoferraio, il bagno penale.'],
    carte: ['Su un tavolo scuro un manoscritto, un fascicolo legato con lo spago e chiuso da un sigillo, un foglio stracciato, un calamaio con la penna.', 'Le carte.'],
    c6_quaderno: ['Di notte, in un bosco, un ufficiale dalla barba a punta siede dritto su un ceppo vicino a un fuoco e scrive su un quaderno; uomini armati lo guardano da lontano.', 'Il generale scrive.'],
    c6_fila: ['All\'alba, in una radura, uomini vestiti da contadini e da soldati stanno in una fila storta; davanti a loro un ragazzo con la tromba e un ufficiale con le mani dietro la schiena.', 'La fila.'],
    c6_trivigno: ['Una strada in salita di un paese, verso sera: porte sfondate, una sedia rovesciata sui gradini, fumo dietro i tetti; in fondo un uomo armato, di spalle.', 'Trivigno.'],
    c6_acinello: ['Una collina con il fumo degli spari; un ufficiale in piedi allo scoperto indica un punto con il braccio teso, uomini curvi gli passano accanto di corsa.', 'Acinello.'],
    c6_stigliano: ['Una stanza di notte, con una candela: due uomini ai lati di un tavolo, uno con la penna in mano e il quaderno aperto; tra loro due mele.', 'Stigliano, di notte.'],
    c6_potenza: ['Da una collina buia, tra le viti spoglie, un uomo accovacciato guarda i lumi di una città lontana.', 'I lumi di Potenza.'],
    c6_monticchio: ['Nel bosco, in inverno, una fila di giovani soldati consegna i fucili a uomini col cappellaccio; in fondo un ufficiale guarda da sotto un albero.', 'I fucili.'],
    c6_partenza: ['Pochi uomini a cavallo, di spalle, salgono per un sentiero tra alberi spogli; in primo piano, a terra, le ceneri di un fuoco.', 'Con pochi.']
  };
  function vignetta(nome) {
    return { src: 'img/vignette/' + nome + '.svg', alt: VIGNETTE[nome][0], didascalia: VIGNETTE[nome][1] };
  }
  function disegno(id, alt) {
    return { src: 'img/schede/' + id + '.svg', alt: alt, didascalia: 'Disegno d\'invenzione' };
  }

  var AUTOBIOGRAFIA = 'Carmine Crocco, autobiografia, in Eugenio Massa (a cura di), Gli ultimi briganti della Basilicata, Melfi 1903; ristampata come Come divenni brigante';
  var DBI = 'Luigi Agnello, «Crocco Donatelli, Carmine», Dizionario Biografico degli Italiani, vol. 31, 1985';
  var DBI_BORJES = 'Voce «Borjes, José», Dizionario Biografico degli Italiani';
  var DEL_ZIO = 'Basilide Del Zio, Il brigante Crocco e la sua autobiografia, Melfi 1903';
  var MONNIER = 'M. Monnier, Notizie storiche documentate sul brigantaggio, 1862';
  var CINNELLA = 'Ettore Cinnella, Carmine Crocco. Un brigante nella grande storia';
  var PINTO = 'Carmine Pinto, Il brigante e il generale, Laterza 2022';
  var RACIOPPI = 'Giacomo Racioppi, Storia dei moti di Basilicata e delle provincie contermine nel 1860, Napoli 1867';
  var MASSARI = 'Relazione Massari sul brigantaggio, 1863';
  var GIORNALE = 'Il giornale di Borjes, trascrizione in rete';
  var RIBOLLA = 'Intervista a Crocco in R. Ribolla, Voci dall\'ergastolo, 1903';
  var DI_GIACOMO = 'Salvatore Di Giacomo, Per la storia del brigantaggio nel Napoletano, 1904';
  var DE_SIVO = 'Giacinto De Sivo, I Napolitani al cospetto delle nazioni civili, 1861';
  var DIARIO = 'Diario di José Borjes, traduzione italiana in M. Monnier, Notizie storiche documentate sul brigantaggio, 1862';

  // Chi, tra i luogotenenti, ha avuto un certo compito.
  function uno(compito) {
    return { uno: [].slice.call(arguments, 1).map(function (p) { var a = {}; a[p] = compito; return { assegna: a }; }) };
  }

  function tutti() { return { tutti: [].slice.call(arguments) }; }

  // I suoi gli danno retta: basta che uno dei due, il seguito o la paura, non sia basso.
  var MI_ASCOLTANO = { uno: [{ qualita: ['banda', '>', 2] }, { qualita: ['paura', '>', 2] }] };
  // Il signore gli crede ancora: non ha già piegato il racconto a luglio, a Trivigno e ad Acinello.
  var ANCORA_CREDUTO = { non: tutti({ scelto: ['c6_estate', 'caldo'] }, { scelto: ['c6_nomi', 'fece'] }, { scelto: ['c6_acinello', 'meno'] }) };

  // Blocchi che tornano uguali in più esiti dello stesso ordine.
  var LIMITE_CASE = { uno: [
    tutti({ assegna: { ninco_nanco: 'case' } }, { modo: { ninco_nanco: 'nessuno' } }),
    tutti({ assegna: { coppa: 'case' } }, { modo: { coppa: 'nessuno' } })] };
  var DAL_SINDACO = { se: { assegna: { io: 'cassa' } }, testo: 'Io stavo dal sindaco col francese, Langlois, e con Serravalle, un altro capo. Duecentottanta ducati. Li contammo due volte, perché con quel rumore fuori si perdeva il conto.' };
  var COI_CAVALLI = { se: { assegna: { io: 'strada' } }, testo: 'Io stavo fuori coi cavalli. Sentivo le porte, e vedevo il fumo.' };
  var MULI = 'Ai muli mettemmo gli stracci sotto i ferri. C\'era un posto che sapevo io, una grotta, e scaricammo lì.';
  var AL_BUIO = { se: { tratto: 'tratturi' }, testo: 'La strada la facevo al buio, come da ragazzo.' };
  var AVIGLIANO = 'Avigliano la volli io. Col generale eravamo rimasti d\'accordo di no, e ci andai lo stesso. Era grossa, diciottomila persone, e ci aspettava. Pioveva, poi venne la nebbia, poi si fece notte. I miei dicevano che era lo spagnolo a portare male.';
  var NIENTE_DETTO = { se: { non: uno('dire', 'ninco_nanco', 'coppa', 'io') }, testo: 'Nessuno gli aveva detto niente. Credevano a una rivista, e quelli in fondo si stavano ancora abbottonando.' };
  var PAGA = { se: { assegna: { io: 'dire' } }, testo: 'Glielo dissi io che era finita. Uno mi chiese: «E la paga?».' };
  var AL_PANE = { se: { assegna: { io: 'pane' } }, testo: 'Io davo il pane. Mezza pagnotta a testa, finché ce ne fu.' };
  var AL_FUOCO = { se: { assegna: { io: 'fuoco' } }, testo: 'Io stavo al fuoco, girato di spalle. Sentivo.' };
  var PIANGEVANO = 'Certi piangevano. Dicevano che restavano anche senza paga, per un pezzo di pane.';

  B.registra({
    capitolo: {
      id: 'c6',
      numero: 6,
      titolo: 'Borjes',
      sottotitolo: 'Due che comandano, e uno scrive',
      periodo: 'ottobre–novembre 1861',
      inizio: 'c6_apertura',
      orme: 'cavallo'
    },

    // ============================================================== persone
    persone: {
      borjes: {
        nome: 'Il generale Borjes', chiamata: 'Generale', ruolo: 'ufficiale spagnolo', legame_iniziale: 0,
        impressioni: {
          bassa: 'Mi saluta da militare, e non aggiunge altro.',
          media: 'Mi guarda come uno che deve comprare un cavallo e non si fida di chi lo vende.',
          alta: 'Quando parlo io, posa la penna.'
        }
      },
      coppa: {
        nome: 'Coppa', chiamata: 'Coppa', ruolo: 'capobanda, di San Fele', legame_iniziale: 0,
        impressioni: {
          bassa: 'Fa quello che dico, e intanto mi guarda le mani.',
          media: 'Non chiede mai perché. Chiede quando.',
          alta: 'Dorme girato verso di me. Gli altri li tiene alle spalle.'
        }
      },
      c6_celestino: {
        nome: 'Celestino, trombettiere', chiamata: 'Celestì', ruolo: 'soldato del re sbandato, diciannove anni', legame_iniziale: 0,
        impressioni: {
          bassa: 'Si mette sull\'attenti, e guarda un punto sopra la mia testa.',
          media: 'Mi chiama signor generale. Lo dice pure all\'altro.',
          alta: 'Quando passo si abbottona la giubba.'
        }
      },
      c6_mingo: {
        nome: 'Mingo', chiamata: 'Mingo', ruolo: 'gregario, tiene i conti della roba', legame_iniziale: 1,
        impressioni: {
          bassa: 'Mi porta da mangiare, e poi resta a vedere se mangio.',
          media: 'Dice sempre che è tutto a posto.',
          alta: 'Sa quanto ho in tasca meglio di me.'
        }
      }
    },

    tratti: {},

    // ============================================================= archivio
    archivio: {
      c6_arch_diario: {
        titolo: 'Il diario di Borjes', etichetta: 'documentato',
        testo: [
          'Borjes tenne un diario durante la campagna. Lo pubblicò nel 1862 M. Monnier, che stava dalla parte dell\'Italia unita: a stampare le parole del generale fu dunque un avversario dei Borbone.',
          'Il testo che si legge di solito è una traduzione italiana di quell\'anno, da un originale francese, scritto a matita, che si conserva nell\'archivio del ministero degli Esteri. Le parole non sono quelle scritte da Borjes. In questo gioco sono quasi sempre riassunte. Per Cinnella l\'edizione da usare è quella curata da Valentino Romano nel 2003; noi non l\'abbiamo letta.',
          'È una fonte preziosa, perché scritta giorno per giorno. È anche la voce di un uomo umiliato, che non aveva scelto quei compagni.'
        ],
        fonti: [DIARIO, CINNELLA + ', cap. VI']
      },
      c6_arch_borjes: {
        titolo: 'José Borjes', etichetta: 'documentato',
        immagine: {
          src: 'img/epoca/borjes_1862.jpg',
          alt: 'Incisione di un ufficiale con pizzo bianco e uniforme a doppia fila di bottoni, la mano infilata nella giubba.',
          didascalia: 'Il generale José Borjes, in un\'incisione del 1862. Quanto gli somigli non si può verificare.',
          credito: 'L\'Illustration, 1862. Wikimedia Commons, pubblico dominio.'
        },
        testo: [
          'Catalano, nato nel 1813 secondo il Dizionario Biografico; circolano anche altre date. In Spagna aveva combattuto con i carlisti, fino al grado di brigadiere. Sconfitto, visse esule a Parigi, dove rilegava libri.',
          'Lo incaricarono il principe di Scilla e il generale Clary, uomini di Francesco II. Sbarcò in Calabria a metà settembre del 1861 e l\'attraversò verso nord. Il 30 settembre annota di essere rimasto senza scarpe.',
          'Nel diario scrive che i ricchi, salvo poche eccezioni, sono cattivi dappertutto, e che la gente li detesta.'
        ],
        fonti: [DBI_BORJES, DIARIO]
      },
      c6_arch_incontro: {
        titolo: 'Il primo incontro', etichetta: 'controverso',
        testo: [
          'Il diario mette Borjes a Lagopesole il 19 ottobre e l\'incontro con Crocco il 22. Crocco racconta invece di un pastore di Tricarico con un biglietto di Serravalle, e di un appuntamento alla masseria Carriera: «Fu qui, nell\'ottobre del 1861, ch\'io conobbi il Borjes». Nel diario la masseria non c\'è, e del biglietto non si parla. Serravalle, un vecchio bandito, fece da garante tra i due. Per Cinnella si chiamava Paolo, per Pinto il garante era un Angelo; e Angelo lo chiama anche il diario, quando ne annota la morte, il 7 novembre.',
          'Forse erano due. Nel 1863 la relazione Massari elenca tra i capibanda un Paolo Serravalle, calabrese, scappato due volte dalla galera. Racioppi scrive che quello che aiutò Borjes era fuggito tre volte, e fra i capi degli anni seguenti mette di nuovo un Serravalle fuggito tre volte. Se era lui, non era morto a Salandra.',
          'Prima dell\'incontro a Borjes avevano parlato di «mille uomini sotto gli ordini di Crocco Donatello». Due giorni dopo la trovò una «piccola banda; la credevamo più numerosa», ma altri uomini dovevano ancora arrivare. Crocco scrive di essere entrato a Lagopesole, alla fine dell\'estate, con mille uomini circa. Gli chiese cinquecento fanti e cento cavalli, e scrive che l\'altro «cerca di esimersi con falsi pretesti». Crocco dà la sua ragione: lui e i suoi erano «propensi a rifiutare», perché abituati a vita libera «e quello che più importava al libero ladroneggio». Poi, dopo «lunghe trattative» sul comando e sulla paga, dice di essersi unito a lui con la banda. Il diario, a quella data, un accordo così non lo racconta.',
          'Il diario dice anche dove andò Crocco quella notte: «a dormire con una sua concubina, che egli tiene in uno de\' boschi vicini, con grande scandalo di alcuni». Così la traduzione stampata da Monnier. Nel francese, secondo Cinnella, c\'è scritto «sa femme», sottolineato: può voler dire la sua donna, o sua moglie. Il 26 ottobre Borjes la nomina di nuovo: Crocco la «conduce con noi». Nelle sue memorie Crocco di questa donna tace. All\'intervistatore che nel carcere gli chiese se nella banda avessero donne rispose di no. Salvatore Di Giacomo, nel 1904, nomina «un\'amante di Crocco, Rita di Ruvo», arrestata a Rionero in casa d\'altri, ma non dice l\'anno, e niente la lega a quella del bosco. Nel gioco il vecchio cambia discorso. Quello stesso giorno, aggiunge Borjes, «si fa dare il titolo di generale». Crocco scrive che il generale «destò sin dal primo momento nell\'animo mio una forte antipatia».',
          'La lista dei nomi, la fila all\'alba e tutto ciò che i due si dicono in questo capitolo sono inventati. Non sappiamo nemmeno in che lingua si parlassero.',
          'Che Borjes scrivesse lo sapeva anche Crocco. In fondo alle sue memorie lo porta a testimone: lo spagnolo, dice, «prendeva continuamente appunti». Non sembra sapere che cosa c\'era scritto.'
        ],
        fonti: [DIARIO, AUTOBIOGRAFIA, DEL_ZIO + ', p. 141', CINNELLA + ', cap. VI', PINTO + ', «L\'esercito dei briganti»', MASSARI, RACIOPPI + ', pp. 263 e 271', RIBOLLA, DI_GIACOMO]
      },
      c6_arch_pontelandolfo: {
        titolo: 'Pontelandolfo e Casalduni', etichetta: 'controverso',
        testo: [
          'Sono due paesi del Beneventano, lontani dalle bande di Crocco. Monnier, che scriveva pochi mesi dopo, racconta che il 7 agosto 1861 una banda entrò a Pontelandolfo e uccise l\'esattore, Michelangelo Perugino. L\'11 una quarantina di soldati e quattro carabinieri furono massacrati, tutti meno uno. Poi il colonnello Negri trovò i resti appesi alle case e bruciò i due paesi: era il 13, secondo Monnier; la data che si ricorda di solito è il 14. Un ufficiale, Carlo Melegari, raccontò più tardi come gli era stato riferito l\'ordine: il generale Cialdini «non ordina, ma desidera che di quei due paesi non rimanga più pietra su pietra».',
          'Quanti civili uccisero i soldati, i libri dell\'epoca che abbiamo letto non lo dicono. Monnier parla delle case bruciate e tace sui morti. Un tenente, Gaetano Negri, scrisse che un battaglione «uccise quanti vi erano rimasti». Oggi circolano cifre lontanissime tra loro: tredici, secondo uno studio sui registri parrocchiali; qualche centinaio; più di mille. Le abbiamo lette tutte di seconda mano, e non le abbiamo verificate su fonti d\'epoca.',
          'Dalla parte dei Borbone Giacinto De Sivo, alla fine del 1861, mette Pontelandolfo e Casalduni in un elenco di paesi a cui i piemontesi diedero «fuoco e sacco», e scrive di abitanti spinti dalle baionette «a morire nelle fiamme delle crollanti case». Dei soldati massacrati l\'11 agosto, in quella pagina, non parla. Monnier, dalla parte opposta, li racconta, e tace sui civili.',
          'Che la notizia fosse arrivata nel bosco di Lagopesole è verosimile, ma non lo abbiamo trovato scritto.'
        ],
        fonti: [MONNIER + ', pp. 96–98', CINNELLA + ', cap. VI (per le parole di Melegari e di Gaetano Negri)', 'Studio di Panella sui registri parrocchiali, 2014 (di seconda mano)', DE_SIVO]
      },
      c6_arch_langlois: {
        titolo: 'Il francese', etichetta: 'controverso',
        testo: [
          'Si faceva chiamare Langlois, o De Langlois. Il nome vero lo trovò Benedetto Croce, con le notizie raccolte da Giustino Fortunato: Augustin Marie Olivier de Langlais, gentiluomo bretone, nato a Nantes nel 1822, impiegato delle dogane. Morì in Francia nel 1902.',
          'Crocco, al processo, lo mette già nell\'insurrezione di aprile. Il diario di Borjes lo fa arrivare il 23 ottobre, e non ne parla bene: si spaccia per generale, scrive. Il Dizionario Biografico suppone che lo mandasse l\'imperatore dei francesi; è un\'ipotesi. Per Cinnella era lui a tenere i contatti con i comitati borbonici. Pinto lo descrive come una specie di commissario politico della banda, forse legato anche a Parigi, e conclude che oggi non si può sapere se fosse un agente o un avventuriero.',
          'La frase sui boschi, che nel gioco Carmine può dire al francese, viene dal diario: Borjes la annota il 28 ottobre come cosa riferita da Langlois. È dunque di seconda mano.'
        ],
        fonti: [DIARIO, DEL_ZIO + ', pp. 126 e 131–133', DBI, CINNELLA + ', capp. V–VI (che riporta Croce)', PINTO + ', «L\'esercito dei briganti»']
      },
      c6_arch_estate: {
        titolo: 'Da aprile a ottobre', etichetta: 'controverso',
        testo: [
          'Uscito da Melfi, Crocco prese denaro e viveri a Carbonara e a Calitri. A maggio divise gli uomini in bande. Tra il 14 e il 16 giugno i soldati lo attaccarono a Lagopesole: venti briganti morti e un prigioniero fucilato il giorno dopo ad Avigliano.',
          'L\'11 luglio fu ucciso Salvatore Mongelli, per portargli via un cavallo. Il 15 tredici briganti a cavallo andarono in una masseria di Ruvo del Monte, e i fratelli Vito, Giuseppe e Donato Nodola furono messi a morte per ordine di Crocco. Così dice la sentenza del 1872. Nelle sue memorie Crocco qui tace: né Mongelli né i Nodola ci sono. Di quei mesi, prima di agosto, scrive in generale che assaliva i viandanti e imponeva taglie. Pinto, che scrive Vodola, aggiunge il motivo: erano militi della guardia nazionale, e Crocco li accusava di aver aiutato a catturare uno dei suoi in aprile.',
          'Di Ruvo, il 10 agosto, Crocco racconta la resistenza e i suoi milleduecento uomini. Pinto ne conta almeno trecento, e quindici abitanti uccisi. Scrive di stupri, e di due donne violentate tra i morti. Poi arrivarono i soldati, e il maggiore Guardi arrestò gente a casaccio, anche chi aveva combattuto contro i briganti.',
          'Su Toppacivita, il 14, gli storici si dividono. Per Cinnella fu un successo clamoroso di Crocco, dovuto alla sua bravura. Per Pinto non ci fu nessuna vittoria: Crocco sfuggì ai soldati, e basta. Giustino Fortunato aveva già annotato che i documenti smentivano quel racconto.',
          'Il 13 un comandante gli offrì di arrendersi, con la vita salva; lui rispose di no. Crocco descrive anche i bandi: chi usciva dal paese dopo l\'Ave Maria poteva essere fucilato.',
          'Il 16 ottobre, alla masseria Gaudiano, le truppe uccisero quaranta uomini di una banda; tra i morti c\'era una donna vestita da uomo. Crocco c\'era, e racconta la stessa giornata, a metà ottobre: una corriera da assalire, i soldati spuntati da ogni parte, «oltre quaranta persone tra morti e feriti». I prigionieri, scrive, furono otto o dieci, fucilati subito. Tra loro mette una donna vestita da uomo, forse la stessa, e dice chi era: la moglie del suo amico Teschetta. Vicino a Venosa tre prigionieri furono fucilati subito. I loro nomi Del Zio non li scrive.',
          'Il 3 agosto il generale Dalla Chiesa promise salva la vita a chi si presentava. Del Zio, che scrive Della Chiesa, racconta che era tanto sicuro della resa di Crocco da darla per fatta al prefetto; e che i briganti lo ingannarono. A fine mese Crocco chiese di nuovo la grazia. Secondo Cinnella il generale Cialdini rispose che non toccava a lui concederla; secondo Pinto offrì di salvargli la vita, e Crocco voleva il perdono pieno.',
          'Nel diario di Borjes ci sono due voci su Crocco: un canonico gli avrebbe scritto offrendogli l\'amnistia, e suo padre avrebbe trattato col generale. Nell\'autobiografia Crocco non parla né del canonico né del padre. Una trattativa ci fu davvero. Pinto scrive che il mediatore confermò di aver portato lettere tra il generale e Crocco dal 12 al 19 ottobre, e che il padre vi prese parte. Il maggiore Guardi, arrestato il 1° novembre con l\'accusa di aver preso soldi da Crocco, fu poi assolto.',
          'Il diario di Borjes annota anche due morti per mano dei nemici, alla fine di ottobre: Nicola Falescio, cinque figli, ucciso «mentre ci recava del vino», e Maria Teresa di Genova, fucilata il 28 da quattro guardie nazionali di un paese che il diario chiama Livacanti, perché il fratello stava con la banda. Alla vedova di Falescio assegnò nove ducati al mese, a nome del re. I nomi cambiano con la stampa. Così li dà il giornale di Borjes che abbiamo letto in trascrizione. Il libro di Monnier del 1862 stampa Niccola Falesco e Maria Teresa di Genoa. Il manoscritto non l\'abbiamo visto, e fuori dal diario questi due morti non li abbiamo ritrovati.',
          'Quello che il vecchio dice al signore di luglio è del gioco: sia che faceva caldo, sia che da allora le porte si aprivano prima. D\'Amato, che si chiamava in realtà Mastronardi, per Pinto fu preso in aprile; una relazione del 30 maggio lo dà ancora libero.'
        ],
        fonti: [AUTOBIOGRAFIA, DEL_ZIO + ', pp. 131–136 e 212–217', DIARIO, CINNELLA + ', cap. VI', PINTO + ', «L\'esercito dei briganti»', GIORNALE]
      },
      c6_arch_coppa: {
        titolo: 'Coppa', etichetta: 'controverso',
        testo: [
          'Si chiamava Giovanni Fortunato ed era di San Fele. Il cognome è lo stesso dei Fortunato di Rionero, e non tutti lo credevano un caso. Era un trovatello, cresciuto a San Fele da un Antonio Coppa. Cinnella lo dice figlio illegittimo di un barone; Pinto riporta la voce che il padre fosse uno dei Fortunato. Prove non ne abbiamo trovate.',
          'Pinto lo vede salire tra i capibanda nell\'estate del 1861. La relazione Massari lo dice soldato sbandato; Racioppi riporta che fece fucilare il proprio fratello, perché aveva saccheggiato una masseria senza il suo ordine. Crocco scrive che aveva giurato di ubriacarsi di sangue.',
          'Dopo Acinello lo nomina, con Ninco Nanco e Caruso, per le crudeltà sui soldati feriti e sui cadaveri. Del resto di quei giorni le nostre fonti non dicono altro. I compiti che riceve, e le sue risposte, sono inventati. Lo stesso vale per Caruso, che però Crocco nomina davvero nei giorni di Acinello, alla testa di un distaccamento.'
        ],
        fonti: [AUTOBIOGRAFIA, MASSARI, RACIOPPI + ', p. 276', CINNELLA + ', cap. VII', PINTO + ', capp. II–III']
      },
      c6_arch_trivigno: {
        titolo: 'I morti di Trivigno', etichetta: 'documentato',
        testo: [
          'Gli atti citati da Del Zio, oltre alla pretura, al municipio e a molte case distrutte, danno sei uccisi, il 3 novembre 1861: Domenico Antonio Sassano, Michele Petrone, Teresa Destefano, Giambattista Guarini, Cristina Brindisi, Rocco Luigi Volino.',
          'Crocco ne racconta quattro: Petrone e la moglie, uccisi perché non vollero dare a Ninco Nanco le monete che avevano nascosto; il vecchio Sassano, bruciato in mezzo ai materassi; il notaio, che chiama Guarino. Questo, scrive, lo uccise un compaesano che si era unito alla banda, per vecchi rancori, e la colpa fu data a lui. Della moglie di Petrone non fa il nome. Di Cristina Brindisi e di Rocco Luigi Volino, che negli atti sono tra i sei, non dice niente: ricorda solo le case bruciate dei fratelli Brindisi.',
          'Nemmeno l\'ora è la stessa. Per Borjes si combatté di pomeriggio, due ore; per Crocco si cominciò all\'imbrunire, e ce ne vollero tre.',
          'Un Volino di Trivigno, con le stesse iniziali, torna in un altro elenco di Del Zio, tra gli uomini di Borjes. Uno dei due elenchi sbaglia, o erano due persone.',
          'Queste morti non dipendono da ciò che si sceglie nel gioco. L\'ordine di Borjes davanti al paese, i compiti divisi tra i luogotenenti e Mingo con l\'anello sono inventati. Nel gioco il vecchio può dire che non sapeva. Nel libro Crocco dice di sé tre cose diverse. Che stava nel paese e vide: «vidi coi miei propri occhi cader rovinato il palazzo di certo Maggio». Che era alloggiato dal sindaco, e di là assistette «a numerosi atti di barbarie» dei suoi. E che per conto suo pensò solo alle taglie. Aggiunge che, se avesse risparmiato Trivigno, i suoi uomini si sarebbero forse ribellati anche a lui. Il diario accusa lui, Langlois e Serravalle di avere commesso le violenze più grandi e taglieggiato i signori nascosti in quella casa. Ai giudici, nel 1872, Crocco aveva detto un\'altra cosa ancora: a Trivigno non era nemmeno entrato, e i paesani erano più interessati dei briganti a quei misfatti. Lo storico Racioppi aggiunge che ai predoni si unì la plebe. Andati via i briganti, scrive Pinto, a Trivigno fu fucilato chi li aveva sostenuti.'
        ],
        fonti: [DEL_ZIO + ' (atti)', AUTOBIOGRAFIA, DIARIO, CINNELLA + ', cap. VI', PINTO + ', «L\'esercito dei briganti»']
      },
      c6_arch_marcia: {
        titolo: 'Un paese al giorno', etichetta: 'documentato',
        testo: [
          'Trivigno il 3 novembre, Calciano e Garaguso il 5, Salandra il 6, Craco l\'8, Aliano il 9, Stigliano il 10. Poi verso nord: Vaglio il 16, Pietragalla, Avigliano il 19, Bella il 22, Balvano, Ricigliano il 24, Pescopagano il 26. Il 28 la truppa è sciolta a Monticchio.',
          'Il diario mette Pietragalla la sera stessa del 16, alle otto; il Dizionario Biografico al 17; Crocco racconta un assedio durato fino al giorno dopo.',
          'Ad Avigliano furono respinti: lo scrivono tutti e due, Crocco e Borjes. Per Borjes l\'aveva voluta attaccare Crocco, contro i patti, e poi si era ritirato sulle alture a guardare; questo Crocco non lo dice. Di Giacomo, quarant\'anni dopo, scrive addirittura che Crocco «espugna Avigliano».',
          'Come finì a Pietragalla dipende da chi si legge. Per Cinnella i briganti ebbero la meglio, bruciarono il paese e fecero bottino. Per Pinto fu una disfatta: circa duecento abitanti si chiusero nel Palazzo ducale e resistettero fino all\'arrivo dei soccorsi, la mattina del 17. Anche Del Zio racconta una vittoria del paese: circa duecentodieci militi, e olio bollente sulle scale degli assalitori. L\'archivio del comune conta quarantatré briganti morti, e il paese ricorda ancora quella vittoria.',
          'In quei giorni, tra Calciano, Salandra e Craco, Crocco fece uccidere davanti a sé un avvocato che aveva guidato la resistenza, Celeste Speziale: così scrive Pinto, che non dice in quale paese. Racioppi lo dice preso a Salandra, tra i prigionieri, lo chiama Celerino Spaziante, «ardente giovane», e scrive che Crocco lo fece bruciare prima di ucciderlo. Nel diario stampato da Monnier il nome è don Pian Spazziano: fucilato in una sala, la mattina dell\'8, prima di partire per Craco. È quasi certamente lo stesso uomo, con tre nomi e due morti diverse. Nelle sue memorie Crocco, qui, tace: dei difensori di Salandra scrive che «qualcuno è malmenato, qualche altro ucciso», che un morto fu «trovato carbonizzato tra le fumanti macerie», e non fa nessun nome. Nella sentenza del 1872 c\'è un altro Spaziante di Salandra, Giovanni, a cui Crocco aveva estorto viveri l\'anno prima; se fossero parenti non lo sappiamo. Quando i briganti lasciarono Craco, i soldati e la guardia nazionale fucilarono chi li aveva accolti.',
          'A Calciano, scrive Borjes, si saccheggiò senza distinguere tra chi stava col re e chi stava con i liberali. Furono uccisi una donna e tre o quattro contadini. A Garaguso, dove per il vecchio non si toccò niente, il diario parla invece di disordini tali che Borjes se ne andò indignato. Nelle sue memorie Crocco sta nel mezzo: «piccoli disordini», scrive, «poca cosa però di fronte alle stragi di Trivigno».',
          'Ad Aliano Crocco si racconta come un signore nel suo palazzo, e scrive che lo chiamavano per scherzo «signor duca di Aliano». Lo stesso giorno, dallo stesso paese, Borjes scrive del capo della banda e dei suoi: «i primi ladri che io abbia mai conosciuto».',
          'Di Bella raccontano tutti e due. Per Crocco comandava lui: «Partii di notte in testa ai miei compagni», e ci vollero nove ore. Nel diario comandava Langlois, e Crocco, che era sparito da due giorni, ricomparve allora.',
          'A Vaglio gli atti contano sette morti: due De Mattia, G. Janelli, F. Saponara, un D\'Anzi con la figlia, D. Tamburrini. Erano famiglie che stavano con l\'Italia: per questo, scrive Del Zio, morirono. A Bella undici, di famiglie dello stesso partito, e ottantatré case bruciate: Agostino e Gaetano Celentano, A. Natiello, P. Abbamonte, L. Panza, C. Jannetta, G. Di Giovanni, F. Bruni, A. M. Panza, V. Vetromile, Maria Tuciello.',
          'A Pescopagano furono uccisi anche don Giuseppe Balbi, un prete, e Giuseppe Maria Bavoso, e Del Zio dà centocinquanta briganti tra morti e feriti. Altri quaranta ne morirono il giorno dopo. Di Ricigliano Borjes non volle scrivere i particolari.',
          'Delle donne parla Crocco stesso: i signori, scrive, dopo aver dato i soldi dovevano vedersi «violate le donne senza poter reagire pena la vita». Il vecchio, nel gioco, non lo racconta.'
        ],
        fonti: [DIARIO, DEL_ZIO, AUTOBIOGRAFIA, CINNELLA + ', cap. VI', PINTO + ', «L\'esercito dei briganti»', RACIOPPI + ', p. 264', DI_GIACOMO]
      },
      c6_arch_pelizza: {
        titolo: 'Chi uccise il capitano', etichetta: 'controverso',
        testo: [
          'Icilio Pelizza, di Parma, capitano di fanteria, morì ad Acinello il 10 novembre 1861. Aveva ventinove anni. Gli fu tagliata la testa.',
          'Crocco, nella stessa autobiografia, dice prima che lo colpì alla fronte uno dei suoi, poi che un ragazzo di sedici anni gli tirò al cuore. Per la testa, i suoi incolparono un prigioniero ungherese; ma forse, aggiunge, furono i suoi stessi compagni, per regalarla a chi l\'aveva ucciso. Il corrispondente di un giornale, *La Perseveranza*, scrisse invece che a sparargli fu Borjes, dopo un corpo a corpo.',
          'Il diario parla con rispetto di un tenente nemico caduto mentre caricava alla baionetta. Che sia lo stesso uomo non è sicuro.',
          'Anche i numeri non tornano. Borjes conta cinque o seicento nemici contro quattrocento dei suoi; il corrispondente del giornale scrive di un nemico sei volte più numeroso; Crocco dice che erano i suoi a essere molti di più, oltre mille contro due compagnie, e più avanti quasi duemila. Cinnella dà ragione a Crocco: a decidere fu soprattutto il numero dei briganti. Il vecchio che dice «loro il doppio» è una piega del gioco.',
          'Nemmeno su chi comandava c\'è accordo. Nel diario è Borjes a muovere ogni compagnia, e deve spingere avanti la cavalleria a colpi di sciabola. Nell\'autobiografia decide Crocco, e la cavalleria di Ninco Nanco rompe il nemico. Dei prigionieri Borjes scrive che cinque si arruolarono con loro; Crocco, che a Stigliano li fece liberare. I due uomini della banda fucilati a Stigliano per i disordini li racconta solo Borjes. E in fondo al libro Crocco sposta la battaglia al 19 novembre.',
          'Crocco racconta che quella notte, a Stigliano, non dormì, e che rivedeva il capitano.'
        ],
        fonti: [AUTOBIOGRAFIA, DEL_ZIO, DIARIO, CINNELLA + ', cap. VI', PINTO + ', «L\'esercito dei briganti»']
      },
      c6_arch_potenza: {
        titolo: 'La città che nessuno attaccò', etichetta: 'controverso',
        testo: [
          'Il 16 e il 17 novembre la colonna era a poca strada da Potenza, capoluogo della provincia. Non ci entrò, e nel diario non c\'è nessun vero assalto. Il Dizionario Biografico, invece, parla di un attacco fallito.',
          'Crocco dà la colpa al comitato segreto, che li avrebbe traditi. Il capo, un ex liberale di cui non fa il nome, fece poi uccidere cinque persone in piazza San Gerardo perché non parlassero.',
          'Qualcosa di vero c\'è. Nella notte tra il 6 e il 7 dicembre, scrive Pinto, quattro uomini di Crocco presi in aprile, Mastronardi, Romaniello, Ciliento e Pugliese, furono portati via dal carcere di Potenza. La mattina i corpi erano esposti in piazza del Sedile. Si disse che avevano tentato la fuga; nel registro risultano morti in carcere. I nomi sono quattro e non cinque, la piazza ha un altro nome, e chi diede l\'ordine non si sa.',
          'Sulla mancata presa di Potenza le versioni sono diverse. Borjes dà la colpa a Crocco, che era sparito «sotto pretesto di andare a cercare del pane, ma temo che sia piuttosto per nascondere il danaro e le gioie». Crocco, nelle sue memorie, di quell\'assenza non parla. Il Dizionario Biografico parla di un suo contegno ambiguo. Pinto ricorda che la città si era barricata e che una colonna di volontari e di soldati la copriva.',
          'La notte davanti ai lumi e il consiglio dietro la siepe sono inventati, e così quello che Carmine fa, i muli che mancano compresi: il diario, la sera del 16, mette già la colonna a Pietragalla. Che si fosse allontanato lo dice il diario.'
        ],
        fonti: [AUTOBIOGRAFIA, DIARIO, DBI, DBI_BORJES, PINTO + ', «L\'esercito dei briganti»']
      },
      c6_arch_scioglimento: {
        titolo: 'Monticchio, 28 novembre', etichetta: 'documentato',
        testo: [
          'Il diario racconta che Crocco richiamò i suoi vecchi capi, ridiede a ciascuno i suoi uomini e fece disarmare con la forza tutti gli altri. Alcuni piangevano e chiedevano di restare, anche solo per il pane, «ma questi assassini sono inesorabili».',
          'Crocco la racconta in una riga: si liberò di molta gente superflua e le diede appuntamento a primavera. Il Dizionario Biografico e Pinto mettono lo scioglimento al 27 novembre.',
          'Anche su Borjes ci sono più versioni, e due sono di Crocco. Ai giudici disse che il generale se n\'era andato da sé, perché non aveva niente da fare. Nella stessa udienza disse di averlo piantato lui, nel bosco di Lagopesole, dopo essersi messo d\'accordo con gli altri capi. Del Zio fa partire Borjes già il 20 novembre; nel diario il generale è ancora con la banda alla fine del mese.',
          'La rottura era cominciata prima. Pinto racconta un consiglio dei capi, la notte dopo Avigliano, sotto il castello di Lagopesole: il comando andò a Langlois di nome e a Crocco di fatto. Anche per Cinnella a guidare il gioco era Crocco. Un altro storico, Tommaso Pedio, sosteneva il contrario.',
          'Gli stessi soldati, scrive Borjes, gli baciavano le mani: «Tornate con una piccola forza, e ci troverete sempre pronti a seguirvi». Crocco scrive il contrario: a volerlo mandare via erano tutti, stanchi del suo comando. Partì, aggiunge, con una trentina di fedeli.',
          'Nemmeno i numeri vanno insieme. Il diario conta settecento uomini l\'11 novembre, e ne dà per persi circa trecentocinquanta il 18; poi la truppa è disarmata e sciolta. Crocco, subito dopo la partenza del generale, scrive: «noi eravamo in tutti 2180 uomini e 340 cavalli».',
          'Chi tolse i fucili, e come, nel gioco lo decide chi gioca. Che fu fatto con violenza lo dice il diario.'
        ],
        fonti: [DIARIO, DBI, AUTOBIOGRAFIA, DEL_ZIO + ', pp. 149–150', CINNELLA + ', cap. VI (anche per Pedio)', PINTO + ', «L\'esercito dei briganti»']
      },
      c6_arch_tagliacozzo: {
        titolo: 'Tagliacozzo, 8 dicembre 1861', etichetta: 'documentato',
        testo: [
          'Borjes risalì gli Appennini verso lo Stato del papa. Il maggiore Franchini, dei bersaglieri, avvisato la sera del 7, lo sorprese la mattina dopo nella cascina Mastroddi, vicino a Tagliacozzo. Cinque dei suoi morirono fuori dalla casa. Gli altri si arresero quando i soldati minacciarono di darle fuoco, e furono fucilati alle quattro del pomeriggio.',
          'Quanti fossero non è certo: diciotto secondo il Dizionario Biografico, diciannove nell\'elenco di Del Zio, che comprende anche una donna, Maria Gallicchio di Corleto. Secondo Monnier, prima di morire si inginocchiarono e cantarono una litania in spagnolo.',
          'Monnier riferisce che per strada il generale disse a un tenente di voler andare dal re a dirgli che a difenderlo c\'erano solo miserabili e scellerati, e che Crocco era un sacripante.',
          'La salma del generale fu poi portata a Roma. Il sospetto che a tradirlo fosse stato Crocco non è provato, e né Cinnella né Pinto lo accusano.'
        ],
        fonti: ['Rapporto del maggiore Franchini al generale La Marmora, 9 dicembre 1861, in ' + MONNIER, DBI_BORJES, DEL_ZIO + ', pp. 150–151', 'Albònico, 1979 (di seconda mano)', CINNELLA + ', cap. VI', PINTO + ', «L\'esercito dei briganti»']
      },
      c6_arch_invenzioni: {
        titolo: 'Celestino, Mingo e due mele', etichetta: 'inventato',
        testo: [
          'Celestino il trombettiere e Mingo non sono mai esistiti. Nel diario si suona, o non si suona, l\'adunata: chi la suonasse non è scritto.',
          'A Stigliano Borjes fece fucilare due uomini per riportare l\'ordine. Chi fossero non lo sappiamo. Che i nomi li abbia chiesti a Crocco è una nostra invenzione, come il modo in cui vengono scelti e i nomi dei morti scritti sul foglio.',
          'Sono inventati anche il colloquio di notte, le mele sul tavolo, la paga promessa da sopra un carro, la domanda del generale sul mulo e il saluto a Monticchio, o il ceppo vuoto quando il saluto non c\'è. A Stigliano è nostra anche l\'ora della fucilazione. Crocco scrive che ad Avigliano Borjes rischiò di essere ucciso, ma nel testo che abbiamo letto non troviamo né il fucile sul muretto né i quattro uomini col cappello in mano: sono nostri. Il saluto non lo racconta nessuno. Che il vecchio l\'abbia pregato di restare, tenendogli la briglia, è una piega del racconto, e i documenti la smentiscono. Crocco scrive che la partenza l\'avevano voluta loro.',
          'Che Crocco, il 25 ottobre, abbia girato i cavalli lo scrive Borjes; la scusa del vecchio è nostra.',
          'Le battute di Borjes, Langlois, Ninco Nanco, Coppa e Caruso le abbiamo scritte noi.'
        ],
        fonti: []
      }
    },

    // =============================================================== schede
    schede: {
      c6_borjes: {
        nome: 'José Borjes', tipo: 'persona', etichetta: 'documentato', nomi: ['Borjes'],
        testo: [
          'Generale catalano. In Spagna aveva combattuto dalla parte dei carlisti; poi, esule a Parigi, aveva rilegato libri. Nel 1861 gli uomini di Francesco II lo mandarono nel Mezzogiorno a fare delle bande un esercito.',
          'Le parole che dice in questo gioco sono inventate, salvo quando è indicato il suo diario.'
        ],
        immagine: {
          src: 'img/epoca/borjes_1862.jpg',
          alt: 'Incisione di un ufficiale con pizzo bianco e uniforme a doppia fila di bottoni, la mano infilata nella giubba.',
          didascalia: 'Il generale José Borjes, in un\'incisione del 1862.',
          credito: 'L\'Illustration, 1862. Wikimedia Commons, pubblico dominio.'
        }
      },
      c6_coppa: {
        nome: 'Coppa', tipo: 'persona', etichetta: 'documentato', nomi: ['Coppa', 'Giovanni Fortunato'],
        testo: [
          'Soprannome di Giovanni Fortunato, di San Fele, capobanda dall\'estate del 1861. Era un trovatello. Sul padre giravano delle voci.',
          'Crocco ne parla come di un uomo feroce. È un giudizio di Crocco.'
        ],
        immagine: disegno('c6_coppa', 'Un uomo robusto col cappello a tesa larga, seduto vicino a un fuoco, che guarda fuori dal foglio.')
      },
      c6_langlois: {
        nome: 'Langlois', tipo: 'persona', etichetta: 'documentato', nomi: ['Langlois'],
        testo: [
          'Un francese di Nantes, impiegato delle dogane, che tra le bande si presentava come generale.',
          'Quando sia arrivato in Basilicata non è sicuro: Crocco dice in aprile, il diario di Borjes in ottobre.'
        ],
        immagine: disegno('c6_langlois', 'Un uomo ben vestito, con i baffi curati e gli stivali lucidi, fuori posto tra gli alberi.')
      },
      c6_clary: {
        nome: 'Il generale Clary', tipo: 'persona', etichetta: 'documentato', nomi: ['Clary'],
        testo: ['Un generale di Francesco II. Firmò a Marsiglia, il 5 luglio 1861, le istruzioni per Borjes.'],
        immagine: disegno('c6_clary', 'La mano di un ufficiale che firma un foglio su una scrivania; il viso non si vede.')
      },
      c6_nodola: {
        nome: 'I fratelli Nodola', tipo: 'persona', etichetta: 'documentato', nomi: ['Vito, Giuseppe e Donato Nodola', 'Donato Nodola', 'fratelli Nodola'],
        testo: ['Vito, Giuseppe e Donato, tre fratelli di Ruvo del Monte. Furono uccisi il 15 luglio 1861 in una masseria. Di loro, nelle carte lette per questo gioco, c\'è poco più del nome.']
      },
      c6_sei_trivigno: {
        nome: 'I sei di Trivigno', tipo: 'persona', etichetta: 'documentato', nomi: ['Domenico Antonio Sassano', 'Michele Petrone', 'Teresa Destefano', 'Giambattista Guarini', 'Cristina Brindisi', 'Rocco Luigi Volino'],
        testo: ['Gli abitanti di Trivigno uccisi il 3 novembre 1861, secondo gli atti: Domenico Antonio Sassano, Michele Petrone, Teresa Destefano, Giambattista Guarini, Cristina Brindisi, Rocco Luigi Volino.']
      },
      c6_celestino: {
        nome: 'Celestino', tipo: 'persona', etichetta: 'inventato', nomi: ['Celestino'],
        testo: [
          'Personaggio inventato dal gioco. Tra gli uomini di Crocco c\'erano davvero molti soldati dell\'esercito borbonico, che il nuovo governo aveva sciolto e poi richiamato alle armi. Li chiamavano sbandati.'
        ],
        immagine: disegno('c6_celestino', 'Un ragazzo magro con una vecchia giubba militare abbottonata fino al collo e una tromba lucida sotto il braccio.')
      },
      c6_mingo: {
        nome: 'Mingo', tipo: 'persona', etichetta: 'inventato', nomi: ['Mingo'],
        testo: ['Personaggio inventato dal gioco: uno degli uomini di Crocco, quello che tiene i conti della roba.'],
        immagine: disegno('c6_mingo', 'Un uomo sui quarant\'anni, sorridente, con un sacco in spalla e un pezzo di formaggio in mano.')
      },
      c6_diario: {
        nome: 'Il diario di Borjes', tipo: 'cosa', etichetta: 'documentato', nomi: ['diario di Borjes'],
        testo: [
          'Gli appunti che il generale prese giorno per giorno durante la campagna. Furono stampati nel 1862, in un libro di M. Monnier, tradotti dal francese.'
        ],
        immagine: disegno('c6_diario', 'Un quaderno piccolo e consumato, con una matita legata a uno spago.')
      },
      c6_carlisti: {
        nome: 'I carlisti', tipo: 'cosa', etichetta: 'documentato', nomi: ['carlisti'],
        testo: ['In Spagna, quelli che volevano sul trono un altro ramo della famiglia reale. Per questo ci furono guerre civili, e loro le persero. Molti dei loro ufficiali finirono in esilio.'],
        immagine: disegno('c6_carlisti', 'Un berretto basco con il fiocco e una sciabola appoggiati su una sella.')
      },
      c6_comitato: {
        nome: 'Il comitato di Potenza', tipo: 'cosa', etichetta: 'controverso', nomi: ['comitato di Potenza'],
        testo: ['Un gruppo segreto di persone che dentro la città lavoravano per il ritorno dei Borbone. Ne parla Crocco, che non fa nomi.'],
        immagine: disegno('c6_comitato', 'Una stanza con le imposte chiuse, quattro sedie intorno a un tavolo e un lume basso; non c\'è nessuno.')
      },
      c6_bersaglieri: {
        nome: 'I bersaglieri', tipo: 'cosa', etichetta: 'documentato', nomi: ['bersaglieri'],
        testo: ['Fanteria leggera dell\'esercito piemontese, poi italiano, riconoscibile dal cappello con le piume. Furono tra i reparti mandati contro le bande.'],
        immagine: disegno('c6_bersaglieri', 'Un cappello tondo con un ciuffo di piume scure, appeso a un fucile.')
      },
      c6_adunata: {
        nome: 'L\'adunata', tipo: 'cosa', etichetta: 'documentato', nomi: ['adunata'],
        testo: ['Il segnale di tromba che richiama i soldati al loro posto. Nel diario di Borjes conta molto se viene suonata o no: chi non la sente resta indietro.'],
        immagine: disegno('c6_adunata', 'Una tromba militare appesa per il cordone al ramo di un albero.')
      },
      c6_trivigno: {
        nome: 'Trivigno', tipo: 'luogo', etichetta: 'documentato', nomi: ['Trivigno'],
        testo: ['Un paese della Basilicata, vicino a Potenza. La colonna di Borjes e Crocco lo prese il 3 novembre 1861, dopo due ore di combattimento.'],
        immagine: disegno('c6_trivigno', 'Un paese di case addossate sul fianco di un monte, con una strada che sale.')
      },
      c6_craco: {
        nome: 'Craco', tipo: 'luogo', etichetta: 'documentato', nomi: ['Craco'],
        testo: ['Un paese della Basilicata. La colonna ci arrivò l\'8 novembre 1861.'],
        immagine: disegno('c6_craco', 'Un paese stretto in cima a un\'altura nuda, con una torre quadrata.')
      },
      c6_stigliano: {
        nome: 'Stigliano', tipo: 'luogo', etichetta: 'documentato', nomi: ['Stigliano'],
        testo: ['Un paese della Basilicata. Lì vicino, ad Acinello, le bande si scontrarono con i soldati e con la guardia nazionale il 10 novembre 1861.'],
        immagine: disegno('c6_stigliano', 'Un paese grande su una collina, visto da valle, con le finestre buie.')
      },
      c6_pontelandolfo: {
        nome: 'Pontelandolfo e Casalduni', tipo: 'luogo', etichetta: 'documentato', nomi: ['Pontelandolfo', 'Casalduni'],
        testo: ['Due paesi del Beneventano. Nell\'agosto del 1861, dopo l\'uccisione di una quarantina tra soldati e carabinieri, l\'esercito vi compì una rappresaglia. Sul numero dei civili uccisi le fonti discordano moltissimo.'],
        immagine: disegno('c6_pontelandolfo', 'Muri di case senza tetto e una strada vuota, coperta di cenere.')
      },
      c6_tagliacozzo: {
        nome: 'Tagliacozzo', tipo: 'luogo', etichetta: 'documentato', nomi: ['Tagliacozzo'],
        testo: ['Un paese della Marsica, in Abruzzo, non lontano dal confine con lo Stato del papa.'],
        immagine: disegno('c6_tagliacozzo', 'Un paese ai piedi di montagne coperte di neve.')
      }
    },

    // ================================================================= nodi
    // Un albero di episodi: apertura → c6_mappa → la partenza di Borjes → le carte → i finali.
    //   estate                       (libero)
    //   spagnolo* ─ bosco
    //             └ trivigno* ─ marcia
    //                         ├ acinello ─ mele      (solo se il generale si fida)
    //                         └ potenza* ─ nebbia o parola   (secondo quanto lo seguono i suoi)
    //                                    └ monticchio*
    nodi: {

      // ------------------------------------------------------------ cornice
      c6_apertura: {
        tipo: 'narrazione', luogo: 'Portoferraio, il carcere', anno: 'primi anni del Novecento', titolo: 'Due quaderni',
        immagine: vignetta('portoferraio'),
        effetti: [{ archivio: 'arch_autobiografia' }, { archivio: 'c6_arch_diario' }],
        testo: [
          'Oggi il signore ha due quaderni. Uno è il suo. L\'altro è un libro stampato, piccolo, con un segno di carta a metà.',
          '«Questo è il diario di Borjes», dice. «Il generale spagnolo. Scriveva tutte le sere.»',
          'Lo so che scriveva. Lo vedevo. Che cosa scriveva, no.',
          'Facciamo così, gli dico. Io vi racconto com\'è andata. Poi leggete che dice lui.'
        ],
        prossimo: 'c6_mappa'
      },

      c6_mappa: {
        tipo: 'mappa', luogo: 'Portoferraio, il carcere', anno: 'primi anni del Novecento', titolo: 'Uno racconta, uno ha scritto',
        immagine: vignetta('portoferraio'),
        testo: [
          { se: { non: { episodio: 'c6_ep_spagnolo' } }, testo: '«Da dove cominciamo?», dice. Qua dentro, la notte, me le ripasso tutte, e ogni volta a cavallo sono un poco più alto. Lo spagnolo invece resta sempre uguale.' },
          { se: { tutti: [{ episodio: 'c6_ep_spagnolo' }, { non: { episodio: 'c6_ep_trivigno' } }] }, testo: 'Il signore tiene aperto il diario col gomito. Io parlo, e lui guarda un poco me e un poco la pagina.' },
          { se: { tutti: [{ episodio: 'c6_ep_acinello' }, { non: { episodio: 'c6_ep_potenza' } }] }, testo: '«Dopo Stigliano si torna a nord», dice il signore, col dito sulla carta. La strada la fa lui, col dito. Io la rifaccio a cavallo.' },
          { se: { tutti: [{ episodio: 'c6_ep_trivigno' }, { non: { episodio: 'c6_ep_acinello' } }, { non: { episodio: 'c6_ep_potenza' } }] }, testo: 'Su Trivigno non mi chiede altro. Ci ha messo un segno a matita. Novembre era appena cominciato.' },
          { se: { tutti: [{ episodio: 'c6_ep_potenza' }, { non: { episodio: 'c6_ep_monticchio' } }] }, testo: 'I lumi di Potenza li vedo ancora, uno per uno. Le facce di quelli che se ne andarono no, si sono consumate.' },
          { se: { episodio: 'c6_ep_monticchio' }, testo: 'Il diario è quasi finito. Se voglio dire altro, il signore ha ancora inchiostro. Se no, resta da dire come partì lo spagnolo.' }
        ],
        episodi: [
          { id: 'c6_ep_spagnolo', titolo: 'Uno che scrive', nota: 'Torno al bosco di notte, e c\'è un generale accanto al fuoco.', vai: 'c6_notte', obbligato: true },
          { id: 'c6_ep_estate', titolo: 'L\'estate', nota: 'Da aprile a ottobre. Il signore chiede di luglio.', vai: 'c6_estate' },
          { id: 'c6_ep_bosco', titolo: 'Tre generali', nota: 'In un bosco solo, e uno ero io.', vai: 'c6_boschi', dopo: ['c6_ep_spagnolo'] },
          { id: 'c6_ep_trivigno', titolo: 'Trivigno', nota: 'Il primo paese preso insieme.', vai: 'c6_trivigno', obbligato: true, dopo: ['c6_ep_spagnolo'] },
          { id: 'c6_ep_marcia', titolo: 'Un paese al giorno', nota: 'Da Calciano a Craco, coi muli carichi.', vai: 'c6_marcia', dopo: ['c6_ep_trivigno'] },
          { id: 'c6_ep_acinello', titolo: 'Acinello', nota: 'Soldati veri, in campo aperto. E la sera, due nomi.', vai: 'c6_acinello', dopo: ['c6_ep_trivigno'] },
          { id: 'c6_ep_mele', titolo: 'Due mele', nota: 'Una notte che non dormiva nessuno dei due.', vai: 'c6_stigliano', dopo: ['c6_ep_acinello'],
            se: { flag: 'c6_si_fida' } },
          { id: 'c6_ep_potenza', titolo: 'I lumi di Potenza', nota: 'La città era là sotto.', vai: 'c6_potenza', obbligato: true, dopo: ['c6_ep_trivigno'] },
          { id: 'c6_ep_nebbia', titolo: 'Nebbia', nota: 'Ad Avigliano, di sera. Uno dei miei fa di testa sua.', vai: 'c6_avigliano', dopo: ['c6_ep_potenza'],
            se: { tutti: [{ qualita: ['banda', '<', 7] }, { non: { episodio: 'c6_ep_parola' } }] } },
          { id: 'c6_ep_parola', titolo: 'Una parola mia', nota: 'Ad Avigliano, di sera. I miei aspettano che dica qualcosa.', vai: 'c6_parola', dopo: ['c6_ep_potenza'],
            se: { tutti: [{ qualita: ['banda', '>=', 7] }, { non: { episodio: 'c6_ep_nebbia' } }] } },
          { id: 'c6_ep_monticchio', titolo: 'I fucili', nota: 'Monticchio, a fine novembre. Siamo rimasti in pochi.', vai: 'c6_conto', obbligato: true, dopo: ['c6_ep_potenza'] }
        ],
        esci: 'Gli racconto come partì il generale',
        prossimo: [
          { se: { flag: 'c6_rotto' }, vai: 'c6_partito' },
          { vai: 'c6_commiato' }
        ]
      },

      // -------------------------------------------- c6_ep_estate, «L'estate»
      c6_estate: {
        tipo: 'scelta', luogo: 'Portoferraio, il carcere', anno: 'primi anni del Novecento', titolo: 'E a luglio?',
        testo: [
          '«Lei esce da Melfi il diciotto aprile», dice. «Il generale lo vede a ottobre. E in mezzo?»',
          'In mezzo ci dividemmo, gli dico. In mille si mangia troppo.',
          'Il dieci agosto andammo a Ruvo del Monte. Al sindaco avevo chiesto per lettera il foraggio, pagato. Mi rispose *Caro Carminuccio*, e che coi miei pastorelli mi aspettava. Tennero per ore, fino alla torre. Le strade erano piene di morti. E si rubò.',
          'Il quattordici, a Toppacivita, vennero loro, i soldati e le guardie nazionali. Di Biase era ancora con me. D\'Amato no, l\'avevano preso in primavera. Durò otto ore. La sera i prigionieri ce li scambiammo, e tornarono tutti vivi. Questo scrivetelo.',
          'Lo scrive. Poi gira indietro una pagina. «E a luglio?»'
        ],
        opzioni: [
          { id: 'caldo', etichetta: '«A luglio faceva caldo.»',
            testo: ['Scrive *caldo*. Poi posa la penna, e dalla cartella tira fuori un foglio che aveva già pronto.'],
            effetti: [{ qualita: ['ombra', 1] }, { memoria: 'A luglio faceva caldo.' }] },
          { id: 'fratelli', etichetta: '«Un cavallo. E tre fratelli.»',
            testo: [
              'L\'undici ammazzarono un uomo, Mongelli, per prendergli il cavallo. Il quindici tredici dei miei andarono in una masseria, a Ruvo. Erano tre fratelli.',
              '«Chi l\'ordinò?», dice. Io, gli dico. «E perché?» Mi ricordo che da allora le porte si aprivano prima. Il perché non me lo ricordo.'
            ],
            effetti: [{ qualita: ['paura', 1] }, { memoria: 'Tre fratelli, a Ruvo. Il perché non me lo ricordo.' }] }
        ],
        prossimo: 'c6_carte_estate'
      },

      c6_carte_estate: {
        tipo: 'carte', titolo: 'Quello che manca', anno: 'giugno–ottobre 1861', immagine: vignetta('carte'),
        intro: ['Il signore fa due mucchi. Da una parte i morti che abbiamo fatto noi. Dall\'altra quelli che hanno fatto loro.'],
        voci: [
          { chi: 'La sentenza del 1872', fonte: 'Corte d’assise di Potenza, 11 settembre 1872, letta in una trascrizione in rete', tono: 'accusatorio', etichetta: 'documentato',
            testo: ['Lo dichiara colpevole della morte di Salvatore Mongelli, l\'11 luglio 1861, ucciso per prendergli un cavallo. E di quella dei fratelli Vito, Giuseppe e Donato Nodola, il 15 luglio, in una masseria di Ruvo del Monte: uccisi, dice, per ordine suo.'] },
          { chi: 'Basilide Del Zio, medico dei distaccamenti militari', fonte: 'Il brigante Crocco e la sua autobiografia, 1903, pp. 134–135', tono: 'neutro', etichetta: 'documentato',
            testo: ['Racconta i prigionieri uccisi dalla truppa. A giugno, dopo uno scontro a Lagopesole, ne fucilarono uno ad Avigliano. A ottobre, vicino a Venosa, altri tre furono «subito fucilati». Come si chiamavano non lo scrive.'] },
          { chi: 'Carmine Crocco, intervistato in carcere', fonte: 'In R. Ribolla, Voci dall\'ergastolo, 1903', tono: 'popolare', etichetta: 'controverso',
            testo: ['Non parla di questi morti, ma di tutti insieme. Dice che gli omicidi suoi sono due. E poi: «Quando era decisa la vendetta verso qualcuno, si faceva un piccolo consiglio».'] },
          { chi: 'Carmine Pinto, storico', fonte: 'Il brigante e il generale, 2022, «L\'esercito dei briganti»', tono: 'neutro', etichetta: 'controverso',
            testo: ['I tre fratelli, che lui chiama Vodola, erano della guardia nazionale. Crocco li accusava di aver aiutato a prendere uno dei suoi. A Ruvo, il 10 agosto, conta quindici abitanti uccisi. Della vittoria di Toppacivita non crede niente.'] },
          { chi: 'Ettore Cinnella, storico', fonte: 'Carmine Crocco. Un brigante nella grande storia, cap. VI', tono: 'neutro', etichetta: 'controverso',
            testo: ['Per lui invece Toppacivita fu una vittoria vera, e clamorosa: Crocco aveva studiato bene il terreno.'] },
          { chi: 'Questa partita', tono: 'neutro', etichetta: 'inventato',
            testo: [
              { se: { scelto: ['c6_estate', 'caldo'] }, testo: 'Il vecchio ha detto che faceva caldo. Anche nel libro di Crocco, qui, c\'è silenzio: di Mongelli e dei Nodola non parla.' },
              { se: { scelto: ['c6_estate', 'fratelli'] }, testo: 'Il vecchio ha detto che l\'ordine fu suo. Nelle sue memorie Crocco, qui, tace: né Mongelli né i Nodola ci sono.' }
            ] }
        ],
        sblocca: ['c6_arch_estate'], prossimo: 'c6_mappa'
      },

      // ------------------------------------ c6_ep_spagnolo, «Uno che scrive»
      c6_notte: {
        tipo: 'scelta', luogo: 'Il bosco di Lagopesole', anno: 'notte sul 22 ottobre 1861', titolo: 'Uno che scrive',
        immagine: vignetta('c6_quaderno'),
        effetti: [{ incontra: 'ninco_nanco' }, { incontra: 'borjes' }, { archivio: 'c6_arch_pontelandolfo' }],
        testo: [
          'Di quella notte mi è rimasto il fuoco, e lui accanto. Il resto ce lo rimetto io.',
          'In agosto i bersaglieri avevano bruciato Pontelandolfo e Casalduni, dalle parti di Benevento, e lo sapevano tutti. A ottobre, nel bosco di Lagopesole, eravamo di nuovo mille. Il re per cui si combatteva, Francesco II, stava a Roma senza più regno, e i signori che lo volevano rimettere sul trono ci promettevano un generale. Io dicevo che un generale c\'era già.',
          'Tornai tardi. Ninco Nanco, il mio luogotenente, mi prese il cavallo per la briglia. «È arrivato», disse. «Sta qua da tre giorni. È spagnolo.»',
          '«E che fa?» «Scrive.»',
          'In fondo c\'era un uomo con la barba a punta, seduto dritto su un ceppo, col quaderno sul ginocchio. I miei gli giravano al largo, come si fa col prete. «Vuole vedere te», disse Ninco.'
        ],
        opzioni: [
          { id: 'dormo', etichetta: 'Vado a dormire. Aspetti',
            testo: ['Aveva aspettato tre giorni, poteva aspettare una notte. Dormii bene. Lui no, mi dissero: a ogni cavallo che arrivava si alzava in piedi.'],
            effetti: [{ qualita: ['paura', 1] }, { legame: ['borjes', -1] }, { memoria: 'Un generale che si alza in piedi a ogni cavallo, e io che dormo.' }] },
          { id: 'guardo', etichetta: 'Resto al buio a guardarlo',
            testo: ['Mi misi dietro un albero. Ogni tanto alzava la testa e contava i fuochi con la matita: uno, due, tre. Contava noi. Poi si levò una scarpa, guardò la suola e se la rimise.', '«Allora?», disse Ninco. «Ha le scarpe rotte», gli dissi.'],
            effetti: [{ qualita: ['testa', 1] }, { memoria: 'Lo spagnolo che conta i nostri fuochi con la matita.' }] },
          { id: 'pane', etichetta: 'Gli mando da mangiare, e non mi faccio vedere',
            testo: ['Da lontano vidi che spezzava il pane e ne dava metà al soldato che gli stava vicino. Ninco tornò ridendo. «Lo sa che sei qua», disse. «Mi ha chiesto quanti anni hai.»'],
            effetti: [{ flag: 'c6_si_fida' }, { qualita: ['cuore', 1] }, { legame: ['borjes', 1] }, { memoria: 'Il pane mandato allo spagnolo, e lui che lo divide.' }] }
        ],
        prossimo: 'c6_lista'
      },

      c6_lista: {
        tipo: 'ordine_ricevuto', da: 'borjes', luogo: 'Il bosco di Lagopesole', anno: 'ottobre 1861', titolo: 'La lista',
        immagine: vignetta('c6_fila'),
        effetti: [{ archivio: 'c6_arch_borjes' }, { archivio: 'c6_arch_incontro' }, { incontra: 'coppa' }, { incontra: 'caruso' }, { incontra: 'c6_celestino' }],
        testo: [
          '«Qui c\'è scritto dove andò a dormire, lei, quella notte», dice il signore. Lasciate stare, gli dico. Lui lascia stare, ma ci mette un segno.',
          'Il generale lo vidi il giorno dopo. Aveva quasi cinquant\'anni. In Spagna aveva fatto la guerra coi carlisti, che volevano un altro re, e l\'avevano persa. Poi era stato a Parigi, a rilegare libri per campare.',
          'Aveva una carta di un generale di Francesco II, Clary. Diceva di sollevare le popolazioni, di rispettare i prigionieri, di promettere il perdono.',
          { se: { flag: 'c4_fidato' }, testo: 'Un altro perdono promesso. Alla prima promessa ci avevo creduto, e sapete com\'era finita.' },
          'Da me voleva cinquecento uomini a piedi e cento a cavallo, e li voleva sotto di lui.',
          { se: { tratto: 'soldato' }, testo: 'Intanto guardava i miei come li avrebbe guardati un sergente: le scarpe, i fucili, chi stava steso. Il soldato l\'avevo fatto anch\'io, e sapevo che aveva ragione. Mi dava fastidio lo stesso.' },
          'Vicino a lui c\'era sempre Celestino, un ragazzo dei nostri, trombettiere dell\'esercito del re. Da quando era arrivato il generale si lustrava la tromba due volte al giorno.'
        ],
        ordine: 'Domattina all\'alba voglio gli uomini in fila, per compagnie. E una lista: nome, cognome e paese.',
        esecuzioni: [
          { id: 'lista', fatto: 'obbedito', etichetta: 'Li metto in fila e scrivo la lista',
            testo: ['Celestino suonò la sveglia, e metà si buttò a terra: credevano ai bersaglieri. Io scrivevo su un tamburo. Ognuno diceva il soprannome; il cognome, qualcuno, me lo disse all\'orecchio.', 'Con quella carta in mano ci potevano fucilare tutti senza sbagliarne uno. Gliela diedi, e per giorni gli guardai la tasca.'],
            effetti: [{ legame: ['borjes', 1] }, { legame: ['c6_celestino', 1] }] },
          { id: 'capi', fatto: 'a_modo_tuo', etichetta: 'Li metto in fila, ma ognuno dietro al suo capo',
            testo: ['Misi avanti i capi, Ninco Nanco, Coppa, Caruso e gli altri, e dietro a ciascuno la gente sua. Sul foglio scrissi solo i capi.', 'Così, se il generale voleva un uomo, doveva chiederlo al capo. E per parlare col capo doveva passare da me.'],
            effetti: [{ qualita: ['banda', 1] }, { legame: ['coppa', 1] }] },
          { id: 'dormire', fatto: 'disobbedito', etichetta: 'Non dico niente a nessuno',
            testo: ['All\'alba c\'era nebbia, e in fila c\'era solo Celestino, con la tromba sotto il braccio. Il generale camminò avanti e indietro per mezz\'ora, nel posto dove dovevamo stare noi. I miei ridevano da sotto le coperte. Io pure, e fu una stupidaggine.'],
            effetti: [{ qualita: ['testa', -1] }, { legame: ['borjes', -1] }] }
        ],
        rapporto: {
          domanda: 'Quanti sono? E su quanti posso contare?',
          risposte: [
            { id: 'vero', detto: 'verita', etichetta: '«Sono mille. Contateci finché si mangia.»',
              testo: ['Se lo scrisse, lì davanti a me. «Finché si mangia», ripeté. «Grazie.» Mi disse proprio grazie.'],
              effetti: [{ flag: 'c6_si_fida' }, { legame: ['borjes', 1] }] },
            { id: 'mezza', detto: 'mezza', etichetta: '«Voi contate su di me. A loro ci penso io.»',
              testo: ['«Dunque comandate voi», disse. Gli dissi di no, che comandava lui. Eravamo molto educati, tutti e due.'] },
            { id: 'bugia', detto: 'bugia', etichetta: '«Su tutti. Per il re si fanno ammazzare.»',
              testo: ['Guardò dietro di me. C\'erano due che si giocavano a carte una giubba. «Per il re», disse. E se lo scrisse.',
                { se: { tratto: 'mentire' }, testo: 'Gli occhi li avevo tenuti fermi. Peccato per quei due.' }],
              effetti: [{ legame: ['borjes', -1] }] }
          ]
        },
        prossimo: 'c6_mappa'
      },

      // ----------------------------------------- c6_ep_bosco, «Tre generali»
      c6_boschi: {
        tipo: 'scelta', luogo: 'Il bosco di Lagopesole', anno: 'fine ottobre 1861', titolo: 'Tre generali',
        testo: [
          'Poi arrivò un francese, Langlois. Certe volte ho detto che stava con noi già da aprile. Diceva di essere generale pure lui, e così in quel bosco eravamo in tre.',
          '«Qua il soldato chi lo fa?», disse Coppa.',
          'Langlois portava le parole. Una sera mi chiese, da amico, perché non mi decidevo a fare questo esercito. «Perché se mettiamo ordine io non sono più niente», gli dissi. «Qui nei boschi invece faccio quello che voglio.» La mattina dopo il generale mi guardò in un altro modo.',
          'E poi c\'era il fatto del venticinque, il primo scontro coi soldati. Gli ammazzarono un maggiore, uno venuto con lui. Io ero partito per primo, poi avevo girato i cavalli. Si metteva male, gli dissi. Lui disse che si era voltato a destra e non c\'era più nessuno.',
          'Però senza di me l\'esercito non ce l\'aveva. Mi mandò a chiedere che cosa volevo.'
        ],
        opzioni: [
          { id: 'nomina', etichetta: '«La nomina di generale, scritta, con la firma del re.»',
            testo: ['La voce girò in mezza giornata. Quelli che mi davano del tu cominciarono a pensarci un momento, prima. La carta dal re non arrivò. Ma che l\'avevo chiesta lo sapevano tutti.'],
            effetti: [{ qualita: ['paura', 1] }, { legame: ['borjes', -1] }, { memoria: 'La nomina con la firma del re, che non arrivò.' }] },
          { id: 'paga', etichetta: '«La paga. Un tanto al giorno, a ogni uomo.»',
            testo: ['Ci accordammo: la paga, e che comandava lui. Ai miei glielo dissi io, in piedi su un carro, come se i soldi li avessi in tasca. Il generale fece segno di sì. In tasca non li aveva nemmeno lui.'],
            effetti: [{ flag: 'c6_si_fida' }, { legame: ['borjes', 1] }, { memoria: 'La paga promessa da sopra un carro.' }] }
        ],
        prossimo: 'c6_carte_boschi'
      },

      c6_carte_boschi: {
        tipo: 'carte', titolo: 'Perché non voleva un esercito', anno: '26–30 ottobre 1861', immagine: vignetta('carte'),
        voci: [
          { chi: 'José Borjes', fonte: 'Diario, 26–29 ottobre 1861, in Monnier, 1862', tono: 'accusatorio', etichetta: 'controverso',
            testo: ['Gli avevano annunciato mille uomini, e il 21 trova una «piccola banda» che aspetta il resto. Scrive che sotto il fuoco Crocco l\'ha lasciato solo. Che «cerca l\'oro con avidità», e che vuole il brevetto di generale, e denaro. E riporta una frase che gli ha riferito Langlois: con un\'organizzazione non sarebbe più niente, mentre «restando in questi boschi sono onnipotente».'] },
          { chi: 'Carmine Crocco', fonte: 'Autobiografia, 1903', tono: 'indulgente', etichetta: 'controverso',
            testo: ['Ammette che gli pesava lasciare il grado di generale a un altro, che chiama «un povero illuso». Accettò, scrive, perché con un uomo di guerra si potevano prendere le città, e lì «non sarebbe stato difficile arricchire col saccheggio e coi ricatti». Del combattimento del 25 ottobre, dove Borjes si vide lasciato solo, e del brevetto chiesto al re, nelle sue memorie non dice niente.'] }
        ],
        sblocca: ['c6_arch_langlois'], prossimo: 'c6_mappa'
      },

      // ------------------------------------------ c6_ep_trivigno, «Trivigno»
      c6_trivigno: {
        tipo: 'ordine_dato', luogo: 'Trivigno', anno: '3 novembre 1861', titolo: 'Davanti alle case',
        immagine: vignetta('c6_trivigno'),
        testo: [
          'Di Trivigno mi tornano prima i rumori. Le facce dopo, e non tutte.',
          'Partimmo ai primi di novembre. A Trivigno ci spararono addosso per due ore. Poi smisero.',
          '«Si entra in ordine», mi disse il generale. «Nelle case non deve entrare nessuno. Ditelo ai vostri.»',
          { se: { fatto: ['c6_lista', 'obbedito'] }, testo: 'Tirò fuori la lista mia. Così, disse, se entrava qualcuno sapeva come si chiamava.' },
          'I miei il giorno prima non avevano mangiato.',
          { se: { detto: ['c6_lista', 'verita'] }, testo: '«Finché si mangia, mi avevate detto», disse il generale. Se n\'era ricordato.' },
          { se: { detto: ['c6_lista', 'mezza'] }, testo: '«A loro ci pensate voi, mi avevate detto», disse il generale. «Pensateci.»' },
          { se: { detto: ['c6_lista', 'bugia'] }, testo: '«E questi si fanno ammazzare per il re?», disse il generale. Gli contava le bisacce vuote.' },
          { se: { flag: 'c5_spartito_giusto' }, testo: 'Sapevano che quando c\'era da dividere dividevo giusto. Aspettavano solo che ci fosse da dividere.' },
          'C\'era Ninco, che fa quella cosa che gli dici e nessun\'altra. C\'era Coppa, di San Fele: ho scritto che aveva giurato di ubriacarsi di sangue, e guardava già le porte. E c\'era Celestino: se suonava l\'adunata, almeno i soldati vecchi tornavano in piazza. Da solo, però, non lo avrebbe ascoltato nessuno.'
        ],
        persone: ['ninco_nanco', 'coppa', 'c6_celestino', 'io'],
        compiti: [
          { id: 'case', etichetta: 'stare davanti alle case', frase: 'resti davanti alle case e tieni fuori i nostri', frase_io: 'mi metto davanti alle case' },
          { id: 'cassa', etichetta: 'andare dal sindaco per i soldi', frase: 'vai dal sindaco e ti fai dare i soldi', frase_io: 'vado dal sindaco a farmi dare i soldi', solo: ['ninco_nanco', 'coppa', 'io'], unico: true },
          { id: 'strada', etichetta: 'guardare la strada', frase: 'resti fuori coi cavalli e guardi la strada', frase_io: 'resto fuori coi cavalli' },
          { id: 'tromba', etichetta: 'suonare l\'adunata', frase: 'suoni l\'adunata appena siamo in piazza', solo: ['c6_celestino'], unico: true }
        ],
        modi: [
          { id: 'nessuno', etichetta: 'senza far male a nessuno', frase: 'e nessuno si fa male' }
        ],
        repliche: {
          ninco_nanco: {
            case: '«Davanti a quali? Sono tante.»',
            cassa: '«E se dice che non ce li ha?» Ci pensa un momento. «Va bene.»',
            strada: '«Fuori?» Gli scoccia, ma va.'
          },
          coppa: {
            case: 'Ride. «Io? Davanti alle case?» E ci va.',
            cassa: '«Me li dà, me li dà.»',
            strada: 'Non risponde. Gira il cavallo.'
          },
          c6_celestino: {
            case: '«Da solo?» Si mette la tromba dietro la schiena, che non si ammacchi.',
            strada: '«E chi suona?»',
            tromba: '«Signorsì.» Si bagna già le labbra.'
          }
        },
        esiti: [
          // Carmine davanti alle case: vede
          { se: { assegna: { io: 'case' } },
            testo: [
              'Mi misi in mezzo alla strada col fucile di traverso. Arrivavano di corsa, mi vedevano e si fermavano. Uno mi disse pure scusate.',
              { se: { assegna: { c6_celestino: 'case' } }, testo: 'Celestino stava dall\'altro lato, a gambe larghe, come una sentinella.' },
              { se: { assegna: { c6_celestino: 'tromba' } }, testo: 'Dalla piazza Celestino suonava l\'adunata. Qualcuno tornò indietro.' },
              'Ma il paese aveva altre strade. Dietro la chiesa sentii buttare giù una porta, poi una seconda. Poi una donna. Se mi muovevo, entravano di qua. Se restavo, sentivo.',
              'Restai.'
            ],
            effetti: [{ legame: ['borjes', 1] }, { memoria: 'In mezzo alla strada, a Trivigno, a sentire le porte dell\'altra strada.' }] },
          // Celestino davanti alle case senza Carmine: lo picchiano i nostri
          { se: { assegna: { c6_celestino: 'case' } },
            testo: [
              'Celestino si mise davanti a una porta con le braccia aperte. Quelli che volevano entrare erano dei nostri, e lo conoscevano. Gli dissero di spostarsi, due volte. Poi gli diedero il calcio del fucile in bocca.',
              { se: uno('case', 'ninco_nanco', 'coppa'), testo: 'Gli avevo messo vicino uno più grosso, ma le strade erano due, e quello stava nell\'altra.' },
              DAL_SINDACO, COI_CAVALLI,
              'La sera lo trovai seduto su un gradino, col labbro spaccato in due. La tromba me la fece vedere: non si era ammaccata.'
            ],
            effetti: [{ flag: 'c6_labbro' }, { legame: ['c6_celestino', -1] }, { memoria: 'Celestino con le braccia aperte davanti a una porta.' }] },
          // Nessuno davanti alle case
          { se: { non: uno('case', 'ninco_nanco', 'coppa') },
            testo: [
              'Davanti alle case non ci misi nessuno. Il generale me l\'aveva detto, e io ai miei non lo dissi.',
              DAL_SINDACO, COI_CAVALLI,
              { se: { assegna: { c6_celestino: 'tromba' } }, testo: 'Celestino suonò l\'adunata finché ebbe fiato. In piazza vennero in venti.' },
              'Uscivano con le coperte piene sulle spalle. Uno portava una sedia. Mi salutavano.'
            ],
            effetti: [{ qualita: ['banda', 1] }, { legame: ['borjes', -1] }, { memoria: 'Il generale me l\'aveva detto, e io ai miei non lo dissi.' }] },
          // Qualcuno davanti alle case, il limite detto, la tromba, e una parola che conta
          { se: { tutti: [{ assegna: { c6_celestino: 'tromba' } }, LIMITE_CASE, MI_ASCOLTANO] },
            testo: [
              'Avevo detto che nessuno si doveva far male, e nella strada grande fu così.',
              { se: { assegna: { coppa: 'case' } }, testo: 'Coppa si sedette su una soglia col coltello sulle ginocchia, e da lì non passò nessuno. Mi stupii pure io.' },
              { se: { assegna: { ninco_nanco: 'case' } }, testo: 'Ninco andava su e giù e chiamava per nome chi si avvicinava troppo.' },
              'Celestino suonò l\'adunata, e i soldati vecchi tornarono in piazza. Gli altri stavano dietro la chiesa. Dissero, dopo, che la tromba non l\'avevano sentita.',
              DAL_SINDACO, COI_CAVALLI
            ],
            effetti: [{ qualita: ['testa', 1] }, { legame: ['c6_celestino', 1] }, { memoria: 'La tromba di Celestino, e quelli che dissero di non averla sentita.' }] },
          // Qualcuno davanti alle case, ma manca il limite, la tromba, o chi mi dia retta
          { testo: [
              'Davanti alle case qualcuno ce l\'avevo messo, come voleva il generale.',
              { se: { non: LIMITE_CASE }, testo: 'Che nessuno si doveva far male non l\'avevo detto. Pensavo che si capisse. No, non è vero: lo sapevo che non si capiva.' },
              { se: { non: { assegna: { c6_celestino: 'tromba' } } }, testo: 'E Celestino l\'avevo mandato fuori, con la tromba. Così non c\'era niente che li richiamasse.' },
              { se: { tutti: [{ assegna: { c6_celestino: 'tromba' } }, LIMITE_CASE] }, testo: 'Avevo detto che non si toccava nessuno, e la tromba suonava. Mi dissero di sì tutti quanti. Ma avevano fame, e di me non avevano ancora paura abbastanza.' },
              'Tennero un quarto d\'ora. Poi uno passò da un orto, un altro gli andò dietro, e chi stava di guardia si ritrovò a guardare porte già aperte.',
              DAL_SINDACO, COI_CAVALLI
            ],
            effetti: [{ legame: ['borjes', -1] }, { memoria: 'Tennero un quarto d\'ora.' }] }
        ],
        prossimo: 'c6_torna'
      },

      c6_torna: {
        tipo: 'scelta', luogo: 'Trivigno', anno: '3 novembre 1861, sera', titolo: 'Tutto a posto',
        effetti: [{ incontra: 'c6_mingo' }],
        testo: [
          'La sera veniva Mingo a riferire. Teneva i conti della roba, e mi portava da mangiare prima che lo chiedessi: quella volta caciocavallo e vino buono.',
          '«Tutto a posto», disse. «C\'è qualche morto. Gente che sparava.»',
          'Puzzava di petrolio. E mentre parlava si girava al dito un anello piccolo, da donna, che non gli passava la nocca.'
        ],
        opzioni: [
          { id: 'niente', etichetta: '«Bene.» E mi metto a mangiare',
            testo: ['Il caciocavallo era buono. Mingo aspettò un poco, casomai volessi sapere altro. Poi mi diede la buonanotte.'],
            effetti: [{ flag: 'c6_non_ho_chiesto' }, { qualita: ['cuore', -1] }, { memoria: 'L\'anello di Mingo. Non chiesi.' }] },
          { id: 'chiedo', etichetta: '«Sparavano pure le donne?»',
            testo: ['Smise di girare l\'anello. «Due», disse. «Una col marito. Avevano le piastre nascoste, e a Ninco dicevano di no.» Le piastre sono monete d\'argento.', '«E poi?» «Un vecchio.» Si guardò le mani. «L\'hanno messo in mezzo ai materassi.» Il petrolio era per quello.'],
            effetti: [{ legame: ['c6_mingo', -1] }, { memoria: '«Avevano le piastre nascoste, e dicevano di no.»' }] },
          { id: 'aspetto', se: { qualita: ['paura', '>=', 7] }, etichetta: 'Non dico niente, e lo guardo',
            testo: ['Resse poco. Si tirò via l\'anello, che non voleva venire, e lo mise accanto al caciocavallo. «Due donne», disse. «E uomini, quattro. Uno vecchio, in mezzo ai materassi.» Me lo disse senza che glielo chiedessi, e tremava.', 'Io pensai che ero diventato uno a cui si dicono le cose. L\'anello lo lasciò lì.'],
            effetti: [{ legame: ['c6_mingo', -2] }, { memoria: 'L\'anello, accanto al caciocavallo.' }] },
          { id: 'vado', etichetta: 'Mi alzo e vado a vedere',
            testo: ['Dietro la chiesa c\'era una porta per terra, e dentro un lume ancora acceso. Un uomo e una donna, vicini. Intorno avevano levato i mattoni, per cercare i soldi.', 'Più avanti, da una stanza, usciva fumo di lana. Là non entrai. Una vecchia sulla soglia mi chiese se ero un soldato. Le dissi di sì.'],
            effetti: [{ qualita: ['cuore', 1] }, { memoria: 'Una porta per terra, e il lume ancora acceso.' }] }
        ],
        prossimo: 'c6_nomi'
      },

      c6_nomi: {
        tipo: 'scelta', luogo: 'Portoferraio, il carcere', anno: 'primi anni del Novecento', titolo: 'Lei dov\'era',
        immagine: vignetta('portoferraio'),
        testo: [
          'Il signore tiene la mano aperta su una pagina, e non me la legge. «Lei che cosa vide?», dice.',
          'Il generale, quella sera, disse che la colpa era mia. Non alzò la voce. Questo qui nemmeno. Aspetta con la penna in mano, e ha la stessa faccia di quell\'altro.',
          'A Trivigno ci sono tornato tante volte, da questa branda. Certe notti sto dal sindaco, certe notti sto lontano, coi cavalli, e non so niente.'
        ],
        opzioni: [
          { id: 'visto', etichetta: '«Stavo là. Vidi.»',
            testo: [
              { se: { ordinato: ['c6_trivigno', 'io', 'strada'] }, testo: '«Prima ha detto che stava fuori, coi cavalli.» Prima, gli dico.' },
              'Petrone e la moglie. Il vecchio, nei materassi. «La moglie come si chiamava?», dice. Non lo so. Cerca nelle carte, gira due fogli. «Teresa, o Cristina», dice. «Non c\'è scritto.» Accanto ai due nomi mette un punto interrogativo piccolo.'
            ],
            effetti: [{ memoria: 'Teresa, o Cristina. Non c\'è scritto.' }] },
          { id: 'fame', etichetta: '«Senza roba non mi veniva dietro nessuno. Scrivete questo.»',
            testo: ['Lo scrive e me lo rilegge. È vero, e l\'avevo scritto pure io, quasi uguale. «Ci metto anche chi c\'era nelle case?», dice. Quello mettetecelo voi, gli dico.'] },
          { id: 'fece', etichetta: '«Non lo sapevo. Me lo dissero dopo.»',
            testo: [
              'Lui scrive *dopo*.',
              { se: { flag: 'c6_non_ho_chiesto' }, testo: 'Io penso a un anello che non passava la nocca.' },
              { se: { non: { flag: 'c6_non_ho_chiesto' } }, testo: '«Dopo quando?», dice. La sera, gli dico. Faceva scuro. Torna indietro di mezza pagina, a rileggere quello che gli ho detto prima.' },
              'Poi alza la mano dal libro. È il mio.'
            ],
            effetti: [{ qualita: ['ombra', 1] }, { memoria: '«Non lo sapevo. Me lo dissero dopo.»' }] }
        ],
        prossimo: 'c6_carte_trivigno'
      },

      c6_carte_trivigno: {
        tipo: 'carte', titolo: 'Trivigno', anno: '3 novembre 1861', immagine: vignetta('carte'),
        intro: ['I nomi il signore se li copia nel quaderno suo. Li dice piano mentre scrive. Sono sei.'],
        voci: [
          { chi: 'Gli atti del processo', fonte: 'Riportati da B. Del Zio, medico dei distaccamenti militari, 1903', tono: 'neutro', etichetta: 'documentato',
            testo: ['Sei uccisi: Domenico Antonio Sassano, Michele Petrone, Teresa Destefano, Giambattista Guarini, Cristina Brindisi, Rocco Luigi Volino.'] },
          { chi: 'Carmine Crocco', fonte: 'Autobiografia, 1903', tono: 'indulgente', etichetta: 'controverso',
            testo: ['Scrive che stava dal sindaco, e che vide. «Il paese fu posto a ferro e fuoco; vidi coi miei propri occhi cader rovinato il palazzo di certo Maggio». Petrone e la moglie furono uccisi perché non vollero dare le piastre a Ninco Nanco. Il vecchio Sassano fu bruciato tra i materassi. Il notaio, scrive, l\'ammazzò un compaesano, e la colpa la diedero a lui. Degli altri due morti non dice niente. «Le stragi e le carneficine di Trivigno segnano una triste pagina nella storia della mia vita», scrive; e che Borjes, «non ingiustamente», ne diede la colpa a lui solo.'] },
          { chi: 'Carmine Crocco, davanti ai giudici', fonte: 'Interrogatorio del 1872, in E. Cinnella, Carmine Crocco, cap. VI', tono: 'indulgente', etichetta: 'controverso',
            testo: ['Trent\'anni prima del libro aveva detto che a Trivigno non era nemmeno entrato, e che l\'ordine di saccheggiare non l\'aveva dato né lui né Borjes.'] },
          { chi: 'José Borjes', fonte: 'Diario, novembre 1861, in Monnier, 1862', tono: 'accusatorio', etichetta: 'documentato',
            testo: ['Fa tre nomi, Crocco, Langlois e Serravalle: le violenze più grandi, scrive, le hanno commesse loro, e hanno taglieggiato i signori nascosti in casa del sindaco. Duecentottanta ducati.'] },
          { chi: 'Questa partita', tono: 'neutro', etichetta: 'inventato',
            testo: [
              { se: { ordinato: ['c6_trivigno', 'io', 'case'] }, testo: 'Il vecchio si è messo nella strada accanto, a sentire.' },
              { se: { ordinato: ['c6_trivigno', 'io', 'cassa'] }, testo: 'Il vecchio si è messo dal sindaco, a contare i ducati.' },
              { se: { ordinato: ['c6_trivigno', 'io', 'strada'] }, testo: 'Il vecchio si è messo fuori dal paese, con i cavalli.' },
              { se: { scelto: ['c6_nomi', 'visto'] }, testo: 'Al signore ha detto di aver visto, e su questo il suo libro è d\'accordo.' },
              { se: { scelto: ['c6_nomi', 'fame'] }, testo: 'Al signore ha detto perché, e non che cosa vide.' },
              { se: { scelto: ['c6_nomi', 'fece'] }, testo: 'Al signore ha detto che non sapeva. Ai giudici aveva detto qualcosa di simile. Il suo libro dice il contrario.' }
            ] }
        ],
        sblocca: ['c6_arch_trivigno', 'c6_arch_coppa', 'c6_arch_langlois'], prossimo: 'c6_mappa'
      },

      // ---------------------------------- c6_ep_marcia, «Un paese al giorno»
      c6_marcia: {
        tipo: 'scelta', luogo: 'Da Calciano a Craco', anno: '5–8 novembre 1861', titolo: 'Un paese al giorno',
        testo: [
          'I paesi mi si confondono. Mi ricordo i muli, che ogni sera erano più carichi.',
          'Il cinque, Calciano. Lì non si guardò chi stava col re e chi con i piemontesi: si prese a tutti. Ammazzarono una donna. E contadini, tre o quattro. A Garaguso il curato ci venne incontro col Cristo in mano, e non si toccò niente.',
          'A Salandra si erano chiusi nel castello. Garibaldini e piemontesi, scrive il generale. Io ho scritto guardia mobile e guardia nazionale, gente di qua. Dodici morti, e poi il paese, tutta la notte. Serravalle, che mi aveva convinto lui a mettermi col generale, si prese una palla e il giorno dopo morì.',
          'Il generale si affiancò col cavallo. «Per chi combattete, voi?», mi chiese. «Quella che avete sul mulo è roba di gente del re.»'
        ],
        opzioni: [
          { id: 're', etichetta: '«Per Francesco II.»',
            testo: ['«Allora ridategliela», disse, e indicò il mulo. Non gliela ridiedi. Fino a Craco non mi parlò più.'],
            effetti: [{ legame: ['borjes', -1] }] },
          { id: 'loro', etichetta: '«Per questi qua dietro. Il re non l\'hanno mai visto.»',
            testo: ['Si voltò a guardarli. Uno aveva ai piedi due scarpe diverse. «Nemmeno io l\'ho visto molto», disse.', 'Coppa, che stava dietro, aveva sentito. Quella sera si mise a dormire vicino a me.'],
            effetti: [{ flag: 'c6_si_fida' }, { legame: ['borjes', 1] }, { legame: ['coppa', 1] }, { memoria: '«Il re non l\'hanno mai visto.»' }] }
        ],
        prossimo: 'c6_carte_craco'
      },

      c6_carte_craco: {
        tipo: 'carte', titolo: 'Lo stesso giorno, due quaderni', anno: '8 novembre 1861', immagine: vignetta('carte'),
        intro: ['«Su Craco si fermi», dice il signore. La processione me la ricordo bene, gli dico. «E il fucilato?» Bisogna vedere chi era.'],
        voci: [
          { chi: 'Carmine Crocco', fonte: 'Autobiografia, 1903', tono: 'indulgente', etichetta: 'controverso',
            testo: ['Scrive che a Craco, dove la gente gli venne incontro in processione, «clemenza fu accordata», e che ci furono solo «piccoli disordini difficili da evitarsi». Del prigioniero di Salandra, nelle sue memorie, tace.'] },
          { chi: 'Giacomo Racioppi', fonte: 'Storia dei moti di Basilicata, 1867, p. 264', tono: 'accusatorio', etichetta: 'controverso',
            testo: ['A Salandra, scrive, tra i prigionieri c\'era un giovane liberale, Celerino Spaziante: fu da Crocco «nefariamente pria abbruciato che spento».'] },
          { chi: 'Carmine Pinto, storico', fonte: 'Il brigante e il generale, 2022, «L\'esercito dei briganti»', tono: 'neutro', etichetta: 'controverso',
            testo: ['Per quei giorni un nome lo fa: Celeste Speziale, avvocato, che aveva guidato la resistenza. In quale paese, non lo dice. Dopo, scrive, a Craco arrivarono i soldati e la guardia nazionale, e fucilarono chi stava coi briganti.'] },
          { chi: 'José Borjes', fonte: 'Diario, 8 novembre 1861, in Monnier, 1862', tono: 'accusatorio', etichetta: 'controverso',
            testo: ['Scrive che quel giorno, prima della partenza, Crocco fece fucilare un uomo, e che a Craco, dove la gente era venuta loro incontro, «avvennero non pochi disordini». Il nome del fucilato, come lo stampa Monnier, è don Pian Spazziano: così com\'è, un nome improbabile. Il fatto avvenne in una sala, a Salandra, non a Craco. Tre libri, tre nomi: l\'uomo dev\'essere uno solo.'] }
        ],
        sblocca: ['c6_arch_marcia'], prossimo: 'c6_mappa'
      },

      // ------------------------------------------ c6_ep_acinello, «Acinello»
      c6_acinello: {
        tipo: 'scelta', luogo: 'Acinello, vicino a Stigliano', anno: '10 novembre 1861', titolo: 'Il capitano',
        immagine: vignetta('c6_acinello'),
        testo: [
          'Questa me la racconto spesso, la notte. Non si è sbiadita per niente, e forse è un brutto segno.',
          'Ad Acinello trovammo i soldati. Il generale stava in piedi allo scoperto e spostava gli uomini con un braccio, voi di qua, voi di là, senza gridare. E quelli andavano. I miei! Soldati veri, in campo aperto, e vincemmo noi.',
          'C\'era un loro capitano, Pelizza, di Parma. Ventinove anni. Rimase lì, e gli tagliarono la testa. In una pagina ho scritto che lo prese alla fronte uno dei miei. Sei pagine dopo, che fu un ragazzo di sedici anni, al cuore.',
          'Il signore scrive in fretta. «Quanti eravate?», dice.'
        ],
        opzioni: [
          { id: 'meno', etichetta: '«Quattro gatti. Loro il doppio. Scrivetelo grande.»',
            testo: ['Lo scrive grande. Mi fa vedere la pagina, e sta proprio bene. Poi, sotto, in piccolo, mette due numeri.'],
            effetti: [{ qualita: ['ombra', 1] }, { memoria: 'Acinello, scritto grande.' }] },
          { id: 'piu', etichetta: '«Più di mille. E loro erano due compagnie magre.»',
            testo: ['Alza la testa. «Allora non fu una gran vittoria.» Vincemmo, gli dico. E il capitano restò lì con quelli che non erano scappati.'],
            effetti: [{ memoria: 'Eravamo più di mille, e loro due compagnie.' }] }
        ],
        prossimo: 'c6_carte_acinello'
      },

      c6_carte_acinello: {
        tipo: 'carte', titolo: 'Chi era di più', anno: '10 novembre 1861', immagine: vignetta('carte'),
        voci: [
          { chi: 'José Borjes', fonte: 'Diario, 10 novembre 1861, in Monnier, 1862', tono: 'neutro', etichetta: 'controverso',
            testo: ['Conta cinque o seicento nemici, e dei suoi scrive che «non supera i 400 uomini». Gli ordini, nel suo racconto, li dà tutti lui: Crocco non lo nomina.'] },
          { chi: 'Carmine Crocco', fonte: 'Autobiografia, 1903', tono: 'accusatorio', etichetta: 'controverso',
            testo: ['Conta al contrario: «due magre compagnie» di soldati contro «oltre mille di noi». Poche pagine dopo i suoi sono «quasi duemila armati». E il piano, scrive, lo decise lui coi capi: Borjes compare solo a battaglia finita, a salvare il corpo del capitano. Fuggì la guardia mobile; i soldati, morto il capitano, si aprirono la strada con le baionette. Ammette che Coppa, Ninco Nanco e Caruso qualche volta infierirono sui feriti e sui cadaveri.'] },
          { chi: 'Ettore Cinnella, storico', fonte: 'Carmine Crocco. Un brigante nella grande storia, cap. VI', tono: 'neutro', etichetta: 'controverso',
            testo: ['Sta con Crocco, almeno sui numeri: i briganti erano molti di più, e contò soprattutto questo. Il generale, scrive, si prese il merito, e Crocco nel libro della sua parte non dice niente.'] },
          { chi: 'Questa partita', tono: 'neutro', etichetta: 'inventato',
            testo: [
              { se: { scelto: ['c6_acinello', 'meno'] }, testo: 'Il vecchio ha detto che i nemici erano il doppio. Nel suo libro aveva scritto l\'opposto.' },
              { se: { scelto: ['c6_acinello', 'piu'] }, testo: 'Il vecchio ha dato gli stessi numeri del suo libro.' }
            ] }
        ],
        sblocca: ['c6_arch_pelizza'], prossimo: 'c6_due'
      },

      c6_due: {
        tipo: 'ordine_ricevuto', da: 'borjes', luogo: 'Stigliano', anno: '10 novembre 1861, sera', titolo: 'Due nomi',
        testo: [
          'La sera entrammo a Stigliano. Aprimmo il carcere, e poi i miei cominciarono ad aprire il resto. Il generale mi mandò a chiamare in una casa sulla piazza.',
          'Sulle scale c\'era seduto Mingo, con due candelieri d\'argento in un sacco. Mi fece l\'occhiolino. Mezza roba di quel sacco era mia, si capisce.',
          'Il generale aveva ancora la polvere in faccia. «Oggi si sono battuti bene», disse. «Se stanotte li lascio fare, domani non ne ritrovo la metà.»'
        ],
        ordine: 'Voglio due uomini, di quelli che stanno rubando. Li fucilo davanti a tutti. I nomi me li date voi, entro un\'ora.',
        esecuzioni: [
          { id: 'mingo', fatto: 'obbedito', etichetta: 'Gli do i due che ho visto io. Uno è Mingo',
            testo: ['Uno era un uomo che conoscevo appena. L\'altro era Mingo. Quando lo presero credeva che scherzassi. Poi capì, e mi disse in fretta dove aveva messo i soldi miei, che non andassero persi.', 'Li fucilarono al buio, con le torce. I miei guardavano me, non loro.'],
            effetti: [{ flag: 'c6_mingo_morto' }, { flag: 'c6_si_fida' }, { qualita: ['banda', -1] }, { legame: ['borjes', 1] }, { memoria: 'Mingo che mi dice dove stanno i soldi miei.' }] },
          { id: 'sorte', fatto: 'a_modo_tuo', etichetta: 'Li faccio tirare a sorte: stanno rubando tutti',
            testo: ['Misi delle fave in un cappello, due nere. Come per la leva. Chi aveva un sacco in mano doveva pescare.', 'Una nera toccò a un ragazzo che piangeva già prima. L\'altra a uno coi baffi bianchi, che si era preso un paio di scarpe. Mingo pescò bianca, e si fece il segno della croce col sacco in spalla.', 'Li fucilarono al buio, con le torce.'],
            effetti: [{ qualita: ['banda', -1] }, { memoria: 'Le fave nel cappello, due nere.' }] },
          { id: 'morti', fatto: 'a_modo_tuo', se: { qualita: ['testa', '>=', 7] }, etichetta: 'Gli scrivo i nomi di due che sono già morti ad Acinello',
            testo: ['Lesse il foglio due volte. «Questi li ho fatti seppellire io, oggi», disse. Lo piegò, lo mise nel quaderno, e non si arrabbiò. Mi guardò come si guarda uno che gioca bene a carte.', 'Poi scese lui, con gli spagnoli, e ne prese due vivi. Ma ci aveva messo mezz\'ora, e in mezz\'ora quelli svelti avevano già chiuso i sacchi. Fucilarono due che non erano svelti.'],
            effetti: [{ flag: 'c6_si_fida' }, { legame: ['borjes', 1] }, { memoria: 'Due nomi di morti, su un foglio.' }] },
          { id: 'rifiuto', fatto: 'disobbedito', etichetta: '«I miei non ve li do»',
            testo: ['Non discusse. Scese lui, con gli spagnoli, e prese i primi due che trovò con la roba in mano. Erano due soldati vecchi, di quelli che la mattina si mettevano in fila. Li fucilarono al buio, con le torce. Mingo era sparito in una stalla.', 'I miei seppero che avevo detto di no. Degli altri due non chiese nessuno.'],
            effetti: [{ qualita: ['banda', 1] }, { legame: ['borjes', -1] }, { legame: ['coppa', 1] }, { memoria: 'Presero due di quelli che si mettevano in fila.' }] }
        ],
        prossimo: 'c6_mappa'
      },

      // ---------------------------------------------- c6_ep_mele, «Due mele»
      c6_stigliano: {
        tipo: 'scelta', luogo: 'Stigliano', anno: '10 novembre 1861, notte', titolo: 'Che scrivete',
        immagine: vignetta('c6_stigliano'),
        testo: [
          'Quella notte chiudevo gli occhi e c\'era il capitano Pelizza in piedi, con la testa al suo posto. Viene pure qua, ogni tanto. Non dice niente.',
          { se: { flag: 'c6_mingo_morto' }, testo: 'La cena me l\'aveva portata uno che non conoscevo: pane, caciocavallo, due mele. Mingo non c\'era più.' },
          { se: { non: { flag: 'c6_mingo_morto' } }, testo: 'La cena me l\'aveva portata Mingo, che non smetteva di parlare: pane, caciocavallo, due mele.' },
          'Il generale aveva la luce accesa. Entrai e gli misi le due mele sul tavolo.',
          '«Non dormite?», disse. «E voi?» «Io scrivo.»',
          'Mi spiegò che si tornava verso nord, a Potenza. Con Potenza in mano il re aveva una città vera, e a Roma e a Parigi se ne sarebbero accorti. «Ditemi voi se ci arriviamo», disse.'
        ],
        opzioni: [
          { id: 'verita', etichetta: '«Ci arriviamo. Ma questi vengono per la roba, e io non li tengo.»',
            testo: ['Restò con la penna per aria. «Me lo dovevate dire al bosco.»', '«Al bosco volevo ancora fare il generale.»', 'Si mise a ridere. L\'ho visto ridere quella volta e basta. Poi si mangiò una mela, e l\'altra la spinse dalla parte mia.'],
            effetti: [{ flag: 'c6_avvertito' }, { legame: ['borjes', 1] }, { memoria: 'Una mela per uno, a Stigliano.' }] },
          { id: 'leggi', etichetta: '«Prima ditemi che avete scritto di me.»',
            testo: ['Girò il quaderno. Non era italiano. Cercai il nome mio e lo trovai: quattro volte in una pagina. «E che dice?»', '«Quello che fate», disse. E se lo riprese. Le mele restarono sul tavolo.'],
            effetti: [{ legame: ['borjes', -1] }, { memoria: 'Il nome mio, quattro volte in una pagina.' }] }
        ],
        prossimo: 'c6_mappa'
      },

      // ---------------------------------- c6_ep_potenza, «I lumi di Potenza»
      c6_potenza: {
        tipo: 'ordine_dato', luogo: 'Sotto Vaglio, davanti a Potenza', anno: '16 novembre 1861', titolo: 'Per il pane',
        immagine: vignetta('c6_potenza'),
        testo: [
          'Il sedici prendemmo Vaglio. Un palazzo bruciato, e sette morti, tutta gente che stava con l\'Italia. Due erano un padre e la figlia.',
          'Di là c\'era Potenza, il capoluogo. La notte vedevamo i lumi. Dentro stava il comitato di Potenza, quelli che erano per il re e non lo dicevano in giro: dovevano farci un segno, e aprire.',
          '«Stanotte non si allontana nessuno», mi disse il generale. E si stese vestito.',
          'Ma gli uomini non mangiavano dalla mattina. E avevano i muli carichi, la roba di due settimane. A stare fermi là cominciavano a pensare a casa.',
          'Chiamai Ninco e Caruso dietro una siepe. Caruso prima faceva il guardiano di campagna: di notte, per i campi, era il meglio che avevo. A Ninco, invece, il generale dava ancora retta.'
        ],
        persone: ['ninco_nanco', 'caruso', 'io'],
        compiti: [
          { id: 'segno', etichetta: 'andare sotto Potenza a vedere', frase: 'vai sotto Potenza e vedi se ci fanno segno', frase_io: 'vado sotto Potenza a vedere se ci fanno segno', unico: true },
          { id: 'pane', etichetta: 'cercare il pane', frase: 'vai per le masserie a cercare il pane', frase_io: 'vado per le masserie a cercare il pane', unico: true },
          { id: 'roba', etichetta: 'mettere al sicuro la roba', frase: 'prendi i muli e porti la roba nel bosco', frase_io: 'prendo i muli e porto la roba nel bosco', unico: true },
          { id: 'generale', etichetta: 'restare col generale', frase: 'resti col generale', solo: ['ninco_nanco', 'caruso'], unico: true }
        ],
        repliche: {
          ninco_nanco: {
            segno: '«E se il segno non lo fanno?»',
            pane: '«A quest\'ora? Il pane se lo tengono sotto il letto.»',
            roba: '«Pure la mia?» Ride. «Prima la mia.»',
            generale: '«Quello non dorme. Mi guarda e scrive.»'
          },
          caruso: {
            segno: 'Si leva gli speroni e se li mette in tasca.',
            pane: '«So io dove.» E non dice dove.',
            roba: '«I muli fanno rumore. Ci vuole tempo.»',
            generale: '«E che gli racconto?»'
          }
        },
        esiti: [
          // Carmine sotto Potenza
          { se: { assegna: { io: 'segno' } },
            testo: [
              'Andai a piedi, da solo, fino alle prime vigne. Aspettai il segno. Sentii un cane, e poi il cambio della guardia, fatto bene, coi passi giusti. Quelli non erano signori del comitato. Erano soldati.',
              'Se ci avevano traditi, o se il comitato erano quattro amici che si scrivevano biglietti, da una vigna non si capiva.',
              { se: { non: uno('pane', 'ninco_nanco', 'caruso') }, testo: 'Al campo non aveva mangiato nessuno, perché al pane non ci avevo pensato.' },
              { se: { non: uno('roba', 'ninco_nanco', 'caruso') }, testo: 'E i muli erano di meno. Chi si porta via la roba di solito non torna.' }
            ],
            effetti: [{ qualita: ['testa', 1] }, { memoria: 'I lumi di Potenza, da una vigna.' }] },
          // Carmine coi muli, e nessuno accanto al generale
          { se: { tutti: [{ assegna: { io: 'roba' } }, { non: uno('generale', 'ninco_nanco', 'caruso') }] },
            testo: [
              MULI, AL_BUIO,
              'Col generale non ci avevo lasciato nessuno. Mi raccontarono che si alzò alle due, chiamò me, chiamò Ninco, e poi girò il campo con una torcia, a contare quelli che dormivano. Fece presto.'
            ],
            effetti: [{ legame: ['borjes', -2] }, { memoria: 'Il generale con la torcia, che cerca me.' }] },
          // Carmine coi muli, qualcuno accanto al generale
          { se: { assegna: { io: 'roba' } },
            testo: [
              MULI, AL_BUIO,
              'Al generale dissero che ero andato per il pane. Quando tornai mi guardò le bisacce, vuote, e non disse niente.'
            ],
            effetti: [{ legame: ['borjes', -1] }, { memoria: 'I muli con gli stracci sotto i ferri.' }] },
          // Carmine per il pane, la roba affidata a un altro: quanta ne resta dipende da chi mi segue
          { se: { tutti: [{ assegna: { io: 'pane' } }, uno('roba', 'ninco_nanco', 'caruso'), { qualita: ['banda', '<=', 2] }] },
            testo: [
              'Bussai a sette masserie. In due mi aprirono. Tornai con due sacchi di pane duro e lo dividemmo, mezzo a testa.',
              'La roba era già nel bosco. Era tutta, mi dissero. Mancavano tre muli, e quelli che li portavano. «Saranno indietro», disse uno. Non erano indietro.'
            ],
            effetti: [{ qualita: ['banda', -1] }, { memoria: 'Tre muli che dovevano essere indietro.' }] },
          { se: { tutti: [{ assegna: { io: 'pane' } }, uno('roba', 'ninco_nanco', 'caruso')] },
            testo: [
              'Bussai a sette masserie. In due mi aprirono. Tornai con due sacchi di pane duro e lo dividemmo, mezzo a testa.',
              'La roba era già nel bosco, e c\'era tutta. I miei non se n\'erano andati. Se ne andavano gli altri, a gruppi, e a quelli io la faccia non la conoscevo.'
            ],
            effetti: [{ legame: ['ninco_nanco', 1] }, { memoria: 'Due sacchi di pane duro, e la roba c\'era tutta.' }] },
          // Carmine per il pane, la roba lasciata al campo
          { testo: [
              'Bussai a sette masserie. In due mi aprirono. Tornai con due sacchi di pane duro, ed era troppo.',
              'La roba era rimasta al campo, e ognuno aveva pensato alla sua. Se n\'erano andati a gruppi, coi muli, verso i paesi loro. Il pane lo diedi due volte agli stessi.'
            ],
            effetti: [{ qualita: ['testa', -1] }, { memoria: 'Due sacchi di pane, ed era troppo.' }] }
        ],
        prossimo: 'c6_dove'
      },

      c6_dove: {
        tipo: 'scelta', luogo: 'Vicino a Pietragalla', anno: '18 novembre 1861', titolo: '«Dov\'eravate?»',
        testo: [
          { se: { uno: [{ ordinato: ['c6_potenza', 'ninco_nanco', 'segno'] }, { ordinato: ['c6_potenza', 'caruso', 'segno'] }] }, testo: 'Quello che avevo mandato sotto Potenza era tornato all\'alba. «Soldati», disse. «Il segno non l\'ha fatto nessuno. Ci hanno venduti.» Chi gliel\'aveva detto non lo sapeva nemmeno lui.' },
          'Potenza non l\'attaccammo. Andammo a Pietragalla, lì vicino, e la prendemmo quasi tutta. Il castello no: da lassù ci buttarono l\'olio bollente.',
          'Il diciotto il generale contò gli uomini e ne trovò la metà. Venne da me a piedi, col quaderno chiuso in mano.',
          '«L\'altra notte vi ho cercato. Dov\'eravate, voglio sentirlo da voi.»'
        ],
        opzioni: [
          { id: 'roba', se: { ordinato: ['c6_potenza', 'io', 'roba'] }, etichetta: '«A mettere al sicuro la roba.»',
            testo: ['«Bene», disse. «La roba adesso sta al sicuro.» Guardò il prato, dove si vedeva ancora la paglia di quelli che erano andati via.'],
            effetti: [{ legame: ['borjes', 1] }] },
          { id: 'segno', se: { ordinato: ['c6_potenza', 'io', 'segno'] }, etichetta: '«Sotto Potenza, a vedere coi miei occhi.»',
            testo: ['Gli dissi dei soldati, e del segno che non era venuto. «E perché ci siete andato voi?»', 'Avevo la risposta e non gliela diedi. Volevo saperlo prima di lui.'],
            effetti: [{ legame: ['borjes', 1] }] },
          { id: 'pane', se: { ordinato: ['c6_potenza', 'io', 'pane'] }, etichetta: '«Per il pane. Eccolo.»',
            testo: ['Gliene misi uno in mano. Lo girò, lo guardò sotto. «Per il pane», disse, come se fosse una scusa.', 'Con lui ero arrivato al punto che non mi serviva nemmeno dire la verità.'],
            effetti: [{ memoria: 'Aveva il pane in mano, e non mi credeva.' }] },
          { id: 'scusa', se: { non: { ordinato: ['c6_potenza', 'io', 'pane'] } }, etichetta: '«Per cercare del pane.»',
            testo: ['«E l\'avete trovato?» «No.»', '«No», disse lui. Andò a sedersi su un sasso e lo scrisse. I miei avevano sentito, e uno rise. Di me.'],
            effetti: [{ qualita: ['paura', -1] }, { legame: ['borjes', -1] }] },
          { id: 'conto', etichetta: '«A voi non devo dare conto.»',
            testo: ['«No», disse. «Ma a loro sì.» I suoi spagnoli erano in piedi vicino ai cavalli, già pronti. Poi andò a contare un\'altra volta, casomai avesse sbagliato.'],
            effetti: [{ flag: 'c6_rotto' }, { legame: ['borjes', -1] }, { legame: ['coppa', 1] }] }
        ],
        prossimo: 'c6_carte_potenza'
      },

      c6_carte_potenza: {
        tipo: 'carte', titolo: 'Perché non prendemmo Potenza', anno: '16–18 novembre 1861', immagine: vignetta('carte'),
        voci: [
          { chi: 'Carmine Crocco', fonte: 'Autobiografia, 1903', tono: 'indulgente', etichetta: 'controverso',
            testo: ['Dà la colpa al comitato segreto, che li avrebbe traditi. Che si fosse allontanato dalla colonna, come scrive Borjes, non lo dice. «Con mio dolore dovetti abbandonare l\'impresa di soggiogare Potenza e tornarmene con la coda fra le gambe come cane scornato.»'] },
          { chi: 'José Borjes', fonte: 'Diario, 16–18 novembre 1861, in Monnier, 1862', tono: 'accusatorio', etichetta: 'controverso',
            testo: ['Scrive che Crocco era sparito, a cercare pane diceva, ma secondo lui a mettere in salvo il bottino. Il 18 gli manca metà della forza, e teme un tradimento.'] },
          { chi: 'Carmine Pinto, storico', fonte: 'Il brigante e il generale, 2022, «L\'esercito dei briganti»', tono: 'neutro', etichetta: 'controverso',
            testo: ['La città si era barricata, e una colonna di volontari e di soldati la copriva. Tre settimane dopo quattro uomini di Crocco, in carcere da aprile, furono presi di notte e uccisi. Crocco ci vide la mano del comitato.'] },
          { chi: 'Questa partita', tono: 'neutro', etichetta: 'inventato',
            testo: [
              { se: { ordinato: ['c6_potenza', 'io', 'roba'] }, testo: 'Quella notte Carmine portava i muli nel bosco. Su questo il generale ha ragione.' },
              { se: { ordinato: ['c6_potenza', 'io', 'segno'] }, testo: 'Quella notte Carmine guardava i lumi della città. Nessuna fonte lo racconta.' },
              { se: { ordinato: ['c6_potenza', 'io', 'pane'] }, testo: 'Quella notte Carmine cercava davvero il pane. Il generale ha scritto altro.' }
            ] }
        ],
        sblocca: ['c6_arch_potenza'], prossimo: 'c6_mappa'
      },

      // ---------------------- c6_ep_nebbia, «Nebbia» (se la banda gli scappa)
      c6_avigliano: {
        tipo: 'scelta', luogo: 'Avigliano', anno: '19 novembre 1861, sera', titolo: 'Nebbia',
        testo: [
          AVIGLIANO,
          'A venti passi da me il generale stava fermo a cavallo, di spalle. Accanto a me uno dei miei aveva appoggiato il fucile su un muretto. Guardai dove puntava. Non puntava su Avigliano.',
          '«Con questa nebbia», disse piano, «chi se ne accorge.» A me non aveva chiesto niente.'
        ],
        opzioni: [
          { id: 'chiamo', etichetta: '«Generale! Venite via da lì!»',
            testo: ['Voltò il cavallo e venne al passo. Vide me, vide il muretto e il fucile sopra. Si toccò il cappello, a me, e passò avanti.'],
            effetti: [{ qualita: ['cuore', 1] }, { legame: ['borjes', 1] }, { memoria: 'Lo chiamai, e si toccò il cappello.' }] },
          { id: 'zitto', etichetta: 'Mi giro dall\'altra parte',
            testo: ['Aspettai il colpo e non venne. La polvere era bagnata, o quello ci aveva ripensato. Quando mi voltai il generale stava ancora lì, e guardava me.'],
            effetti: [{ flag: 'c6_rotto' }, { legame: ['borjes', -2] }, { memoria: 'Mi girai dall\'altra parte, ad aspettare un colpo.' }] }
        ],
        prossimo: 'c6_mappa'
      },

      // ------------- c6_ep_parola, «Una parola mia» (se la banda è tutta sua)
      c6_parola: {
        tipo: 'scelta', luogo: 'Avigliano', anno: '19 novembre 1861, sera', titolo: 'Una parola mia',
        testo: [
          AVIGLIANO,
          'Vennero in quattro, col cappello in mano. Il generale stava a venti passi, di spalle. «Con questa nebbia», disse uno, «un colpo può venire da qualunque parte. Voi dite una parola, e noi lo facciamo. Se non la dite, non lo facciamo.»',
          'Aspettavano. Nessuno aveva mai aspettato una parola mia in quel modo, nemmeno per mangiare.'
        ],
        opzioni: [
          { id: 'no', etichetta: '«Chi lo tocca se la vede con me.»',
            testo: ['Si rimisero il cappello. Uno disse che allora avevo cambiato idea sullo spagnolo. No, gli dissi. L\'idea era quella di prima.'],
            effetti: [{ qualita: ['cuore', 1] }, { legame: ['borjes', 1] }, { memoria: 'Quattro col cappello in mano, e io che dissi di no.' }] },
          { id: 'zitto', etichetta: 'Non dico né sì né no',
            testo: ['Restarono lì, sotto l\'acqua, a guardarmi la bocca. Poi se ne andarono uno per volta. Il generale si era voltato, e aveva visto quattro uomini col cappello in mano e me zitto. Non era uno stupido.'],
            effetti: [{ flag: 'c6_rotto' }, { qualita: ['banda', -1] }, { legame: ['borjes', -2] }, { memoria: 'Mi guardavano la bocca, e io zitto.' }] }
        ],
        prossimo: 'c6_mappa'
      },

      // ---------------------------------------- c6_ep_monticchio, «I fucili»
      c6_conto: {
        tipo: 'narrazione', luogo: 'Da Avigliano a Pescopagano', anno: '19–27 novembre 1861', titolo: 'Il conto',
        testo: [
          'Avigliano non la prendemmo. Il venti gli ufficiali si riunirono, e il comando se lo prese Langlois, il francese. Io non c\'ero, me lo raccontarono. Lo spagnolo si mise in fondo alla colonna. E la sera scriveva.',
          'Il ventidue, Bella. Undici morti e ottantatré case. Il ventitré, quaranta uomini di Balvano, quaranta, ci fecero scappare tutti, pure me, al galoppo.',
          'Il ventiquattro, Ricigliano. Ci vennero incontro i preti, con la musica. E poi. Il signore aspetta. Leggete voi, gli dico. Legge: «I disordini più inauditi». «E i particolari?», gli chiedo. «Non li ha voluti mettere.» Nemmeno io.',
          'Il ventisei, Pescopagano. Lì morirono i nostri. La mattina dopo c\'era da suonare l\'adunata, per chi era rimasto indietro.',
          { se: { flag: 'c6_labbro' }, testo: 'Celestino, col labbro ricucito storto, la tromba se la mise in bocca lo stesso. Gli feci segno di no.' },
          { se: { non: { flag: 'c6_labbro' } }, testo: 'Celestino aveva già la tromba in bocca. Gli feci segno di no.' },
          'Venticinque, dice il diario. O quaranta. Io arrivo a Bella e poi perdo il filo.'
        ],
        effetti: [{ memoria: 'Celestino con la tromba in bocca, e io che faccio segno di no.' }],
        prossimo: 'c6_monticchio'
      },

      c6_monticchio: {
        tipo: 'ordine_dato', luogo: 'Il bosco di Monticchio', anno: '28 novembre 1861', titolo: 'I fucili',
        immagine: vignetta('c6_monticchio'),
        testo: [
          'A Monticchio io avevo già deciso. In tanti ci vedevano da lontano e ci ammazzavano. In quattro gatti, nel bosco, non ci trovava nessuno.',
          'I capi si ripresero ognuno la gente sua. Restavano gli altri, i soldati del re, gli sbandati. Pane per loro non ce n\'era. E i fucili buoni li avevano loro.',
          'Si erano messi in riga da soli, senza che nessuno glielo dicesse. Celestino stava per primo.',
          'Il generale guardava da sotto un albero.',
          'Vicino a me c\'erano Ninco, che con quei ragazzi ci aveva diviso il pane, e Coppa, che voleva fare presto.'
        ],
        persone: ['ninco_nanco', 'coppa', 'io'],
        compiti: [
          { id: 'fucili', etichetta: 'levare i fucili', frase: 'passi davanti alla fila e ti fai dare i fucili', frase_io: 'passo davanti alla fila e mi faccio dare i fucili', unico: true },
          { id: 'dire', etichetta: 'dirgli che è finita', frase: 'gli dici che è finita e che tornino a casa', frase_io: 'gli dico che è finita e che tornino a casa', unico: true },
          { id: 'pane', etichetta: 'dare il pane', frase: 'gli dai quel poco pane che c\'è', frase_io: 'gli do quel poco pane che c\'è', unico: true },
          { id: 'fuoco', etichetta: 'restare al fuoco', frase: 'resti qua al fuoco', frase_io: 'resto qua al fuoco' }
        ],
        modi: [
          { id: 'mani', etichetta: 'senza alzare le mani', frase: 'e le mani te le tieni a posto' }
        ],
        obbligatori: ['fucili'],
        repliche: {
          ninco_nanco: {
            fucili: '«Pure a quelli che hanno combattuto?»',
            dire: '«Io? E che gli dico?»',
            pane: 'Guarda nel sacco. «Non basta.»',
            fuoco: '«Meglio», dice. E si siede di spalle.'
          },
          coppa: {
            fucili: 'È già in piedi.',
            dire: '«Faccio presto.»',
            pane: '«Il pane? A quelli?»',
            fuoco: 'Butta un ramo sul fuoco, poi un altro.'
          }
        },
        esiti: [
          // Carmine leva i fucili
          { se: { assegna: { io: 'fucili' } },
            testo: [
              NIENTE_DETTO,
              'Passai io, uno per uno. Il primo me lo diede, il secondo pure. Il sesto lo tenne stretto. «Generale, questo è mio», disse. Allora vennero avanti gli altri e cominciarono coi calci. Io ero in mezzo.',
              PIANGEVANO,
              'Celestino il fucile non l\'aveva. Mi diede la tromba. «Questa pure?», disse. Me la trovai in mano.'
            ],
            effetti: [{ flag: 'c6_tromba_mia' }, { memoria: '«Questa pure?», disse Celestino. E mi diede la tromba.' }] },
          // Coppa, con un limite
          { se: { tutti: [{ assegna: { coppa: 'fucili' } }, { modo: { coppa: 'mani' } }] },
            testo: [
              NIENTE_DETTO, PAGA,
              'Coppa le mani le tenne a posto. Si metteva davanti a uno, vicino, e aspettava. Quasi tutti glielo davano. Verso la fine un ragazzo tirò indietro il fucile, e lì le mani le alzarono gli altri, che Coppa non aveva bisogno di chiamare.',
              AL_PANE, AL_FUOCO, PIANGEVANO,
              'La tromba di Celestino finì in terra, e qualcuno ci passò sopra.'
            ],
            effetti: [{ legame: ['coppa', 1] }, { memoria: 'Una tromba per terra, a Monticchio.' }] },
          // Coppa, senza limite
          { se: { assegna: { coppa: 'fucili' } },
            testo: [
              NIENTE_DETTO, PAGA,
              'Coppa non chiedeva. Strappava. Chi teneva stretto si prendeva una botta e lo lasciava.',
              'Lo sapevo che faceva così, e l\'avevo mandato.',
              AL_PANE, AL_FUOCO, PIANGEVANO,
              'Celestino teneva la tromba con tutte e due le mani: gli costò un dente.'
            ],
            effetti: [{ qualita: ['cuore', -1] }, { legame: ['c6_celestino', -2] }, { memoria: 'Coppa che strappa i fucili, e io che l\'avevo mandato.' }] },
          // Ninco, con un limite
          { se: { modo: { ninco_nanco: 'mani' } },
            testo: [
              NIENTE_DETTO, PAGA,
              'Ninco li chiamava per nome. «Dai qua», diceva, «che ti pesa.» Metà glielo diedero così. L\'altra metà no, e allora si fecero avanti gli uomini degli altri capi, e a quelli io non avevo detto niente. Furono botte.',
              AL_PANE, AL_FUOCO, PIANGEVANO,
              'A Celestino la tromba Ninco gliela lasciò. «A noi che ci serve», disse.'
            ],
            effetti: [{ flag: 'c6_tromba_sua' }, { legame: ['ninco_nanco', 1] }, { memoria: 'La tromba Ninco gliela lasciò.' }] },
          // Ninco, senza limite
          { testo: [
              NIENTE_DETTO, PAGA,
              'Ninco cominciò con le buone, li conosceva. Al terzo che non lo dava si voltò verso di me. Io non gli avevo detto come fare, e non glielo dissi neanche allora. Fece come facevano tutti.',
              AL_PANE, AL_FUOCO, PIANGEVANO,
              'A Celestino la tromba la lasciarono. Se l\'era infilata sotto la giubba, e fecero finta di non vederla.'
            ],
            effetti: [{ flag: 'c6_tromba_sua' }, { legame: ['ninco_nanco', -1] }, { memoria: 'Ninco che si volta a guardarmi, e io zitto.' }] }
        ],
        prossimo: 'c6_carte_monticchio'
      },

      c6_carte_monticchio: {
        tipo: 'carte', titolo: 'La gente superflua', anno: '28 novembre 1861', immagine: vignetta('carte'),
        voci: [
          { chi: 'José Borjes', fonte: 'Diario, 28 novembre 1861, in Monnier, 1862', tono: 'accusatorio', etichetta: 'documentato',
            testo: ['Racconta che i soldati furono disarmati con la violenza. Alcuni piangevano e chiedevano di restare, anche solo per il pane, «ma questi assassini sono inesorabili».'] },
          { chi: 'Carmine Crocco', fonte: 'Autobiografia, 1903', tono: 'indulgente', etichetta: 'controverso',
            testo: ['La sbriga in una riga: «Mi libero di molto elemento superfluo». Dà a tutti appuntamento a primavera. Del pianto e dei fucili tolti non parla. Per lui a essere finito era il generale: «Borjes è liquidato definitivamente».'] },
          { chi: 'Questa partita', tono: 'neutro', etichetta: 'inventato',
            testo: [
              { se: { ordinato: ['c6_monticchio', 'io', 'fucili'] }, testo: 'I fucili li levò Carmine, uno per uno.' },
              { se: { ordinato: ['c6_monticchio', 'coppa', 'fucili'] }, testo: 'I fucili Carmine li fece levare a Coppa.' },
              { se: { ordinato: ['c6_monticchio', 'ninco_nanco', 'fucili'] }, testo: 'I fucili Carmine li fece levare a Ninco Nanco.' }
            ] }
        ],
        sblocca: ['c6_arch_scioglimento'], prossimo: 'c6_mappa'
      },

      // ----------------------------------------------------------- la partenza
      // Il generale aspetta di salutare.
      c6_commiato: {
        tipo: 'scelta', luogo: 'Il bosco di Monticchio', anno: 'fine novembre 1861', titolo: 'Con pochi',
        immagine: vignetta('c6_partenza'),
        testo: [
          'I soldati, senza fucile, andarono dal generale. Gli dissero di tornare con un po\' di gente, che loro c\'erano. A me non dissero niente.',
          'Lui andava a Roma, dal re, a raccontargli com\'era. Con pochi: gli spagnoli e qualcuno dei nostri. Cominciava il freddo.',
          'Era già a cavallo, e guardava dalla parte mia. Aspettava. La prima notte, al bosco, aveva aspettato uguale.',
          'Il quaderno ce l\'aveva nella giubba. Si vedeva la forma.'
        ],
        opzioni: [
          { id: 'strada', etichetta: '«Tenetevi in alto, e non fidatevi di chi vi dà da dormire.»',
            testo: ['Stette a sentire fino in fondo. Poi disse: «E di voi, mi devo fidare?».', 'Gli dissi che io l\'avevo mandato via, non l\'avevo venduto. Ci pensò su. «È vero», disse. E tirò le redini.'],
            effetti: [{ flag: 'c6_avvertito' }, { memoria: '«Io vi ho mandato via, non vi ho venduto.»' }] },
          { id: 'mano', etichetta: 'Gli do la mano',
            testo: ['«Là dentro mi avete dato del ladro?», gli chiesi. Si toccò la giubba. «Ho scritto quello che ho visto.»', 'La mano me la strinse da sopra il cavallo, forte e corta. «Caporale», disse. Voleva offendermi, credo. Ma io, senza pensarci, mi ero messo sull\'attenti.'],
            effetti: [{ memoria: '«Caporale», disse. E io sull\'attenti.' }] },
          { id: 'niente', etichetta: 'Non ci vado',
            testo: ['Venne Ninco a dirmi che lo spagnolo partiva. «Chi?», gli dissi.'],
            effetti: [{ flag: 'c6_senza_saluto' }, { memoria: '«Lo spagnolo parte.» «Chi?»' }] },
          { id: 'pregai', se: ANCORA_CREDUTO, etichetta: 'Dico al signore che lo pregai di restare',
            testo: ['Lo presi per la briglia, gli dico, e lo pregai di restare. Lui non volle. Gli scese pure una lacrima.', 'Il signore scrive. «Una lacrima», ripete. E a me, mentre lo dico, mi pare di vederla.'],
            effetti: [{ flag: 'c6_pregato' }, { qualita: ['ombra', 1] }, { memoria: 'La briglia in mano, e lui che non volle restare.' }] }
        ],
        prossimo: 'c6_carte_tagliacozzo'
      },

      // Il generale non aspetta nessuno: c'è solo se tra i due è finita male.
      c6_partito: {
        tipo: 'scelta', luogo: 'Il bosco di Monticchio', anno: 'fine novembre 1861', titolo: 'Già sulla salita',
        immagine: vignetta('c6_partenza'),
        testo: [
          'I soldati, senza fucile, andarono dal generale. Gli dissero di tornare con un po\' di gente, che loro c\'erano. A me non dissero niente.',
          'Lui non mi mandò nemmeno a chiamare. La mattina il posto suo era vuoto. C\'era il ceppo dove si sedeva a scrivere, e intorno la terra pestata.',
          'Ninco li aveva visti. «Va a Roma, dal re», disse. «A raccontargli di noi.» Erano pochi, a cavallo, già sulla salita. Se correvo, facevo ancora in tempo.'
        ],
        opzioni: [
          { id: 'corro', etichetta: 'Salgo a cavallo e gli vado dietro',
            testo: ['Li presi alla seconda curva. Gli spagnoli misero mano ai fucili. Lui no. «Tenetevi in alto», gli dissi, «e non fidatevi di chi vi dà da dormire.»', '«Questo consiglio», disse, «viene da uno che se ne intende.» E non si voltò più.'],
            effetti: [{ flag: 'c6_avvertito' }, { memoria: 'Li presi alla seconda curva.' }] },
          { id: 'niente', etichetta: 'Lo lascio andare',
            testo: ['Mi sedetti io, sul ceppo. Era ghiacciato. Dopo un poco Ninco mi chiese che facevo. Niente, gli dissi.'],
            effetti: [{ flag: 'c6_senza_saluto' }, { memoria: 'Seduto sul ceppo suo, che era ghiacciato.' }] },
          { id: 'pregai', se: ANCORA_CREDUTO, etichetta: 'Dico al signore che lo pregai di restare',
            testo: ['Lo raggiunsi, gli dico, lo presi per la briglia e lo pregai di restare. Lui non volle. Gli scese pure una lacrima.', 'Il signore scrive. «Una lacrima», ripete. Poi mi chiede di che colore era il cavallo, e io non lo so.'],
            effetti: [{ flag: 'c6_pregato' }, { qualita: ['ombra', 1] }, { memoria: 'La briglia in mano, e lui che non volle restare.' }] }
        ],
        prossimo: 'c6_carte_tagliacozzo'
      },

      c6_carte_tagliacozzo: {
        tipo: 'carte', titolo: 'Dieci giorni dopo', anno: '8 dicembre 1861', immagine: vignetta('carte'),
        intro: ['Il signore chiude il libro, ma ci tiene il dito dentro. «Lo sa, come finì?» Lo so. Leggete lo stesso, gli dico.'],
        voci: [
          { chi: 'Il maggiore Franchini, dei bersaglieri', fonte: 'Rapporto del 9 dicembre 1861, in Monnier, 1862', tono: 'neutro', etichetta: 'documentato',
            testo: ['Scrive di aver circondato una cascina vicino a Tagliacozzo, in Abruzzo, a poca strada dallo Stato del papa. Mezz\'ora di fuoco, poi la resa. Borjes e i suoi compagni furono fucilati lo stesso giorno, alle quattro del pomeriggio. Non ci fu processo.'] },
          { chi: 'Carmine Crocco', fonte: 'Autobiografia, 1903, e udienza del 1872 in B. Del Zio', tono: 'indulgente', etichetta: 'controverso',
            testo: ['Scrive: «La sua partenza non ci commuove anzi l\'abbiamo voluta stanchi del suo comando.» Ai giudici aveva detto due cose nella stessa udienza: che il generale se n\'era andato da sé, e «l\'ho piantato nel bosco di Lagopesole». Della fucilazione di Tagliacozzo, nelle sue memorie, tace.'] },
          { chi: 'Gli storici', fonte: 'Albònico, 1979, letto di seconda mano; Cinnella, 2010; Pinto, 2022', tono: 'neutro', etichetta: 'controverso',
            testo: ['Che Crocco l\'avesse tradito qualcuno l\'ha sospettato. Non è provato, e i due libri più recenti che abbiamo letto non lo accusano.'] },
          { chi: 'Questa partita', tono: 'neutro', etichetta: 'inventato',
            testo: [
              { se: { uno: [{ scelto: ['c6_commiato', 'strada'] }, { scelto: ['c6_partito', 'corro'] }] }, testo: 'Carmine gli disse di tenersi in alto e di non fidarsi di chi gli dava da dormire. Lo presero in una cascina.' },
              { se: { scelto: ['c6_commiato', 'mano'] }, testo: 'Si diedero la mano.' },
              { se: { flag: 'c6_senza_saluto' }, testo: 'Non si salutarono.' },
              { se: { flag: 'c6_pregato' }, testo: 'Il vecchio ha detto che lo pregò di restare. Nel suo libro aveva scritto di averlo voluto mandare via.' }
            ] }
        ],
        // Le pagine bianche restano bianche, ma in archivio i fatti ci sono.
        sblocca: ['c6_arch_tagliacozzo', 'c6_arch_invenzioni', 'c6_arch_estate', 'c6_arch_marcia'],
        prossimo: [
          { se: { flag: 'c6_senza_saluto' }, vai: 'c6_fine_zitto' },
          { se: { uno: [{ flag: 'c6_pregato' }, { non: ANCORA_CREDUTO }, { qualita: ['ombra', '>=', 7] }] }, vai: 'c6_fine_ombra' },
          { se: { flag: 'c6_avvertito' }, vai: 'c6_fine_detto' },
          { vai: 'c6_fine_quaderno' }
        ]
      },

      // ------------------------------------------------------------- finali
      c6_fine_zitto: {
        tipo: 'fine', luogo: 'Portoferraio, il carcere', anno: 'primi anni del Novecento', titolo: 'Non ci andai',
        capitolo_successivo: 'c7',
        immagine: vignetta('portoferraio'),
        testo: [
          '«Non andò nemmeno a salutarlo?», dice il signore.',
          'Avevo da fare, gli dico. Non è vero. Erano sulla salita, di spalle, uno dietro l\'altro. Facevo in tempo a chiamarli, e contavo i cavalli.',
          { se: { flag: 'c6_tromba_sua' }, testo: 'Più tardi, da lontano, sentimmo suonare l\'adunata. Era Celestino che se ne andava a casa. Ninco alzò la testa. Io no.' },
          { se: { flag: 'c6_tromba_mia' }, testo: 'Vicino alla coperta avevo ancora la tromba di Celestino. Ci soffiai dentro, una volta. Non uscì niente.' },
          { se: { flag: 'c6_avvertito' }, testo: 'Eppure a Stigliano gli avevo portato le mele, e gli avevo detto la verità. Questo al signore lo dico, e lui non sa dove scriverlo.' },
          'Quella notte si gelò l\'acqua nei secchi.',
          'Il signore mette i due quaderni nella borsa, prima l\'uno, poi l\'altro. «Quell\'inverno dove lo passò?», dice. La guardia ha già la chiave in mano.'
        ]
      },

      c6_fine_ombra: {
        tipo: 'fine', luogo: 'Portoferraio, il carcere', anno: 'primi anni del Novecento', titolo: 'I segni a matita',
        capitolo_successivo: 'c7',
        immagine: vignetta('portoferraio'),
        testo: [
          'Il signore mette il quaderno suo accanto al libro, e gira le pagine insieme, una di qua e una di là. Nel suo, sul margine, ci sono dei segni a matita.',
          'Che sono, gli chiedo. «I punti dove non andate d\'accordo», dice. «Lei e lui. E lei e il suo libro.»',
          'Sono tanti. Gli dico che quello aveva freddo, e scriveva male.',
          { se: { flag: 'c6_pregato' }, testo: 'Alla pagina della briglia il segno è più lungo degli altri. Eppure la briglia in mano me la sento, fredda. Se non la presi, com\'è che me la ricordo?' },
          { se: { non: { flag: 'c6_pregato' } }, testo: 'La partenza però l\'ho detta giusta, gli dico. «La partenza sì», dice, e cerca se c\'è altro.' },
          'Poi si alza, e la lampada gli resta dietro. Sul muro c\'è un\'ombra a cavallo di niente, grande fino al soffitto. È la mia.',
          'Quella notte, nel bosco, si gelò l\'acqua nei secchi. «E l\'inverno?», dice il signore. Questo segno ancora non ce l\'ha messo.'
        ]
      },

      c6_fine_detto: {
        tipo: 'fine', luogo: 'Portoferraio, il carcere', anno: 'primi anni del Novecento', titolo: 'Gliel\'avevo detto',
        capitolo_successivo: 'c7',
        immagine: vignetta('portoferraio'),
        testo: [
          'Gliel\'avevo detto, dico al signore. Questo c\'è, nel diario?',
          'Cerca, col dito sulle righe. Ci mette un pezzo. «No», dice.',
          'Allora mettetelo nel vostro.',
          'Prende la penna e poi non scrive. Quell\'altro faceva uguale, quando una cosa non gli tornava. Solo che quell\'altro aveva camminato tutto il giorno, e questo ha lo sgabello.',
          'Se ne andarono verso la montagna, di spalle, uno dietro l\'altro. Pochi. Non li fermai, e nessuno mi chiese di fermarli.',
          { se: { flag: 'c6_tromba_sua' }, testo: 'Più tardi, da lontano, sentimmo suonare l\'adunata. Era Celestino che se ne andava a casa. Non si mosse nessuno.' },
          { se: { flag: 'c6_tromba_mia' }, testo: 'La tromba di Celestino la tenni io. Non la sapeva suonare nessuno.' },
          'Quella notte si gelò l\'acqua nei secchi.',
          '«E lei, quell\'inverno, dove andò?», dice il signore. La penna ce l\'ha ancora in mano, asciutta.'
        ]
      },

      c6_fine_quaderno: {
        tipo: 'fine', luogo: 'Portoferraio, il carcere', anno: 'primi anni del Novecento', titolo: 'Quello che ha visto',
        capitolo_successivo: 'c7',
        immagine: vignetta('portoferraio'),
        testo: [
          'Gli chiedo di farmi vedere il libro. Me lo passa. Il nome mio c\'è quasi in ogni pagina, e scritto bene.',
          '«Che effetto le fa?», dice il signore. Mi fa che quello stava seduto a due passi da me, e io gli chiedevo se aveva freddo.',
          'Voi almeno me lo leggete, gli dico. Lui sorride e si guarda il quaderno, il suo. Qualcosa ci ha scritto, che non mi ha letto.',
          'Partirono dopo la stretta di mano, di spalle, uno dietro l\'altro, verso la montagna. Pochi. Non li fermai.',
          { se: { flag: 'c6_tromba_sua' }, testo: 'Più tardi, da lontano, sentimmo suonare l\'adunata. Era Celestino che se ne andava a casa. Non si mosse nessuno.' },
          { se: { flag: 'c6_tromba_mia' }, testo: 'La tromba di Celestino la tenni io. Non la sapeva suonare nessuno.' },
          'Quella notte si gelò l\'acqua nei secchi.',
          '«E poi?», dice il signore. Poi venne l\'inverno. Gli rendo il libro, e lui cerca dove aveva messo il segno.'
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
