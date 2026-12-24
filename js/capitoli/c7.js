// Capitolo 7, «La guerriglia» (1862–settembre 1863). Formato: docs/SPEC.md. Base storica: docs/fonti_c7_c9.md.
(function (root) {
  var B = root.BRIGANTI;

  // Vignette di scena, con alt e didascalia da docs/immagini.md e docs/immagini_c7.md.
  var VIGNETTE = {
    portoferraio: ['Un vecchio detenuto dalla barba bianca scrive a un tavolo in una cella; dalla finestra con le sbarre si vede il mare con una vela.', 'Portoferraio, il bagno penale.'],
    carte: ['Su un tavolo scuro un manoscritto, un fascicolo legato con lo spago e chiuso da un sigillo, un foglio stracciato, un calamaio con la penna.', 'Le carte.'],
    c7_inverno: ['Un bosco spoglio di notte; pochi uomini accovacciati intorno a un fuoco basso, acceso dentro una buca, e dietro di loro l\'imbocco buio di una grotta.', 'Fuochi piccoli.'],
    c7_cucina: ['Una cucina signorile a lume di candela: un galantuomo in panciotto indica un foglio a un uomo col mantello, seduto a tavola; sulla spalliera di una sedia una giubba da ufficiale.', 'La cucina di don Ignazio.'],
    c7_prospero: ['Un pastore sui cinquant\'anni, le mani legate davanti, in piedi tra due uomini armati; per terra un secchio e un sacco di pane.', 'Prospero.'],
    c7_campo: ['Tre donne in un accampamento nel bosco: una conta cartucce su una coperta, una tiene un cavallo per la briglia, una ascolta verso il buio.', 'Quando le bande si univano.'],
    c7_catapano: ['Una masseria isolata nella pianura, all\'alba; sulla strada, lontano, una fila di soldati a cavallo; in primo piano, dietro un muretto, le schiene di alcuni uomini.', 'Masseria Catapano, 12 marzo 1863.'],
    c7_manifesto: ['Un uomo con la barba legge un foglio stampato alla luce di un fuoco; intorno, in piedi, uomini armati che lo guardano in silenzio.', 'Il foglio.'],
    c7_rionero: ['Una lunga tavola apparecchiata in una sala: da un lato ufficiali in uniforme, dall\'altro uomini col mantello e il cappello in testa; una bandiera appoggiata al muro.', 'Rionero, settembre 1863.'],
    c7_posto_vuoto: ['Uomini seduti in cerchio intorno a un fuoco basso, nel bosco; tra due di loro uno spazio vuoto, con una coperta piegata per terra.', 'Il posto vuoto.']
  };
  function vignetta(nome) {
    return { src: 'img/vignette/' + nome + '.svg', alt: VIGNETTE[nome][0], didascalia: VIGNETTE[nome][1] };
  }
  function disegno(id, alt) {
    return { src: 'img/schede/' + id + '.svg', alt: alt, didascalia: 'Disegno d\'invenzione' };
  }

  var AUTOBIOGRAFIA = 'Carmine Crocco, autobiografia, in Eugenio Massa (a cura di), Gli ultimi briganti della Basilicata, Melfi 1903; ristampata come Come divenni brigante';
  var DBI = 'Luigi Agnello, «Crocco Donatelli, Carmine», Dizionario Biografico degli Italiani, vol. 31, 1985';
  var DBI_SUMMA = 'Voce «Summa, Giuseppe Nicola, detto Ninco Nanco», Dizionario Biografico degli Italiani';
  var DBI_SCHIAVONE = 'Voce «Schiavone, Giuseppe», Dizionario Biografico degli Italiani';
  var DBI_MICHELE = 'Voce «Caruso, Michele», Dizionario Biografico degli Italiani';
  var DBI_MASSARI = 'Voce «Massari, Giuseppe», Dizionario Biografico degli Italiani';
  var DBI_PICA = 'Voce «Pica, Giuseppe», Dizionario Biografico degli Italiani';
  var DEL_ZIO = 'Basilide Del Zio, Il brigante Crocco e la sua autobiografia, Melfi 1903';
  var CINNELLA = 'Ettore Cinnella, Carmine Crocco. Un brigante nella grande storia, Della Porta 2010';
  var PINTO = 'Carmine Pinto, Il brigante e il generale, Laterza 2022';
  var RIBOLLA = 'Intervista a Crocco in R. Ribolla, Voci dall\'ergastolo, 1903';
  var MASSARI = 'Giuseppe Massari, relazione della commissione d\'inchiesta sul brigantaggio, 1863';
  var CASCELLA = 'Francesco Cascella, Il brigantaggio, 1907 (frammenti di un secondo manoscritto di Crocco)';
  var SENTENZA = 'Sentenza della Corte d\'assise di Potenza, 11 settembre 1872, nella trascrizione in rete aggiunta a una ristampa di Del Zio (il libro del 1903 non la contiene)';
  var RACIOPPI = 'Giacomo Racioppi, Storia dei moti di Basilicata e delle provincie contermini nel 1860, 1867';
  var GUIDA_PZ = 'Guida alle fonti per la storia del brigantaggio postunitario conservate negli Archivi di Stato, vol. III: inventario dell\'Archivio di Stato di Potenza';
  var GUIDA_I = 'Guida alle fonti per la storia del brigantaggio postunitario conservate negli Archivi di Stato, vol. I, 1999: inventari di Avellino e di Trani';
  var MONTANELLI = 'Indro Montanelli, Storia d\'Italia, vol. VI, Rizzoli 1979, capitolo «I briganti»';
  var ASSEDIO = 'Ordinanza del generale La Marmora sullo stato d\'assedio, agosto 1862, in Colpo d\'occhio su le condizioni del Reame delle Due Sicilie nel corso dell\'anno 1862 (cronaca anonima, di parte borbonica)';
  var BORJES = 'José Borjes, giornale, settembre–dicembre 1861';
  var DI_GIACOMO = 'Salvatore Di Giacomo, Per la storia del brigantaggio nel Napoletano, 1904';
  var ULLOA = 'Pietro Calà Ulloa, Unione non Unità d\'Italia, 1867, in traduzione italiana';
  var PICA = 'Legge 15 agosto 1863, n. 1409';
  var LANDI = 'Ricerca di Landi sui tribunali militari, in Mastroberti e Pignata, Il brigantaggio';
  var ROMANO = 'V. Romano, ricerche su Giuseppina Vitale e Filomena Pennacchio (lette in articoli in rete)';
  var LOMBROSO = 'Museo di Antropologia criminale Cesare Lombroso, Torino, pagina sulle brigantesse';

  // La farina: ciò che capita ai feriti se nessuno resta con loro.
  var FERITI = { se: { non: { uno: [{ assegna: { ninco_nanco: 'feriti' } }, { assegna: { caruso: 'feriti' } }, { assegna: { io: 'feriti' } }] } }, testo: 'Alla grotta non avevo messo nessuno. La mattina dopo due dei feriti non si svegliarono. Forse non si svegliavano lo stesso.' };
  // Un limite detto, ma a chi non andava nelle masserie.
  var ALTRO_MODO = { uno: [{ modo: { ninco_nanco: 'nessuno' } }, { modo: { ninco_nanco: 'mezza' } }, { modo: { caruso: 'nessuno' } }, { modo: { caruso: 'mezza' } }] };

  // La spia: qualcuno, che non sia Zaccaria, ha cercato in casa di Prospero.
  var CERCATO = { uno: [{ assegna: { c7_vituccio: 'casa' } }, { assegna: { io: 'casa' } }] };
  var CASA_VUOTA = { se: CERCATO, testo: 'In casa di Prospero di soldi non ce n\'erano. C\'erano una treccia d\'agli e la moglie, che domandò a che ora tornava.' };

  // Catapano: ciò che successe, e che nessun ordine cambiò.
  var CATAPANO = [
    'Passarono, e gli fummo addosso. Durò poco. Non se ne salvò quasi nessuno, e quelli a terra non furono lasciati stare. Al tenente si tagliò la testa. Al sergente pure. Io ho scritto che fu Teodoro, e l\'ha scritto anche un tribunale.',
    { se: { assegna: { io: 'cavalli' } }, testo: 'Io stavo dietro la masseria, coi cavalli. Certe cose le so perché me le hanno riferite.' },
    { se: { assegna: { io: 'tetto' } }, testo: 'Io stavo sul tetto, e vidi tutto.' },
    { se: { modo: { c7_bastiano: 'arresi' } }, testo: 'A Bastiano avevo detto di lasciar stare chi buttava il fucile. Quando gliene chiesi conto si toccò l\'orecchio. «Da questa parte non sento», disse.' }
  ];
  var SOLO_SULLA_STRADA = { tutti: [{ assegna: { c7_vituccio: 'strada' } }, { non: { uno: [{ assegna: { c7_bastiano: 'strada' } }, { assegna: { io: 'strada' } }] } }] };

  // La legge: davanti a Carmine non si parla più.
  var TEMUTO = { uno: [{ tratto: 'temuto' }, { qualita: ['paura', '>=', 8] }] };

  // Rionero: lo stesso pranzo con o senza Maria Giovanna Tito. Se il vecchio ha negato che in
  // banda ci fossero donne, lei nel racconto non c'è, e alla fontana non va nessuno.
  function rionero(conTito) {
    var ENTRATA = 'Entrammo con la bandiera tricolore davanti, gridando viva il re. Quello loro. La gente rispondeva evviva. A Melfi, due anni prima, li avevo sentiti uguali, e il nome era il mio.';
    var TAVOLA = 'Il generale mi fece sedere di fronte a lui. Si mangiò bene. Delle condizioni, disse, si parlava dopo la frutta. Dopo la frutta disse che ne doveva scrivere.';
    var SENZA_VINO = { modo: { ninco_nanco: 'vino' } };
    // Ninco Nanco ubbidisce solo se gli uomini stanno ancora con Carmine.
    var UBBIDISCE = { tutti: [SENZA_VINO, { qualita: ['banda', '>', 3] }] };
    var altri = conTito ? ['ninco_nanco', 'caruso', 'c7_tito'] : ['ninco_nanco', 'caruso'];
    var nodo = {
      tipo: 'ordine_dato', luogo: 'Rionero in Vulture', anno: '7 settembre 1863', titolo: 'Otto giorni',
      immagine: vignetta('c7_rionero'),
      testo: ['Sulla porta del paese diedi i posti. Una tavola apparecchiata non dice niente. Quello che i signori hanno già deciso, di solito, lo sanno prima gli altri.'],
      persone: altri.concat('io'),
      compiti: [
        { id: 'tavola', etichetta: 'sedersi a tavola col generale', frase: 'vai a tavola col generale e ascolti', frase_io: 'vado a tavola col generale' },
        { id: 'piazza', etichetta: 'girare in piazza', frase: 'giri in piazza e senti che si dice', frase_io: 'giro in piazza e sento che si dice', unico: true },
        { id: 'cavalli', etichetta: 'tenere pronti i cavalli', frase: 'resti all\'ultima casa coi cavalli sellati', solo: altri, unico: true }
      ],
      modi: [{ id: 'vino', etichetta: 'senza bere', frase: 'e non bevi' }],
      obbligatori: ['tavola'],
      repliche: {
        ninco_nanco: {
          tavola: '«A mangiare con quelli.» Il coltello se lo mette nello stivale.',
          piazza: '«Quando passo io la gente smette di dire.»',
          cavalli: '«Questo sì.»'
        },
        caruso: {
          tavola: '«Ascolto», dice.',
          piazza: '«Qualcuno lo conosco.»',
          cavalli: 'Conta i cavalli e poi conta noi.'
        }
      },
      esiti: [
        { se: { assegna: { io: 'piazza' } },
          testo: [
            ENTRATA,
            'A tavola mandai gli altri, e io girai per il paese. Le porte che si aprivano erano quelle che da ragazzo vedevo chiuse.',
            { se: { fatto: ['cappello', 'obbedito'] }, testo: 'In quella strada, una domenica, mi ero levato il cappello quattro volte. Adesso se lo levavano loro.' },
            { se: { fatto: ['cappello', 'disobbedito'] }, testo: 'In quella strada, una domenica, il cappello me l\'ero tenuto in testa. Adesso se lo levavano loro.' },
            'Un impiegato che aveva bevuto mi fece i complimenti. «Il telegramma è già partito», disse. «Crocco si è arreso senza condizioni.» Mi strinse pure la mano. Non aveva capito che Crocco ero io.'
          ],
          effetti: [{ flag: 'c7_telegramma' }, { qualita: ['testa', 1] }, { memoria: 'Un impiegato che mi stringe la mano perché mi sono arreso.' }] },
        { se: { tutti: [{ assegna: { ninco_nanco: 'tavola' } }, { non: UBBIDISCE }] },
          testo: [
            ENTRATA,
            'Il generale mi fece sedere di fronte a lui. Si mangiò bene.',
            { se: SENZA_VINO, testo: 'A Ninco Nanco avevo detto di non bere. Al primo brindisi mi guardò, e vuotò il bicchiere. I miei, in quel periodo, gli ordini li ascoltavano a metà.' },
            'A ogni evviva batteva sul tavolo il manico del coltello. Un ufficiale contava i colpi. A me delle condizioni parlò un capitano, in fretta, guardando lui.',
            { se: { assegna: { caruso: 'piazza' } }, testo: 'Dalla piazza Caruso riportò tre parole. «Sono contenti. Troppo.»' }
          ],
          effetti: [{ legame: ['ninco_nanco', -1] }, { memoria: 'Ninco Nanco che batte il coltello a ogni evviva.' }] },
        { testo: [
            ENTRATA,
            TAVOLA,
            { se: { assegna: { ninco_nanco: 'tavola' } }, testo: 'Ninco Nanco non bevve, e quando gli riempivano il bicchiere lo passava a un altro senza guardarlo.' },
            { se: { assegna: { ninco_nanco: 'piazza' } }, testo: 'Ninco Nanco dalla piazza tornò presto. Al suo passaggio la gente si era ricordata che aveva da fare in casa.' },
            { se: { assegna: { caruso: 'piazza' } }, testo: 'Dalla piazza Caruso riportò tre parole. «Sono contenti. Troppo.»' },
            { se: { non: { uno: [{ assegna: { ninco_nanco: 'piazza' } }, { assegna: { caruso: 'piazza' } }] } }, testo: 'In piazza non avevo mandato nessuno. Da dentro si sentivano le voci, e non si capiva che dicevano.' }
          ],
          effetti: [{ memoria: 'Le condizioni, dopo la frutta.' }] }
      ],
      prossimo: 'c7_perche'
    };
    if (conTito) {
      nodo.repliche.c7_tito = {
        tavola: '«Con la gonna o coi calzoni?», dice.',
        piazza: '«Alla fontana. In piazza ci stanno gli uomini, e gli uomini non sanno niente.»',
        cavalli: 'Accorcia le staffe del suo.'
      };
      nodo.esiti.unshift({ se: { assegna: { c7_tito: 'piazza' } },
        testo: [
          ENTRATA,
          'Il generale mi fece sedere di fronte a lui. Si mangiò bene. Delle condizioni, disse, si parlava dopo la frutta.',
          { se: { modo: { c7_tito: 'vino' } }, testo: 'A Maria Giovanna avevo detto di non bere. Tornò dalla fontana e mi fece vedere che cosa aveva bevuto: acqua.' },
          'Prima del caffè Maria Giovanna mi chiamò dalla porta. «Alla fontana dicono che hanno mandato un telegramma», disse. «Che Crocco si è arreso. Senza condizioni.» Chiesi chi lo diceva. «Tutte», disse.'
        ],
        effetti: [{ flag: 'c7_telegramma' }, { legame: ['c7_tito', 1] }, { qualita: ['testa', 1] }, { memoria: '«Alla fontana lo dicono tutte.»' }] });
    }
    return nodo;
  }

  // Quanto il racconto di oggi si è allontanato dalle carte: lo dicono tutti e tre i finali.
  var CODA = [
    { se: { flag: 'c7_piega' }, testo: 'Il signore rilegge la pagina divisa in due. Dalla parte delle carte c\'è una riga in più che dalla mia. La copre con la mano, credo per educazione.' },
    { se: { qualita: ['ombra', '>=', 8] }, testo: 'Mi faccio rileggere l\'ultima pagina. Quell\'uomo a cavallo mi piace, e per un momento non mi ricordo di chi stiamo parlando.' }
  ];

  B.registra({
    capitolo: {
      id: 'c7',
      numero: 7,
      titolo: 'La guerriglia',
      periodo: '1862–settembre 1863',
      inizio: 'c7_apertura',
      orme: 'cavallo'
    },

    // ============================================================== persone
    persone: {
      c7_zaccaria: {
        nome: 'Zaccaria, caposquadra', chiamata: 'Zaccarì', ruolo: 'caposquadra, tiene i conti della roba', legame_iniziale: 0,
        impressioni: {
          bassa: 'Mi dice sempre di sì, e guarda dove metto le mani.',
          media: 'Fa rapporto in piedi, come in caserma.',
          alta: 'Prima di parlare agli altri parla a me.'
        }
      },
      c7_vituccio: {
        nome: 'Vituccio, il ragazzo dei fucili', chiamata: 'Vitù', ruolo: 'il più giovane della banda', legame_iniziale: 0,
        impressioni: {
          bassa: 'Fa le cose e non parla.',
          media: 'Guarda per terra quando gli parlo, e poi mi guarda quando mi giro.',
          alta: 'Si mette dove mi vede.'
        }
      },
      c7_bastiano: {
        nome: 'Bastiano, quello dei cavalli', chiamata: 'Bastiano', ruolo: 'governa i cavalli, sordo da un orecchio', legame_iniziale: 0,
        impressioni: {
          bassa: 'Mi dà sempre l\'orecchio sbagliato.',
          media: 'Parla coi cavalli. Con me, se serve.',
          alta: 'Il cavallo mio me lo fa trovare asciutto.'
        }
      },
      c7_tito: {
        nome: 'Maria Giovanna Tito', chiamata: 'Maria Giovà', ruolo: 'brigantessa, di Ruvo del Monte', legame_iniziale: 0,
        impressioni: {
          bassa: 'Quando arrivo io, trova da fare altrove.',
          media: 'Mi dice quello che ha sentito, non quello che pensa.',
          alta: 'Se una strada non le piace me lo dice prima.'
        }
      },
      c7_filomena: {
        nome: 'Filomena Pennacchio', chiamata: 'Filomè', ruolo: 'brigantessa, nella banda Schiavone',
        impressioni: {
          bassa: 'Mi passa davanti col cavallo.',
          media: 'Risponde a Schiavone, e a me quando le va.',
          alta: 'Mi saluta per prima.'
        }
      },
      c7_giuseppina: {
        nome: 'Giuseppina Vitale', chiamata: 'Giuseppì', ruolo: 'brigantessa, coi Sacchitiello',
        impressioni: {
          bassa: 'Mi tratta come un cliente che non ha pagato.',
          media: 'Conta, e non alza la testa.',
          alta: 'Le cartucce buone me le tiene da parte.'
        }
      }
    },

    // =============================================================== tratti
    tratti: {
      temuto: { nome: 'Mi temono', descrizione: 'Quando mi alzo in piedi smettono di parlare. Le cose le fanno subito. Quelle che pensano non me le dicono più.' }
    },

    // ============================================================= archivio
    archivio: {
      c7_arch_bande: {
        titolo: 'Una ventina di bande', etichetta: 'controverso',
        immagine: {
          src: 'img/epoca/carta_vulture_dettaglio.jpg',
          alt: 'Dettaglio di carta antica: il Vulture con Rionero e Melfi, il fiume Ofanto e il confine con la Puglia.',
          didascalia: 'Il Vulture e il confine pugliese, circa 1868 (dettaglio).',
          credito: 'Atlante Vallardi, circa 1868 (dettaglio). Beinecke Library / Wikimedia Commons, pubblico dominio.'
        },
        testo: [
          'Crocco scrive: «L\'inverno s\'avanzava a gran passi, noi eravamo in tutti 2180 uomini e 340 cavalli.» Racconta di sei gruppi principali nei boschi e di una ventina di bande più piccole, autonome, che si riunivano quando erano inseguite. Le cifre sono sue, e nessuno le ha potute controllare.',
          'Che ci fossero molte bande lo dicono anche gli altri. Nell\'interrogatorio che Del Zio riporta, Crocco dice quarantaquattro. Lo stesso Del Zio, poche pagine dopo, scrive quarantatré, e così Cinnella. Pinto parla di una quarantina, ma avverte che il numero cambiava di continuo.',
          'Nemmeno Crocco dice sempre lo stesso numero. Agli studenti che lo interrogano in carcere risponde «Di duemila uomini perfino!», e poco dopo «Duemila e settecento».',
          'Secondo Crocco si dormiva nei boschi e in grotte con due uscite, ma anche in casa di persone insospettabili.'
        ],
        fonti: [AUTOBIOGRAFIA, DEL_ZIO, CINNELLA + ', cap. V', PINTO + ', «Cartelli e generali»', RIBOLLA]
      },
      c7_arch_cartello: {
        titolo: 'Quanto comandava Crocco', etichetta: 'controverso',
        testo: [
          'Ai giudici Crocco diede più di una risposta. In una le bande erano indipendenti, e lui portava solo gli ordini del francese Langlois, perché sapeva scrivere. Cinnella non gli crede. Nell\'interrogatorio riportato da Del Zio, invece, dice che partito Langlois diventò «il capo di tutte le bande», fino al marzo del 1864. All\'inizio gli ubbidivano ciecamente. Poi «io comandavo ed i briganti non ubbidivano».',
          'Per Pinto fu il contrario. Nel 1862 Crocco divise i suoi in tante bande, ognuna con la sua zona, e tenne per sé il coordinamento. Quando un capo moriva, era lui ad avere voce su chi prendeva il posto. Il denaro dei ricatti e dei sequestri passava dai capi agli uomini, e da loro a chi li aiutava. Pinto lo chiama «cartello», e avverte lui stesso che è una parola di oggi.',
          'Anche in quel quadro, però, gli altri capi si sentivano padroni a casa loro. Con Michele Caruso, scrive Pinto, Crocco non si sopportava.',
          'Nessuno dei due storici ne fa una lotta per la terra. Per Cinnella le grandi bande del 1862–64 furono «soltanto un ferocissimo malandrinaggio», nato però da una lunga tragedia sociale e dagli errori dei nuovi governanti. Per Pinto fu un\'impresa criminale che portava la bandiera dei Borbone.'
        ],
        fonti: [CINNELLA + ', cap. V e VII', PINTO + ', «Cartelli e generali»', DEL_ZIO]
      },
      c7_arch_manutengoli: {
        titolo: 'Chi li aiutava', etichetta: 'documentato',
        testo: [
          'Crocco, Del Zio e Massari, che non vanno d\'accordo quasi su niente, qui dicono la stessa cosa: senza l\'aiuto di gente di ogni condizione le bande non sarebbero durate. Massari scrive: «Lo scandalo di sindaci e di ufficiali di guardia nazionale, manutengoli di briganti, si è avverato in parecchie località.»',
          'Crocco: «Alla nostra salvezza contribuirono in massima parte i signori col loro potente ausilio, od almeno col loro silenzio.» Aggiunge che alcuni informatori lo erano anche del governo.',
          'Tra il 1861 e il 1863 furono arrestati alcuni notabili di Melfi e di Rionero, tra cui Aquilecchia, Colabella, Catena e i fratelli Fortunato. Furono tutti prosciolti in istruttoria. Per il Dizionario Biografico le sentenze non tolsero i sospetti; colpevoli, però, nessun giudice li dichiarò.',
          'Gli storici non concordano. Del Zio parla di calunnie. Cinnella ribatte che le testimonianze sull\'aiuto di molti signori sono «innumerevoli». Pinto aggiunge che i Fortunato furono assolti per insufficienza di prove, e che nel marzo del 1864 il loro nome, con quelli di Aquilecchia e Colabella, era di nuovo in un elenco di sospetti da mandare al domicilio coatto.'
        ],
        fonti: [AUTOBIOGRAFIA, DEL_ZIO, MASSARI, DBI, CINNELLA + ', cap. V', PINTO + ', «Cartelli e generali» e «Sfida infernale»']
      },
      c7_arch_ordini: {
        titolo: 'Chi dava gli ordini', etichetta: 'controverso',
        testo: [
          'Nell\'autobiografia Crocco ammette che le spie venivano fucilate. Le crudeltà sui feriti e sui morti le mette in conto a Coppa, a Ninco Nanco e a Giuseppe Caruso, e nega che ci fosse l\'ordine di uccidere chi cadeva nelle sue mani. Però è lui a scrivere che nel Molise un tenente preso vivo fu legato a un albero e fucilato.',
          'Nell\'intervista in carcere dice un\'altra cosa: era il capo, e gli ordini di ammazzare li dava. Racconta anche come si decideva di uno che non aveva pagato: «si faceva un piccolo consiglio», e lui diceva «ebbene ammazzatelo». La sentenza di Potenza lo ritiene mandante dell\'uccisione dei fratelli Nodola, nel luglio del 1861.',
          'Cinnella ha letto gli atti stampati del processo. La sua impressione è che Crocco non sia stato autore o mandante di tutto quello che gli misero in conto: certi testimoni si contraddissero, altri lo scagionarono. Pinto vede l\'altra faccia: davanti ai giudici Crocco scaricò le stragi sui suoi uomini, e i più erano morti.',
          'Ninco Nanco e Coppa non hanno lasciato un racconto loro. Quello che sappiamo delle loro colpe viene in buona parte da chi è sopravvissuto.'
        ],
        fonti: [AUTOBIOGRAFIA, RIBOLLA, SENTENZA, CINNELLA + ', cap. VII', PINTO + ', «Polvere e altari»']
      },
      c7_arch_invenzioni: {
        titolo: 'Zaccaria, Vituccio, Prospero e gli altri', etichetta: 'inventato',
        testo: [
          'Zaccaria, Vituccio, Bastiano, il pastore Prospero e sua moglie Filippa non sono mai esistiti. Sono inventati anche la grotta presa dai soldati, i feriti portati via, la riga di farina, il mantello e tutti gli ordini che li riguardano. Che siano finiti in un modo o in un altro lo decide chi gioca.',
          'La grotta presa dai soldati va anche contro quello che scrive Crocco: dai primi di dicembre del 1861 al 5 maggio 1862, dice, «non fummo affatto molestati», perché c\'era troppa neve. Del Zio invece racconta uno scontro nel bosco di Ripacandida già a gennaio, con parecchi briganti morti. E il 17 marzo 1862, in Capitanata, le bande circondarono un plotone alla masseria Petrulli: per Cinnella i morti furono ventuno, compreso il capitano Francesco Richard.',
          'Non è inventato il mestiere. Crocco scrive delle requisizioni nelle masserie, dei pastori e contadini che informavano le bande, delle spie fucilate.'
        ],
        fonti: [AUTOBIOGRAFIA, DEL_ZIO, CINNELLA + ', cap. VII', PINTO + ', «Cartelli e generali»']
      },
      c7_arch_battute: {
        titolo: 'Che cosa dicono le persone vere', etichetta: 'inventato',
        testo: [
          'Ninco Nanco, Caruso, Teodoro Gioseffi, Maria Giovanna Tito, Filomena Pennacchio e Giuseppina Vitale sono esistiti. Le frasi che dicono in questo capitolo, i loro modi e i compiti che ricevono nei consigli li abbiamo scritti noi.',
          'Per nessuno di loro abbiamo aggiunto un delitto. Quelli raccontati, l\'uccisione del delegato e del capitano e l\'agguato alla masseria Catapano, stanno nelle carte.',
          'È inventato anche il signore col quaderno, e con lui il parente morto in campagna di cui parla in questo capitolo.'
        ],
        fonti: []
      },
      c7_arch_ignazio: {
        titolo: 'Don Ignazio e il biglietto', etichetta: 'inventato',
        testo: [
          'Don Ignazio è un personaggio inventato, e non è il ritratto di nessuno dei notabili arrestati in quegli anni, che furono prosciolti. Sono inventati la cucina, il biglietto scritto su richiesta o rifiutato, la forchetta, la denuncia e la deposizione.',
          'I biglietti di ricatto invece esistevano: Del Zio ne riporta uno, mandato a Luigi Pastore di Melfi. Pastore fu poi arrestato dai militari come manutengolo, e mancò poco che lo fucilassero: ebbe due giorni di tempo, e si provò che era innocente. Del Zio racconta anche che dopo l\'agguato del luglio 1863 i briganti mangiarono con l\'argenteria, e la cena, secondo lui, veniva da certi signori.'
        ],
        fonti: [DEL_ZIO]
      },
      c7_arch_brigantesse: {
        titolo: 'Le brigantesse', etichetta: 'controverso',
        testo: [
          'Filomena Pennacchio, di San Sossio Baronia, stava con Giuseppe Schiavone. Al tribunale militare disse di essere stata rapita nell\'agosto del 1863. Lo studioso V. Romano ha trovato che i due si erano incontrati già nell\'aprile del 1862, e che lei partecipò ad azioni della banda.',
          'Giuseppina Vitale, di Bisaccia, bottegaia, stava con Agostino Sacchitiello. Negò di aver avuto un ruolo; altre carte la mostrano in azione l\'11 settembre 1862 e l\'8 maggio 1863.',
          'Maria Giovanna Tito, di Ruvo del Monte, stava nella banda di Crocco. Al processo disse di essere stata costretta. Di lei non abbiamo trovato né la nascita né la condanna. Il resto che si legge in giro ha fonti deboli, e qui non c\'è.',
          'Una donna con Crocco, nell\'ottobre del 1861, la segnala il generale Borjes. Nel giornale la chiama «una sua concubina», e qualche giorno dopo scrive «che egli conduce con noi». Per Cinnella e per Pinto era Maria Giovanna Tito. Anche Del Zio, raccontando l\'arresto di Bisaccia, chiama «druda» di Crocco una Maria Giovannina di Ruvo. Fu presa a Bisaccia nell\'autunno del 1864. E nel 1869, in Puglia, un avvocato di Andria finì sotto processo: l\'accusa era di aver ospitato in casa Crocco e, insieme a lui, Maria Giovanna Tito.',
          'Lo scrittore Salvatore Di Giacomo, che nel 1904 lavora sui giornali dell\'epoca, per lo stesso arresto dà un altro nome e un altro paese: a Rionero, un\'«amante di Crocco, Rita di Ruvo». Che sia la stessa donna è probabile, ma non lo sappiamo.',
          'Crocco, in carcere, a chi gli chiese se avesse donne nella banda rispose di no. Lo smentisce Borjes, e lo smentisce il suo stesso libro, dove la moglie di Teschetta segue la banda vestita da uomo e muore fucilata. Della propria compagna, nelle sue memorie, tace. In questo gioco il vecchio può ripetere quel no: Maria Giovanna Tito, allora, sparisce dal racconto. Dalle carte no.',
          'Chi era accusato aveva motivo di dirsi costretto, e poteva anche essere vero. A Potenza i tribunali militari processarono centoventi donne, quasi tutte per aver aiutato le bande.',
          'Di un\'altra donna non sappiamo il nome. Il 24 giugno 1862, vicino a Venosa, la banda sparò su otto contadini. Lei, che era con i briganti, ottenne la vita per un ragazzo di tredici anni. Lo si seppe al processo.',
          'Altre stavano con altre bande. L\'accusatore del tribunale militare, nell\'aprile del 1863, ne nomina tre: la Marinelli, la Cianciarulo e la Curiello. Lo riporta Del Zio.',
          'Le bande ebbero tra le vittime molte donne che non le avevano seguite. Pinto trova nelle carte un gran numero di stupri, anche di ragazze giovanissime, e scrive che per quegli uomini erano un diritto di conquista.'
        ],
        fonti: [ROMANO, DBI_SCHIAVONE, DEL_ZIO, RIBOLLA, LANDI, CINNELLA + ', cap. VI', PINTO + ', «Cartelli e generali» e «Sfida infernale»', GUIDA_I, BORJES, AUTOBIOGRAFIA, DI_GIACOMO]
      },
      c7_arch_foto: {
        titolo: 'La fotografia delle tre', etichetta: 'controverso',
        testo: [
          'Una fotografia di circa il 1866 mostra insieme Pennacchio, Vitale e Tito, quest\'ultima distesa. La stampa è dei fratelli Santoro di Cosenza e si trova al Museo Lombroso di Torino. Non è sicuro dove fu scattata: nel carcere di Potenza o in quello di Melfi.',
          'Lombroso adoperava fotografie di questo tipo per sostenere che criminali si nasce.',
          'Che un visitatore la mostrasse a Crocco è invenzione del gioco.'
        ],
        fonti: [LOMBROSO]
      },
      c7_arch_avigliano: {
        titolo: 'Il delegato e il capitano', etichetta: 'controverso',
        testo: [
          'Nel gennaio del 1863 Ninco Nanco uccise il delegato di Avigliano, Costantino Polusella (altrove Pulusella), e il capitano Luigi Capoduro, di Nizza, andati a trattare. Con loro morirono altri militari: un sergente e tre soldati secondo Del Zio, quattro accompagnatori, tra cui una guida, secondo Pinto; il solo sergente secondo l\'autobiografia. Del Zio racconta che i corpi furono mutilati e poi sepolti ad Atella.',
          'Ninco Nanco, cioè Giuseppe Nicola Summa, era di Avigliano anche lui. Nel 1862 aveva una banda di una sessantina di uomini a cavallo.',
          'Crocco dà due racconti. Nell\'autobiografia quegli uomini si presentarono alle bande riunite; lui rifiutò la proposta, ordinò a Ninco Nanco di riaccompagnarli sani e salvi, e solo dopo seppe che li aveva uccisi e che gliel\'avevano tenuto nascosto. Nel manoscritto pubblicato da Cascella tutto nasce da una lettera: un protettore di Ninco Nanco calunniava il delegato.',
          'Cambia anche il ritratto. Nell\'autobiografia Ninco Nanco è «feroce», e Crocco scrive che aveva «di sua mano trucidato» quei tre. Nel manoscritto è «terribile solo per la propria defesa», e non avrebbe mai ucciso un soldato fatto prigioniero. Li ha scritti lo stesso uomo.',
          'Pinto scrive che non si sa quanto Crocco fosse parte di quella trattativa, né se fosse in zona, e che la sua versione venne dopo. Secondo Cinnella, Ninco Nanco cercò di giustificarsi mesi più tardi, durante gli incontri di Rionero.',
          'Ninco Nanco era morto da quasi quarant\'anni quando uscì l\'autobiografia. La scena accanto al fuoco, in cui è lui a dirlo subito a Crocco, è nostra: non sta in nessuna delle due versioni.'
        ],
        fonti: [DBI_SUMMA, DEL_ZIO + ', pp. 171–172', MASSARI, AUTOBIOGRAFIA, CASCELLA, CINNELLA + ', cap. VII', PINTO + ', «Cartelli e generali»']
      },
      c7_arch_coppa: {
        titolo: 'Come morì Coppa', etichetta: 'controverso',
        testo: [
          'Coppa, cioè Giovanni Fortunato di San Fele, fu ucciso nel 1863. Era giugno secondo Cinnella; Pinto dice soltanto l\'estate. Il 9 giugno un giornale di Napoli, «Il Popolo d\'Italia», lo dava già per morto. Su come morì i racconti sono almeno quattro.',
          'Nel manoscritto pubblicato da Cascella, Crocco racconta che Coppa attaccò una compagnia per puntiglio, e un suo uomo ci perse il fratello. Gli rinfacciò di aver «principiato dal delegato» e di aver ucciso il capitano contro la volontà di tutti, e gli sparò. Coppa ammazzò lui, e morì il giorno dopo. Crocco scrive di averlo lavato e sepolto con le sue mani.',
          'Ai giudici, nel 1872, Crocco disse un\'altra cosa: l\'aveva fatto fucilare lui, perché era troppo feroce. Cinnella non gli crede, e pensa che volesse ingraziarsi la corte.',
          'Francesco Fasanella, detto Tinna, disse di averlo ucciso lui: lo raccontò a un giornalista nel 1887. Pinto segue questa strada, e cita il suo interrogatorio del settembre 1863. Tinna, vice di Coppa, gli spara alle spalle; Crocco chiede al ferito se vuole vendetta, e quello dice di no; Tinna resta vivo e prende la banda.',
          '«Il Popolo d\'Italia», ristampato da Del Zio, scrive che si era fatto uccidere lui stesso da un compagno, per non morire piano di cancrena a un braccio.',
          'Di Giacomo, nel 1904, ne dà un\'altra ancora: un «famoso Michelangelo Coppa», arrestato e fucilato a Potenza nel maggio del 1864. Il nome e l\'anno non tornano con le altre fonti.',
          'In giro si legge anche il nome di un altro capo, Donato Tortora. Non l\'abbiamo verificato su nessuna fonte d\'epoca. In prefettura a Potenza, ancora nel 1865, c\'era un fascicolo sulla «presunta uccisione» di Tortora, Crocco e Coppa: gli altri due erano vivi.',
          'Nel racconto di Cascella, dunque, le morti del delegato e del capitano pesano anche su Coppa. Nell\'autobiografia pesano solo su Ninco Nanco. E della morte di Coppa, in quel libro, Crocco tace: lo chiama «sanguinario», ne ricorda la «ferocia», ma non dice che fine fece, né di averlo sepolto. Nel manoscritto invece lo difende: «non faceva male all\'uomo che si faceva i fatti suoi».',
          'Lo si diceva figlio illegittimo di un signore. A Rionero, scrive Pinto, si mormorava di uno dei fratelli Fortunato. È una voce, e una prova non c\'è.'
        ],
        fonti: [CASCELLA, AUTOBIOGRAFIA, CINNELLA + ', cap. VIII', PINTO + ', «Cartelli e generali» e «Sfida infernale»', DEL_ZIO + ', documento VI', GUIDA_PZ, DI_GIACOMO]
      },
      c7_arch_sequestri: {
        titolo: 'I sequestrati', etichetta: 'documentato',
        testo: [
          'Il ricatto di don Ignazio è per finta. Quelli veri stanno nella sentenza di Potenza. Il 3 giugno 1863 furono presi cinque di Sant\'Agata: Domenico d\'Anza, Giuseppe Carrillo, Gerardo Montemorra, Leonardo Manisco e Filomena Del Medico. Manisco fu ferito. Per riaverli si pagarono 5457 lire.',
          'A uno di loro tagliarono il lobo di un orecchio. La donna, al processo, disse che appena arrivato Crocco l\'aveva fatta liberare: «Che ne volete da sta poverella, mandatela». Il procuratore gli chiese perché non avesse liberato tutti. Lui rispose: «Bisogna vedere se ne aveva il potere».',
          'Vincenzo Giammatteo, di Barile, fu sequestrato e ucciso.',
          'Crocco ammette le «onerose taglie» imposte ai ricchi, e dice che servivano a mantenere gli uomini. Scrive pure che chi aveva pagato lui doveva spesso pagare anche i suoi sottocapi, e vedersi violare la famiglia. Tanta autorità da impedirlo, dice, non l\'aveva.',
          'Per Pinto i sequestri erano un\'industria: la sola banda di Masini prese almeno settanta persone. Racconta anche di Pasquale Saraceno, preso da Ninco Nanco e lasciato andare con la garanzia di Crocco: pagò Ninco Nanco, e poi dovette pagare pure Coppa.'
        ],
        fonti: [SENTENZA, AUTOBIOGRAFIA, CINNELLA + ', cap. VII', PINTO + ', «Cartelli e generali» e «Sfida infernale»']
      },
      c7_arch_catapano: {
        titolo: 'Catapano e Rendina', etichetta: 'controverso',
        testo: [
          'Il 4 novembre 1862, vicino a Santa Croce di Magliano, Crocco e Michele Caruso uccisero metà di una compagnia del 36° fanteria. Così il Dizionario Biografico. Crocco scrive che non se ne salvò «uno solo».',
          'Il capitano della compagnia, Giuseppe Rota, era stato garibaldino. Cinnella scrive che, ferito, si sparò per non farsi prendere. Pinto racconta che i prigionieri furono uccisi, e che Crocco si vantò di un\'azione guidata soprattutto da Michele Caruso.',
          'Il 12 marzo 1863, alla masseria Catapano, nel territorio di Melfi, la banda sorprese un drappello di cavalleggeri di Saluzzo. Il tenente Giacomo Bianchi fu ucciso e decapitato. Del Zio conta diciotto soldati, Crocco venti; altrove se ne leggono venticinque. Una lettera da Melfi, scritta tre giorni dopo, dice ventuno, con quindici morti e sei salvi. Tra i morti c\'era uno di Melfi, Ferdinando Palmieri, figlio di un cuoco. Anche sul posto non vanno d\'accordo: per Crocco fu un agguato in un sentiero nel bosco.',
          'Chi uccise Bianchi non è sicuro. Una sentenza militare, riportata da Del Zio, dà la testa tagliata a Teodoro Gioseffi. La lettera da Melfi accusa Coppa. Accusa Coppa anche una ricostruzione riportata da Cinnella: una pugnalata alla nuca, quando il tenente, già ferito, ne stava strozzando un altro. Furono tagliate la testa di Bianchi e quella di un vecchio sergente polacco, Michele Lechbischi. In un racconto finiscono inchiodate a un albero; Del Zio le mette su una tettoia, con una pietra tra i denti.',
          'Il 26 luglio, alla masseria Casella, dalle parti della Rendina, toccò agli uomini del tenente Borromeo: ventuno morti secondo Del Zio. Tra i capi nomina Crocco, Gioseffi, Schiavone, Caruso e Tortora. Borromeo si salvò: per Crocco e per Del Zio grazie al cavallo. Caruso, al suo processo, glielo disse in faccia in un altro modo: avrebbe potuto ucciderlo, e non l\'aveva fatto «perché n\'ebbi pietà».',
          'I fatti sono documentati, i numeri cambiano con chi li dà. Il posto di Carmine a Catapano, i suoi ordini, quello di risparmiare chi si arrendeva, Vituccio e Bastiano sono del gioco. Crocco scrive di essere rimasto nel bosco, ferito leggermente da uno scoppio del fucile. Lo dice solo lui.'
        ],
        fonti: [DEL_ZIO, DBI, DBI_MICHELE, AUTOBIOGRAFIA, CINNELLA + ', cap. VII', PINTO + ', «Cartelli e generali»']
      },
      c7_arch_vittime: {
        titolo: 'Gli altri morti', etichetta: 'documentato',
        testo: [
          'La sentenza di Potenza mette in conto a Crocco due donne uccise a Ruvo del Monte il 21 dicembre 1862, Grazia D\'Alessio e Maria Nicola Suozzi, e tre uccise a Ripacandida nella notte del 30 giugno 1863: Maria Giuditta Bonelli, Giovanna Spinazzola e Maria Michela Fusco.',
          'Per Ruvo, l\'accusa sostenne che D\'Alessio e Suozzi stavano con la banda, e che Crocco le uccise per gelosia insieme a un compagno. Lui diede la colpa a un altro capo, Nicola Mazzariello, a cui le due donne si erano rifiutate. La corte non gli credette.',
          'Per Ripacandida l\'accusa parlò di un portafogli rubato, e di Crocco e Tortora che inseguono le donne e sparano. Crocco negò. Pinto scrive che i testimoni confermarono.',
          'Dei ventuno cavalleggeri del 26 luglio Del Zio copia l\'elenco. Pietro Agliata, Luigi Cibrani, Nicodemo Garelli, Vincenzo Sais, Giovanni Magenti, Angelo Baschera, Vincenzo Ceci, Giovanni Medda, Agostino Bonetti, Ferdinando Prioveschi, Luigi Galli, Policarpio Govazzutti, Roberto Ruffino, Luigi Manzoni, Gregorio Antognini, Luigi Rosa, Luigi Candelli, Andrea Buzzi, Annibale Cairo, Luigi Rano, Giovanni Raffini.',
          'Pasquale Chicoli, ventisette anni, maggiore della guardia nazionale di Spinazzola, fu preso vivo il 9 marzo 1862. Del Zio scrive che gli tagliarono il mento, e che Crocco se lo mise al cappello. Pinto scrive che gli tagliarono il pizzetto, segno dei rivoluzionari, e che i briganti lo mostravano in giro. Il particolare del cappello lo dà solo Del Zio.',
          'Dall\'altra parte, Del Zio racconta di arresti, percosse e fucilazioni arbitrarie da parte dei soldati. Il primo ottobre 1862 vide fucilare otto prigionieri senza processo: sei erano feriti, e c\'erano ragazzi di quindici o sedici anni. Scrive che lo «mossero a compassione». Come si chiamavano non lo dice.',
          'Del Zio era medico dei distaccamenti militari e detestava i briganti. Questa pagina, contro l\'esercito che curava, è la sua.'
        ],
        fonti: [SENTENZA, DEL_ZIO + ', pp. 158, 163–164, 170–171', CINNELLA + ', cap. VII', PINTO + ', «Cartelli e generali»']
      },
      c7_arch_cifre: {
        titolo: 'I numeri dell\'inchiesta', etichetta: 'documentato',
        testo: [
          'Tra il maggio 1861 e il marzo 1863, in tutto il Mezzogiorno, la commissione conta 1038 briganti fucilati, 2413 morti negli scontri, 2768 arrestati e 932 che si erano presentati. Dell\'esercito, 21 ufficiali e 286 soldati morti.',
          'Del Zio riporta le stesse cifre come se riguardassero solo la Basilicata: è un errore. E si fermano al marzo 1863: la legge speciale doveva ancora venire.'
        ],
        fonti: [MASSARI, DEL_ZIO]
      },
      c7_arch_massari: {
        titolo: 'L\'inchiesta Massari', etichetta: 'documentato',
        testo: [
          'Nel dicembre del 1862 la Camera nominò nove deputati per studiare il brigantaggio. Il 3 maggio 1863 Giuseppe Massari lesse la relazione ai colleghi, a porte chiuse.',
          'Tra le cause mette per prima la miseria dei contadini, poi il malgoverno dei Borbone. Scrive che «Il brigantaggio diventa in tal guisa la protesta selvaggia e brutale della miseria contro antiche secolari ingiustizie.» Propone terre e strade, e insieme repressione e premi per chi cattura un capo: «il giorno in cui Crocco sapesse che la sua testa ha acquistato un valore, non se la sentirebbe più tanto sicura sulle spalle».',
          'Il Parlamento inasprì soprattutto la repressione. L\'inchiesta era fatta da una delle parti in guerra: anche questo va tenuto presente.'
        ],
        fonti: [MASSARI, DBI_MASSARI]
      },
      c7_arch_pica: {
        titolo: 'La legge Pica', etichetta: 'documentato',
        testo: [
          'Approvata nell\'agosto del 1863 con 174 voti contro 33, valeva nelle province dichiarate infestate, tra cui la Basilicata. Doveva durare fino a dicembre; fu prorogata fino a tutto il 1865.',
          'Mandava davanti ai tribunali militari le bande di almeno tre persone e chi le aiutava. Il governo, sentita una Giunta, poteva assegnare al domicilio coatto, fino a un anno, vagabondi e sospetti. Chi si presentava entro un mese aveva la pena ridotta. Pagava anche volontari, due lire al giorno a piedi e cinque a cavallo.',
          'Era una legge votata da un Parlamento, e non lo stato d\'assedio, in cui comandano i militari. Anche quello però c\'era stato, un anno prima: nell\'agosto del 1862 il generale La Marmora dichiarò le sedici province napoletane «in istato d\'assedio», e così restarono fino a novembre. Con la legge Pica, a Potenza si contano 1027 sentenze: 433 condannati, 358 assolti, gli altri non arrivarono a giudizio o furono rinviati.',
          'In meno di sei mesi, in Basilicata, duemilaquattrocento persone finirono in carcere come complici o sospette. Metà andò davanti ai giudici. Cinquecentoventicinque furono mandate al confino, e centoquaranta di queste erano donne. Settecentoquarantaquattro risultarono innocenti perfino del sospetto. Il conto è di Giacomo Racioppi, storico lucano e liberale, e il suo giudizio è durissimo: quella legge, «per estirpare un flagello», ne creò altri. Ma scrive anche che a chiederla era stata l\'opinione pubblica.',
          'Pinto ne mostra l\'altra faccia: molti liberali del Sud l\'avevano chiesta, e si sentirono sollevati.',
          'Dalla parte dei Borbone la condanna è politica. Pietro Calà Ulloa, che era stato ministro di Francesco II, nel 1867 scrive che la legge Pica e quella Crispi, «con l\'aria che hanno di misure da comitato di salute pubblica, non hanno fatto altro che offrire innumerevoli occasioni di vergognosi mercati». Accusa funzionari e generali di essersi fatti pagare per proteggere la gente.',
          'Crocco la nomina una volta sola. Dice che le bande trovarono aiuto per l\'odio del popolo contro i Piemontesi, «causa non ultima gli effetti della legge Pica».',
          'Se servì, dipende da chi racconta. Racioppi ne dubitava: tornati i confinati ai loro campi, le bande c\'erano ancora. Un secolo dopo Montanelli, in una storia d\'Italia per il grande pubblico, la chiude in una riga: «Per quanto arbitraria, questa legge si rivelò tuttavia efficace».'
        ],
        fonti: [PICA, DBI_PICA, LANDI, ASSEDIO, RACIOPPI + ', cap. XXI', MONTANELLI, CINNELLA + ', cap. VII', PINTO + ', «Cartelli e generali»', ULLOA, AUTOBIOGRAFIA]
      },
      c7_arch_rionero: {
        titolo: 'Le trattative di Rionero', etichetta: 'controverso',
        testo: [
          'Del Zio cita un ufficiale, Bourelly: un primo incontro il 25 agosto 1863, poi, il 7 settembre, Crocco che entra in paese disarmato con la bandiera italiana, e un salvacondotto di otto giorni del generale Fontana. Un giornale racconta il pranzo e gli evviva. Si presentarono in pochi; gli altri tornarono nei boschi.',
          'Anche l\'ingresso cambia con chi lo racconta. Per Bourelly Crocco era solo. Per Cinnella, che si basa su una lettera del generale Franzini, venne disarmato con i compagni più fidati: prese la bandiera, la baciò, pianse, e in ginocchio chiese perdono. Pinto fa sfilare Crocco, Ninco Nanco, Caruso e Tortora con una settantina di uomini, «armati di tutto punto», e aggiunge che Crocco promise la testa di Michele Caruso. La stessa sfilata sta in un opuscolo senza firma che Del Zio cita, ma come un libello, scritto contro certe famiglie. Lui si tiene al racconto di Bourelly.',
          'Perché, Crocco lo racconta in due modi. Nell\'autobiografia è un\'idea di un momento: chiede un salvacondotto e una tregua, e prima che arrivi la risposta ha già cambiato pensiero. Il pranzo e la bandiera non li nomina. Interrogato dai giudici, parla invece di un trattato concluso. Il generale prometteva la grazia del re, e l\'aveva detto a suo padre: a Natale avrebbe riabbracciato il figlio. Lui aveva già un dubbio, e poi seppe di un telegramma che lo dava per presentato senza condizioni.',
          'Chi gliel\'avesse detto non volle dirlo. Del Zio, che di solito gli dà del bugiardo, qui gli crede: secondo lui l\'avvertirono certi signori, a cui la resa non conveniva.',
          'Cinnella non crede che fosse tutta una sceneggiata. Forse lo fermarono i vecchi protettori, forse non si fidò: il motivo, dice, resta ignoto, e la trattativa fu condotta male. Per Pinto Crocco giocava, e i protettori c\'entravano. La beffa costò il posto al generale Fontana e al prefetto.',
          'Il Dizionario Biografico giudica scandaloso quell\'incontro. Chi sedesse a quale tavola, che cosa si dicesse in piazza e le condizioni rimandate a dopo la frutta li abbiamo inventati noi.'
        ],
        fonti: [DEL_ZIO + ', pp. 172–177', AUTOBIOGRAFIA, DBI, CINNELLA + ', cap. VII', PINTO + ', «Cartelli e generali»']
      },
      c7_arch_silenzi: {
        titolo: 'Quello che non scrive', etichetta: 'documentato',
        testo: [
          'Sul 1861 l\'autobiografia si ferma a lungo. Poi si dirada, ed è Crocco a dirlo: «dal 1862 al 1864 non ricordo i mille episodi della mia vita brigantesca, per cui mi sono limitato a citarne saltuariamente qualcuno».',
          'Quelli che sceglie sono quasi tutti scontri con i soldati. La sentenza del 1872 elenca altro. Sui sei uomini di Lavello del giugno 1862, nelle sue memorie, qui tace. Tace sulle due donne uccise a Ruvo nel dicembre dello stesso anno, e sulle tre di Ripacandida nel giugno del 1863. Tace sui sei uomini della forza pubblica morti a Calitri.',
          'Tace anche sui suoi. Come morì Coppa non lo dice. Di Ninco Nanco scrive soltanto che è morto, in un elenco di nomi. Tutte e due le morti le racconta invece, a lungo, nell\'altro manoscritto.',
          'Una spiegazione la dà lui, parlando di quello che ha scritto: «per vergogna mi mantengo spesso in un prudente riserbo». Se sia vergogna, memoria o calcolo, da qui non si può sapere.'
        ],
        fonti: [AUTOBIOGRAFIA, SENTENZA, CASCELLA, RIBOLLA]
      },
      c7_arch_pieghe: {
        titolo: 'Come la racconta il vecchio', etichetta: 'inventato',
        testo: [
          'In questo capitolo il vecchio può scegliere come raccontare tre cose: dov\'era a Catapano, quando seppe dei morti di Avigliano, se in banda c\'erano donne. Le risposte che lo scusano non le abbiamo inventate: le ha scritte o dette Crocco. Che a Catapano ci fosse, e che di Avigliano sapesse dalla sera stessa, lo fa dire il gioco: nessuna carta lo riporta.',
          'Sono nostri anche i momenti in cui si vede più grande, come nella cucina di don Ignazio o con Ninco Nanco tenuto per il collo. La «lezione» sta nel secondo manoscritto, che non dice quale fosse.',
          'È nostro il foglio della legge letto, saltato o bruciato davanti alla banda, con tutto quello che ne segue. Lo sconto per chi si presentava, invece, nella legge c\'era.'
        ],
        fonti: [AUTOBIOGRAFIA, CASCELLA, RIBOLLA, PICA]
      }
    },

    // =============================================================== schede
    schede: {
      c7_manutengolo: {
        nome: 'Il manutengolo', tipo: 'cosa', etichetta: 'documentato',
        nomi: ['manutengolo', 'manutengoli', 'Manutengoli'],
        testo: [
          'Chi aiutava i briganti: con il pane, un letto, la polvere, una notizia. Poteva essere un pastore o un sindaco, e farlo per amicizia, per paura o per guadagno.',
          'Dopo l\'agosto del 1863 si rischiavano i lavori forzati a vita.'
        ],
        immagine: disegno('c7_manutengolo', 'Un cesto di pane coperto da un panno, lasciato di notte sotto un albero al margine di un bosco.')
      },
      c7_taglia: {
        nome: 'La taglia', tipo: 'cosa', etichetta: 'documentato',
        nomi: ['una taglia'],
        testo: [
          'Il denaro promesso a chi cattura o uccide un ricercato.',
          'La stessa parola voleva dire anche il contrario: i soldi che una banda pretendeva da un paese o da un proprietario.'
        ],
        immagine: disegno('c7_taglia', 'Un avviso a stampa inchiodato a una porta, con sotto una borsa di monete; le scritte non si leggono.')
      },
      c7_legge_pica: {
        nome: 'La legge Pica', tipo: 'cosa', etichetta: 'documentato',
        nomi: ['legge Pica'],
        testo: [
          'Legge eccezionale contro il brigantaggio, dell\'agosto 1863. Prende il nome dal deputato che la propose, Giuseppe Pica.',
          'Affidava ai tribunali militari i briganti e chi li aiutava, anche se erano civili.'
        ],
        immagine: disegno('c7_legge_pica', 'Un foglio di legge stampato su un tavolo, con sopra una sciabola posata di traverso.')
      },
      c7_massari: {
        nome: 'L\'inchiesta Massari', tipo: 'cosa', etichetta: 'documentato',
        nomi: ['inchiesta Massari', 'Giuseppe Massari', 'Massari'],
        testo: [
          'La relazione che il deputato Giuseppe Massari lesse alla Camera nel maggio del 1863, a nome di una commissione mandata a studiare il brigantaggio.',
          'Metteva la miseria dei contadini al primo posto tra le cause.'
        ],
        immagine: disegno('c7_massari', 'Un signore in redingote legge da un fascicolo, in piedi; davanti a lui, in ombra, le teste dei colleghi seduti.')
      },
      c7_domicilio: {
        nome: 'Il domicilio coatto', tipo: 'cosa', etichetta: 'documentato',
        nomi: ['domicilio coatto'],
        testo: [
          'L\'obbligo di vivere in un luogo lontano da casa, sotto sorveglianza. Con la legge del 1863 si poteva darlo per sospetto, senza processo, fino a un anno.'
        ],
        immagine: disegno('c7_domicilio', 'Un fagotto e un paio di scarpe accanto a una porta chiusa, in una stanza nuda con una finestra.')
      },
      c7_brigantessa: {
        nome: 'La brigantessa', tipo: 'cosa', etichetta: 'documentato',
        nomi: ['brigantesse'],
        testo: [
          'Così furono chiamate le donne che vivevano con le bande. Alcune dissero di esserci state portate a forza; altre carte ne mostrano qualcuna con le armi in mano.',
          'Molte più donne furono processate senza essersi mai mosse da casa, per aver dato aiuto.'
        ],
        immagine: disegno('c7_brigantessa', 'Un fazzoletto da testa, un fucile e un paio di stivali posati su una sella.')
      },
      c7_cavalleggeri: {
        nome: 'I cavalleggeri', tipo: 'cosa', etichetta: 'documentato',
        nomi: ['cavalleggeri'],
        testo: ['Soldati a cavallo dell\'esercito italiano, mandati contro le bande che si spostavano in fretta. Quelli di questo capitolo erano del reggimento di Saluzzo.'],
        immagine: disegno('c7_cavalleggeri', 'Un soldato a cavallo visto di spalle, col mantello, su una strada di pianura.')
      },
      c7_tito: {
        nome: 'Maria Giovanna Tito', tipo: 'persona', etichetta: 'documentato',
        nomi: ['Maria Giovanna Tito', 'Maria Giovanna'],
        testo: [
          'Di Ruvo del Monte, visse nella banda di Crocco. Per gli storici è lei la compagna di Crocco di cui il generale Borjes scrive nel diario, nel 1861. Della sua vita si sa pochissimo.',
          'Le parole e i compiti che ha in questo gioco sono inventati.'
        ],
        immagine: disegno('c7_tito', 'Una giovane donna col fazzoletto in testa e una coperta sulle spalle, in piedi al buio, che ascolta.')
      },
      c7_filomena: {
        nome: 'Filomena Pennacchio', tipo: 'persona', etichetta: 'documentato',
        nomi: ['Filomena Pennacchio', 'Filomena', 'Pennacchio'],
        testo: [
          'Nata a San Sossio Baronia nel 1841, orfana, stava con il capobanda Giuseppe Schiavone.',
          'Se lo seguì per forza o per scelta è discusso.'
        ],
        immagine: disegno('c7_filomena', 'Una giovane donna a cavallo, coi capelli raccolti, che tiene le redini con una mano sola.')
      },
      c7_giuseppina: {
        nome: 'Giuseppina Vitale', tipo: 'persona', etichetta: 'documentato',
        nomi: ['Giuseppina Vitale', 'Giuseppina'],
        testo: [
          'Nata a Bisaccia nel 1841, bottegaia. Stava con Agostino Sacchitiello, capobanda del suo paese.',
          'Si racconta che il padre l\'avesse ceduta per un cavallo, ma è una storia incerta.'
        ],
        immagine: disegno('c7_giuseppina', 'Una giovane donna inginocchiata su una coperta, che mette in fila delle cartucce.')
      },
      c7_schiavone: {
        nome: 'Giuseppe Schiavone', tipo: 'persona', etichetta: 'documentato',
        nomi: ['Giuseppe Schiavone', 'Schiavone'],
        testo: [
          'Di Sant\'Agata di Puglia, nato nel 1838, soldato borbonico e poi capobanda. Il Dizionario Biografico lo dice meno brutale di altri.'
        ],
        immagine: disegno('c7_schiavone', 'Un giovane capobanda in giacca corta e stivali, il cappello in mano, accanto al cavallo.')
      },
      c7_sacchitiello: {
        nome: 'I Sacchitiello', tipo: 'persona', etichetta: 'documentato',
        nomi: ['Agostino Sacchitiello', 'Sacchitiello'],
        testo: ['Agostino e Vito, fratelli, di Bisaccia, in Irpinia. Nel 1862 Agostino comandava una banda numerosa: si legge di centosessanta uomini, ma la fonte è debole.'],
        immagine: disegno('c7_sacchitiello', 'Due uomini che si somigliano, coi fucili a tracolla, all\'ingresso di un bosco.')
      },
      c7_teodoro: {
        nome: 'Caporal Teodoro', tipo: 'persona', etichetta: 'documentato',
        nomi: ['Teodoro Gioseffi', 'caporal Teodoro', 'Teodoro', 'Gioseffi'],
        testo: [
          'Teodoro Gioseffi, di Barile, nato nel 1825. Prima di darsi alla macchia faceva il guardiano dei campi.',
          'Lo chiamavano caporal Teodoro.'
        ],
        immagine: disegno('c7_teodoro', 'Un uomo sui quarant\'anni, asciutto, con la barba corta e il fucile appoggiato alla spalla.')
      },
      c7_michele_caruso: {
        nome: 'Michele Caruso', tipo: 'persona', etichetta: 'documentato',
        nomi: ['Michele Caruso'],
        testo: [
          'Di Torremaggiore, salariato agricolo, poi capo di una banda di un centinaio di uomini a cavallo nella pianura di Foggia.',
          'Porta lo stesso cognome di Giuseppe Caruso di Atella, ma non risulta che fossero parenti.'
        ],
        immagine: disegno('c7_michele_caruso', 'Un cavaliere col mantello fermo in una pianura vuota, la banda lontana dietro di lui.')
      },
      c7_tortora: {
        nome: 'Donato Tortora', tipo: 'persona', etichetta: 'documentato',
        nomi: ['Donato Tortora'],
        testo: ['Mandriano di Ripacandida, ex soldato, capobanda. Alcune carte lo chiamano Donato Antonio Fortuna, e Tortora sarebbe il soprannome.'],
        immagine: disegno('c7_tortora', 'Un uomo robusto con la giacca di pelle di pecora e un cappello a tesa larga.')
      },
      c7_bianchi: {
        nome: 'Giacomo Bianchi', tipo: 'persona', etichetta: 'documentato',
        nomi: ['Giacomo Bianchi'],
        testo: ['Tenente dei cavalleggeri di Saluzzo. Nel marzo del 1863 comandava il drappello della masseria Catapano. Secondo lo storico Cinnella aveva già combattuto in Crimea.'],
        immagine: disegno('c7_bianchi', 'Un giovane ufficiale di cavalleria in piedi accanto al cavallo, che si infila un guanto.')
      },
      c7_fontana: {
        nome: 'Ludovico Fontana', tipo: 'persona', etichetta: 'documentato',
        nomi: ['generale Fontana'],
        testo: ['L\'ufficiale dell\'esercito italiano che nel settembre del 1863 trattò con le bande a Rionero, e firmò il salvacondotto. Quando le bande tornarono nei boschi perse il comando.'],
        immagine: disegno('c7_fontana', 'Un generale seduto a capotavola, con una carta davanti e la mano ferma sopra.')
      },
      c7_catapano: {
        nome: 'Masseria Catapano', tipo: 'luogo', etichetta: 'documentato',
        nomi: ['masseria Catapano', 'Catapano'],
        testo: ['Una masseria nel territorio di Melfi.'],
        immagine: disegno('c7_catapano', 'Una grande casa di campagna isolata, con un muretto e una strada bianca che le passa accanto.')
      },
      c7_prospero: {
        nome: 'Prospero e Filippa', tipo: 'persona', etichetta: 'inventato',
        nomi: ['Prospero', 'Filippa'],
        testo: ['Personaggi inventati dal gioco: un pastore che porta il pane alla banda, e sua moglie. Gente così, nelle carte dei processi, ce n\'è moltissima, quasi sempre soltanto un nome.'],
        immagine: disegno('c7_prospero', 'Un pastore con la giacca di pelle di pecora e una donna col sacco in spalla, davanti a una casa di pietra.')
      },
      c7_zaccaria: {
        nome: 'Zaccaria', tipo: 'persona', etichetta: 'inventato',
        nomi: ['Zaccaria'],
        testo: ['Personaggio inventato dal gioco: un caposquadra della banda, stato soldato, che tiene il conto della roba presa.'],
        immagine: disegno('c7_zaccaria', 'Un uomo sui trentacinque anni, dritto come un soldato, avvolto in un mantello troppo buono per lui.')
      },
      c7_vituccio: {
        nome: 'Vituccio', tipo: 'persona', etichetta: 'inventato',
        nomi: ['Vituccio'],
        testo: ['Personaggio inventato dal gioco: il più giovane della banda. Ragazzi della sua età tra i briganti ce n\'erano davvero.'],
        immagine: disegno('c7_vituccio', 'Un ragazzo di sedici anni seduto su una pietra, che pulisce un fucile più lungo delle sue gambe.')
      },
      c7_bastiano: {
        nome: 'Bastiano', tipo: 'persona', etichetta: 'inventato',
        nomi: ['Bastiano'],
        testo: ['Personaggio inventato dal gioco: l\'uomo che governa i cavalli della banda.'],
        immagine: disegno('c7_bastiano', 'Un uomo anziano e magro che asciuga un cavallo con un pugno di paglia.')
      },
      c7_ignazio: {
        nome: 'Don Ignazio', tipo: 'persona', etichetta: 'inventato',
        nomi: ['don Ignazio', 'Don Ignazio'],
        testo: ['Personaggio inventato dal gioco: un proprietario che è ufficiale della guardia nazionale e aiuta la banda. Non è il ritratto di una persona reale.'],
        immagine: disegno('c7_ignazio', 'Un signore in panciotto, col tovagliolo ancora al collo, che tiene aperta la porta della cucina.')
      }
    },

    // ================================================================= nodi
    // Un albero di episodi: c7_apertura → c7_mappa → c7_fine_*. Obbligati: farina, Catapano,
    // legge, Rionero. Il finale lo decide il foglio della legge (c7_foglio), insieme a come
    // Carmine ha trattato i suoi fino a lì.
    nodi: {

      c7_apertura: {
        tipo: 'narrazione', luogo: 'Portoferraio, il carcere', anno: 'primi anni del Novecento', titolo: 'Fuochi piccoli',
        immagine: vignetta('portoferraio'),
        testo: [
          'Stamattina fa freddo e il signore si è tenuto il cappotto. «E d\'inverno, tutti quegli uomini, come li teneva?»',
          'Male. Nelle mie carte ho scritto che eravamo duemilacentottanta. La notte, qui dentro, li riconto, e certe notti sono di più. Ma tanta gente in un bosco accende tanti fuochi, e il fumo si vede dai paesi. Allora ci si divise: sei gruppi grossi e una ventina di bande piccole. I fuochi si facevano dentro una buca, e si spegnevano prima di giorno.',
          'Per due anni poi è stato quasi sempre uguale: trovare da mangiare, e non farsi trovare.'
        ],
        prossimo: 'c7_mappa'
      },

      c7_mappa: {
        tipo: 'mappa', luogo: 'Portoferraio, il carcere', anno: 'primi anni del Novecento', titolo: 'Due anni di bosco',
        immagine: vignetta('portoferraio'),
        testo: [
          { se: { non: { uno: [{ episodio: 'c7_ep_farina' }, { episodio: 'c7_ep_catapano' }, { episodio: 'c7_ep_donne' }] } }, testo: 'Quei due anni mi tornano a pezzi, e non in ordine. In qualche pezzo sono a cavallo e mi vedo da fuori, più alto di com\'ero. «Cominci da dove vuole», dice il signore.' },
          { se: { tutti: [{ uno: [{ episodio: 'c7_ep_farina' }, { episodio: 'c7_ep_catapano' }, { episodio: 'c7_ep_donne' }] }, { non: { episodio: 'c7_ep_legge' } }] }, testo: 'Il signore ha fatto una riga in mezzo alla pagina: di qua quello che dico io, di là quello che dicono le carte. Io chiudo gli occhi e guardo che cos\'altro c\'è.' },
          { se: { tutti: [{ episodio: 'c7_ep_legge' }, { non: { episodio: 'c7_ep_rionero' } }] }, testo: '«Dopo la legge viene Rionero», dice il signore. Ha contato i mesi sulle dita, sotto il tavolo. Io non ho fretta di arrivarci.' },
          { se: { episodio: 'c7_ep_rionero' }, testo: 'Resta la sera che tornammo da Rionero. Quella me la ricordo bene, e non ne ho voglia.' }
        ],
        episodi: [
          { id: 'c7_ep_farina', titolo: 'La farina', nota: 'Il primo inverno. Bisogna mangiare, e qualcuno deve andare a prendere.', vai: 'c7_inverno', obbligato: true },
          { id: 'c7_ep_catapano', titolo: 'Catapano', nota: 'Dodici marzo 1863. Una strada, e chi ci deve passare.', vai: 'c7_dove', obbligato: true },
          { id: 'c7_ep_donne', titolo: 'La fotografia', nota: 'Tre donne in posa. Il signore vuole sapere se le conosco.', vai: 'c7_donne' },
          { id: 'c7_ep_spia', titolo: 'Quanto pane', nota: 'I soldati trovano la grotta. Chi ha parlato?', vai: 'c7_grotta', dopo: ['c7_ep_farina'] },
          { id: 'c7_ep_biglietto', titolo: 'La cucina di don Ignazio', nota: 'Un signore mi chiede di ricattarlo.', vai: 'c7_biglietto', dopo: ['c7_ep_farina'] },
          { id: 'c7_ep_avigliano', titolo: 'Quelli di Avigliano', nota: 'Vennero a trattare. Li ricevette Ninco Nanco.', vai: 'c7_delegati', dopo: ['c7_ep_catapano'] },
          { id: 'c7_ep_legge', titolo: 'Il foglio', nota: 'Agosto 1863. Una legge fatta per noi, da leggere ad alta voce.', vai: 'c7_rendina', obbligato: true, dopo: ['c7_ep_catapano', 'c7_ep_farina'] },
          { id: 'c7_ep_rionero', titolo: 'Otto giorni', nota: 'A tavola con un generale, al paese mio.', vai: 'c7_salvacondotto', obbligato: true, dopo: ['c7_ep_legge'] }
        ],
        esci: 'Gli racconto la sera che tornammo',
        prossimo: [
          { se: { flag: 'c7_patto' }, vai: 'c7_fine_patto' },
          { se: { flag: 'c7_paura' }, vai: 'c7_fine_paura' },
          { vai: 'c7_fine_taciuto' }
        ]
      },

      // ----------------------------- c7_ep_farina, «La farina» (obbligato)
      c7_inverno: {
        tipo: 'ordine_dato', luogo: 'Bosco di Monticchio', anno: 'inverno 1861–62', titolo: 'La farina',
        immagine: vignetta('c7_inverno'),
        testo: [
          'Con me erano rimaste quasi cinquecento persone, quaranta cavalli e più di cento cani. I feriti stavano in una grotta con due uscite. A gennaio finì la farina.',
          'Chiamai i capi. Ninco Nanco, il mio luogotenente, una cosa la faceva subito e ci pensava dopo. Caruso aspettava che avessero parlato gli altri. Dove era passato una volta ci tornava al buio.',
          'C\'era pure Zaccaria, un caposquadra, stato soldato come me. Segnava la roba che entrava, e i conti gli tornavano sempre. Le masserie piccole erano le più vicine. «Con chi vado vado», disse. «Basta che mi si dice come.»'
        ],
        persone: ['ninco_nanco', 'caruso', 'io'],
        compiti: [
          { id: 'roba', etichetta: 'andare a prendere la farina', frase: 'vai con Zaccaria nelle masserie a prendere la farina', frase_io: 'vado con Zaccaria nelle masserie a prendere la farina', unico: true },
          { id: 'cavalli', etichetta: 'portare i cavalli al pascolo', frase: 'porti i cavalli giù al fiume, dove c\'è erba', frase_io: 'porto i cavalli giù al fiume, dove c\'è erba', unico: true },
          { id: 'feriti', etichetta: 'restare coi feriti', frase: 'resti alla grotta coi feriti', frase_io: 'resto alla grotta coi feriti' }
        ],
        modi: [
          { id: 'nessuno', etichetta: 'senza toccare nessuno', frase: 'e non si tocca nessuno' },
          { id: 'mezza', etichetta: 'lasciandone metà', frase: 'e metà gliela lasci' }
        ],
        obbligatori: ['roba'],
        repliche: {
          ninco_nanco: {
            roba: '«E se dicono di no?»',
            cavalli: '«Le bestie. Va bene, mangiano pure loro.»',
            feriti: '«A fare che, la balia?» Però ci va, e si porta l\'acqua.'
          },
          caruso: {
            roba: '«So io da che parte si entra.»',
            cavalli: '«Al fiume ci sono tre posti buoni. Li conosco.»',
            feriti: 'Fa il giro della grotta, prova la seconda uscita. «Si passa», dice.'
          }
        },
        esiti: [
          { se: { assegna: { io: 'roba' } },
            testo: [
              'Andai io, con Zaccaria e una trentina di uomini. Era una masseria piccola: due vecchi, un mulo, un cane legato. Quando si entra in trenta nessuno discute. Il vecchio contava a voce bassa i sacchi che uscivano, e arrivò a nove.',
              'Zaccaria staccò un mantello da un chiodo. Era un mantello buono. Lo vidi, e gli dissi di sbrigarsi a caricare.',
              FERITI
            ],
            effetti: [{ flag: 'c7_visto' }, { memoria: 'Un vecchio che conta i sacchi che escono.' }] },
          { se: { uno: [{ tutti: [{ assegna: { ninco_nanco: 'roba' } }, { modo: { ninco_nanco: 'mezza' } }] }, { tutti: [{ assegna: { caruso: 'roba' } }, { modo: { caruso: 'mezza' } }] }] },
            testo: [
              { se: { assegna: { ninco_nanco: 'roba' } }, testo: 'Ninco Nanco disse che metà era una parola da farmacista. Ma l\'ordine lo sentirono tutti, e partirono di notte, lui e Zaccaria con una trentina di uomini.' },
              { se: { assegna: { caruso: 'roba' } }, testo: 'Partirono di notte, Caruso e Zaccaria con una trentina di uomini. La metà, l\'avevano sentito tutti.' },
              FERITI
            ],
            effetti: [{ flag: 'c7_mezza' }, { qualita: ['cuore', 1] }] },
          { se: { uno: [{ tutti: [{ assegna: { ninco_nanco: 'roba' } }, { modo: { ninco_nanco: 'nessuno' } }] }, { tutti: [{ assegna: { caruso: 'roba' } }, { modo: { caruso: 'nessuno' } }] }] },
            testo: [
              { se: { assegna: { ninco_nanco: 'roba' } }, testo: '«Nessuno», ripeté Ninco Nanco, e guardò Zaccaria per essere sicuro che avesse sentito pure lui. Partirono di notte.' },
              { se: { assegna: { caruso: 'roba' } }, testo: 'Caruso disse di sì con la testa. Zaccaria chiese se *nessuno* voleva dire nemmeno il cane. Partirono di notte.' },
              FERITI
            ],
            effetti: [{ flag: 'c7_nessuno' }] },
          { testo: [
              { se: ALTRO_MODO, testo: 'Partirono di notte, in una trentina. Zaccaria, passandomi accanto, domandò se quello che avevo detto all\'altro valeva pure per loro. «Sbrigatevi», gli dissi.' },
              { se: { non: ALTRO_MODO }, testo: 'Partirono di notte, in una trentina. Zaccaria, passandomi accanto, aspettò un momento, nel caso avessi altro da dire. Non avevo altro.' },
              FERITI
            ],
            effetti: [{ flag: 'c7_vecchio_morto' }, { qualita: ['cuore', -1] }] }
        ],
        prossimo: 'c7_ritorno'
      },

      c7_ritorno: {
        tipo: 'scelta', luogo: 'Bosco di Monticchio', anno: 'inverno 1861–62', titolo: 'Nove sacchi',
        effetti: [{ archivio: 'c7_arch_bande' }],
        testo: [
          { se: { flag: 'c7_visto' }, testo: 'Arrivammo che faceva giorno. Zaccaria si mise dritto e fece rapporto lo stesso, anche se c\'ero stato pure io. «Nove sacchi, due maiali, un mulo. Dati con le buone.»' },
          { se: { non: { flag: 'c7_visto' } }, testo: 'Tornarono che faceva giorno. Zaccaria si mise dritto e fece rapporto. «Nove sacchi, due maiali, un mulo. Ce li hanno dati con le buone.»' },
          { se: { flag: 'c7_mezza' }, testo: '«E altri nove li abbiamo lasciati», aggiunse, come se gli facesse male un dente.' },
          { se: { flag: 'c7_vecchio_morto' }, testo: 'Aveva addosso un mantello buono, che la sera prima non aveva. Davanti mancava la fibbia, strappata via con un pezzo di panno.' },
          { se: { uno: [{ flag: 'c7_mezza' }, { flag: 'c7_nessuno' }] }, testo: 'Aveva addosso un mantello buono, che la sera prima non aveva.' },
          'Contai i sacchi. L\'ultimo era mezzo vuoto, con un buco in fondo. «I topi», disse.',
          { se: { detto: ['notte', 'bugia'] }, testo: 'Io da ragazzo, a un massaro, avevo detto: il lupo.' },
          'Ninco Nanco comparve più tardi, per conto suo, con le braccia rosse fino al gomito. Non spiegò niente a nessuno.'
        ],
        opzioni: [
          { id: 'credo', etichetta: '«Bene. Distribuite.»',
            testo: ['Si fece il pane sulle pietre. Quella mattina mangiarono tutti, e nessuno parlò d\'altro.'],
            effetti: [{ flag: 'c7_non_ho_chiesto' }, { legame: ['c7_zaccaria', 1] }, { qualita: ['banda', 1] }] },
          { id: 'mantello', etichetta: '«E quel mantello, Zaccarì?»',
            testo: [
              { se: { flag: 'c7_visto' }, testo: '«L\'avete visto pure voi», disse. Era vero. Lo lasciai andare.' },
              { se: { flag: 'c7_vecchio_morto' }, testo: '«Un regalo», disse, e con la mano coprì lo strappo. Vidi la mano, e lui si accorse che l\'avevo vista. Dietro c\'erano quasi cinquecento persone che aspettavano la farina. Dissi di distribuire.' },
              { se: { flag: 'c7_mezza' }, testo: '«Ce n\'era uno solo», disse. «Come facevo a lasciargliene metà?»' },
              { se: { flag: 'c7_nessuno' }, testo: '«Stava appeso», disse. «Mi avete detto di non toccare nessuno. Il mantello non è nessuno.»' }
            ],
            effetti: [{ flag: 'c7_chiesto' }, { legame: ['c7_zaccaria', -1] }, { qualita: ['testa', 1] }] },
          { id: 'sangue', etichetta: '«Ninco, di chi è quel sangue?»',
            testo: ['Si guardò le braccia. «Dei maiali», disse. «Li volevate vivi?» Li aveva scannati lui, dietro la grotta, perché nessuno ci pensava. Risero tutti, e io con loro. Zaccaria più degli altri.'],
            effetti: [{ flag: 'c7_non_ho_chiesto' }, { legame: ['ninco_nanco', -1] }, { qualita: ['testa', -1] }] }
        ],
        prossimo: 'c7_carte_viveri'
      },

      c7_carte_viveri: {
        tipo: 'carte', titolo: 'Con le buone', anno: '1861–1863', immagine: vignetta('carte'),
        intro: ['«Con le buone», ripete il signore, e cerca nella cartella.'],
        voci: [
          { chi: 'Carmine Crocco', fonte: 'Autobiografia, 1903', tono: 'indulgente', etichetta: 'controverso',
            testo: ['Racconta che bestie e vino si prendevano nelle masserie, e scrive: «chi pagava era il piombo».'] },
          { chi: 'Corte d\'assise di Potenza', fonte: 'Sentenza dell\'11 settembre 1872; la deposizione in E. Cinnella, 2010', tono: 'accusatorio', etichetta: 'documentato',
            testo: ['Il 3 giugno 1863 cinque persone di Sant\'Agata, tra cui una donna, Filomena Del Medico, furono tenute finché non arrivarono 5457 lire. Uno dei cinque, Leonardo Manisco, fu ferito. La donna raccontò ai giudici che Crocco l\'aveva fatta lasciare subito.'] },
          { chi: 'Questa partita', tono: 'neutro', etichetta: 'inventato',
            testo: [
              { se: { flag: 'c7_visto' }, testo: 'Nove sacchi e un mantello, presi a due vecchi. Carmine c\'era.' },
              { se: { flag: 'c7_mezza' }, testo: 'Nove sacchi presi e nove lasciati, dice Zaccaria.' },
              { se: { flag: 'c7_nessuno' }, testo: 'Nove sacchi, con l\'ordine di non toccare nessuno. Zaccaria dice che è andata così.' },
              { se: { flag: 'c7_vecchio_morto' }, testo: 'Nove sacchi. A chi partiva, Carmine non ha detto come andavano presi. Zaccaria dice con le buone.' }
            ] }
        ],
        sblocca: ['c7_arch_manutengoli', 'c7_arch_sequestri'], prossimo: 'c7_mappa'
      },

      // ----------------------------------------- c7_ep_spia, «Quanto pane»
      c7_grotta: {
        tipo: 'narrazione', luogo: 'Bosco di Monticchio', anno: 'inverno 1861–62', titolo: 'Undici',
        testo: [
          'I bersaglieri, la fanteria che va di corsa, vennero una settimana dopo i sacchi, una mattina di nebbia. Andarono dritti alla grotta, senza cercare.',
          'Dall\'altra uscita passò chi poteva camminare. Undici feriti no. Li caricarono su un carro. In vita mia poi di carceri ne ho girate parecchie, e nessuno di quegli undici l\'ho mai incontrato.',
          'Il nome della spia lo fece Zaccaria: Prospero, un pastore che da un pezzo ci portava il pane. «L\'altro ieri contava i feriti. L\'ho visto io.»',
          'Le spie si fucilavano. Prospero lo sapeva come noi. Quando vide arrivare i miei stava mungendo: finì, coprì il secchio e porse le mani.'
        ],
        prossimo: 'c7_spia'
      },

      c7_spia: {
        tipo: 'ordine_dato', luogo: 'Bosco di Monticchio', anno: 'inverno 1861–62', titolo: 'Quanto pane',
        immagine: vignetta('c7_prospero'),
        testo: [
          '«I feriti li ho contati, sì», disse Prospero. «Se no quanto pane portavo?»',
          'Zaccaria aveva già la corda in mano. L\'altro che avevo lì era Vituccio. Aveva sedici anni, puliva i fucili, e il pane di Prospero lo mangiava ogni giorno. Guardava per terra.',
          { se: { flag: 'c7_vituccio_morto' }, testo: 'È lo stesso della strada di Catapano. Qui è ancora vivo, e per questo ci torno.' },
          'La casa di Prospero stava più su, a mezz\'ora. La strada tra la grotta e le masserie non l\'aveva più fatta nessuno, dalla notte dei sacchi.'
        ],
        persone: ['c7_zaccaria', 'c7_vituccio', 'io'],
        compiti: [
          { id: 'fucila', etichetta: 'fucilarlo', frase: 'lo porti nel bosco e lo fucili', solo: ['c7_zaccaria', 'c7_vituccio'], unico: true },
          { id: 'strada', etichetta: 'rifare la strada della grotta', frase: 'rifai la strada fino alla grotta e guardi per terra', frase_io: 'rifaccio la strada fino alla grotta e guardo per terra', unico: true },
          { id: 'casa', etichetta: 'cercare in casa sua', frase: 'vai a casa sua e cerchi se ha soldi', frase_io: 'vado a casa sua a cercare se ha soldi', unico: true },
          { id: 'guardia', etichetta: 'restare con lui', frase: 'resti qui con lui e aspetti', frase_io: 'resto qui con lui' }
        ],
        repliche: {
          c7_zaccaria: {
            fucila: '«Subito.»',
            strada: '«A fare che? È fango.» Però è già in piedi, e non vuole compagnia.',
            casa: '«Se li ha nascosti li trovo.»',
            guardia: '«Aspettare che cosa?» Si siede, con la corda sulle ginocchia.'
          },
          c7_vituccio: {
            fucila: 'Non risponde. Prende il fucile dalla parte sbagliata, poi lo gira.',
            strada: '«Vado.» Corre.',
            casa: '«C\'è la moglie, là», dice. Ma va.',
            guardia: 'Si siede accanto a Prospero. Dopo un po\' gli allenta la corda, e crede che non lo veda.'
          }
        },
        esiti: [
          // Zaccaria fucila
          { se: { tutti: [{ assegna: { c7_zaccaria: 'fucila' } }, { uno: [{ assegna: { c7_vituccio: 'strada' } }, { assegna: { io: 'strada' } }] }] },
            testo: [
              { se: { assegna: { c7_vituccio: 'strada' } }, testo: 'Si sentirono due colpi, vicini. Zaccaria tornò arrotolando la corda. Vituccio arrivò un\'ora dopo, di corsa, col pugno chiuso. Dentro c\'era farina, sporca di terra. «Ce n\'è una riga», disse. «Dalla masseria fino a qua.» Poi vide la corda.' },
              { se: { assegna: { io: 'strada' } }, testo: 'Per terra c\'era una riga di farina. Partiva dalla masseria e arrivava alla grotta, mezza mangiata dagli uccelli. Il sacco bucato. I soldati avevano camminato dietro al nostro pane. Ero ancora chinato quando sentii due colpi, vicini.' },
              'La spia non c\'era mai stata. Prospero fu sepolto sotto una quercia, prima di notte. Zaccaria disse che lui, del sacco, non si era accorto.'
            ],
            effetti: [{ flag: 'c7_prospero_morto' }, { flag: 'c7_farina' }, { tratto: 'temuto' }, { qualita: ['paura', 1] }, { memoria: 'Una riga di farina, e due colpi.' }] },
          { se: { assegna: { c7_zaccaria: 'fucila' } },
            testo: [
              'Si sentirono due colpi, vicini. Zaccaria tornò arrotolando la corda. Prospero fu sepolto sotto una quercia, prima di notte.',
              CASA_VUOTA,
              { se: { assegna: { c7_vituccio: 'guardia' } }, testo: 'Vituccio, rimasto senza nessuno da guardare, raccolse il secchio.' },
              'Quella sera si mangiò l\'ultimo pane che aveva portato.'
            ],
            effetti: [{ flag: 'c7_prospero_morto' }, { tratto: 'temuto' }, { qualita: ['paura', 1] }, { memoria: 'L\'ultimo pane di Prospero lo mangiammo la sera stessa.' }] },
          // Vituccio ha troppa paura di Carmine per disubbidire
          { se: { tutti: [{ assegna: { c7_vituccio: 'fucila' } }, { qualita: ['paura', '>=', 8] }] },
            testo: [
              'Se ne andarono tra gli alberi, Prospero davanti e il ragazzo dietro. Il colpo si sentì subito. Un altro, forse, ci avrebbe pensato. Lui aveva più paura di me che di quello.',
              'Tornò con la corda in mano e le scarpe sporche di terra. Prospero l\'aveva sotterrato da solo. Non chiese da mangiare, e da allora faceva le cose prima che gliele dicessi.',
              { se: { assegna: { io: 'strada' } }, testo: 'Io intanto, sulla strada, avevo visto del bianco per terra. Quando sentii il colpo mi dissi che era brina, e tornai indietro.' }
            ],
            effetti: [{ flag: 'c7_prospero_morto' }, { flag: 'c7_vituccio_duro' }, { tratto: 'temuto' }, { qualita: ['paura', 1] }, { memoria: 'Vituccio con le scarpe sporche di terra.' }] },
          // Vituccio spara per aria
          { se: { assegna: { c7_vituccio: 'fucila', io: 'strada' } },
            testo: [
              'Per terra c\'era una riga di farina. Partiva dalla masseria e arrivava alla grotta, mezza mangiata dagli uccelli. Il sacco bucato. I soldati avevano camminato dietro al nostro pane.',
              'Ero ancora chinato quando sentii un colpo. Uno solo.'
            ],
            effetti: [{ flag: 'c7_prospero_salvo' }, { flag: 'c7_farina' }],
            prossimo: 'c7_colpo' },
          { se: { assegna: { c7_vituccio: 'fucila' } },
            testo: [
              'Se ne andarono tra gli alberi, Prospero davanti e il ragazzo dietro. Passò più tempo di quanto ce ne voleva. Poi si sentì un colpo. Uno solo.',
              { se: { assegna: { c7_zaccaria: 'strada' } }, testo: 'Dalla strada Zaccaria tornò dicendo che c\'era fango e basta. Aveva le ginocchia bianche. Pensai alla brina.' },
              { se: { assegna: { c7_zaccaria: 'casa' } }, testo: 'Zaccaria tornò dalla casa con sei piastre d\'argento. «Sotto il materasso», disse.' },
              CASA_VUOTA
            ],
            effetti: [{ flag: 'c7_prospero_salvo' }],
            prossimo: 'c7_colpo' },
          // la verità arriva in tempo
          { se: { uno: [{ assegna: { c7_vituccio: 'strada' } }, { assegna: { io: 'strada' } }] },
            testo: [
              { se: { assegna: { c7_vituccio: 'strada' } }, testo: 'Vituccio tornò di corsa, col pugno chiuso. Dentro c\'era farina, sporca di terra. «Ce n\'è una riga», disse. «Dalla masseria fino a qua. La vede pure un cieco.»' },
              { se: { assegna: { io: 'strada' } }, testo: 'Per terra c\'era una riga di farina, mezza mangiata dagli uccelli. Partiva dalla masseria e arrivava alla grotta. Tornai con un pugno di quella, e lo aprii davanti a tutti.' },
              { se: { assegna: { c7_zaccaria: 'casa' } }, testo: 'Zaccaria intanto era tornato con sei piastre d\'argento, trovate, diceva, sotto il materasso. Le guardammo tutti. Se le rimise in tasca lui, senza che glielo dicessi.' },
              'Era il sacco bucato. I soldati avevano camminato dietro al nostro pane, e la spia non c\'era mai stata.',
              'Prospero fu slegato. Si strofinò i polsi e andò a vedere se il latte era ancora buono. Il giorno dopo era sparito, lui e le pecore.'
            ],
            effetti: [{ flag: 'c7_prospero_libero' }, { flag: 'c7_farina' }, { legame: ['c7_vituccio', 2] }, { qualita: ['cuore', 1] }, { memoria: 'Un pugno di farina sporca, e un uomo slegato.' }] },
          // rapporti falsi
          { se: { assegna: { c7_zaccaria: 'strada' } },
            testo: ['Zaccaria ci mise molto. «Fango», disse. «Non c\'è niente.» Aveva le ginocchia bianche. Pensai alla brina.', CASA_VUOTA],
            effetti: [{ flag: 'c7_ginocchia' }],
            prossimo: 'c7_sentenza' },
          { se: { assegna: { c7_zaccaria: 'casa' } },
            testo: ['Zaccaria tornò con sei piastre d\'argento. «Sotto il materasso», disse. Prospero le guardò con curiosità, come una cosa vista poche volte. «Mie?», disse.'],
            effetti: [{ flag: 'c7_piastre' }],
            prossimo: 'c7_sentenza' },
          { testo: [
              'Zaccaria restò seduto con la corda sulle ginocchia, e ogni tanto guardava me.',
              CASA_VUOTA,
              { se: { non: CERCATO }, testo: 'Restammo lì tutti quanti ad aspettare, e a cercare non andò nessuno.' }
            ],
            prossimo: 'c7_sentenza' }
        ],
        prossimo: 'c7_moglie'
      },

      c7_sentenza: {
        tipo: 'scelta', luogo: 'Bosco di Monticchio', anno: 'inverno 1861–62', titolo: 'Prima di notte',
        testo: [
          'Si faceva scuro. Prospero chiese da bere, e l\'acqua gliela portò Vituccio.',
          { se: { flag: 'c7_piastre' }, testo: 'Le piastre stavano su una pietra. Erano lucide. Il materasso di un pastore è di foglie, e quello che ci sta sotto non resta lucido.' },
          { se: { flag: 'c7_ginocchia' }, testo: 'Zaccaria si puliva i calzoni con la mano, piano, e la mano gli restava bianca.' },
          'Se era lui e lo lasciavo andare, ci riportava i soldati. Se non era lui, avevo legato l\'unico che ci portava il pane.',
          '«Allora?», disse Zaccaria.'
        ],
        opzioni: [
          { id: 'fucilo', etichetta: '«Fucilatelo.»',
            testo: ['Lo dissi una volta, e non lo dissi forte. Si fece sotto una quercia, e prima di notte era già sepolto. Io quella sera mangiai. Il pane era l\'ultimo che aveva portato lui.'],
            effetti: [{ flag: 'c7_prospero_morto' }, { tratto: 'temuto' }, { qualita: ['paura', 1] }, { memoria: '«Fucilatelo.» E poi mangiai.' }] },
          { id: 'caccio', etichetta: '«Slegatelo. E che non si veda più.»',
            testo: ['Prospero si strofinò i polsi. «E il pane?», disse. Non capii se lo chiedeva per lui o per noi. Il giorno dopo era sparito, lui e le pecore, e per una settimana si mangiò quello che c\'era, cioè niente.'],
            effetti: [{ flag: 'c7_prospero_libero' }, { legame: ['c7_vituccio', 1] }, { qualita: ['cuore', 1] }] },
          { id: 'tengo', etichetta: '«Resta con noi. Dategli un fucile.»',
            testo: ['Così ce l\'avevo sotto gli occhi. Lo prese per la canna, come un bastone. Non l\'aveva chiesto. Ma da quella sera, se lo prendevano con noi, era un brigante anche lui.'],
            effetti: [{ flag: 'c7_prospero_arruolato' }, { memoria: 'Un pastore col fucile tenuto come un bastone.' }] },
          { id: 'torcia', se: { qualita: ['testa', '>=', 8] }, etichetta: '«Una torcia. La strada la rifaccio io.»',
            testo: ['I soldati erano arrivati dritti. Una spia dice un posto, non ti ci porta per mano. Alla luce della torcia vidi una riga di farina, dalla masseria alla grotta. Era il sacco bucato. Tornai, slegai Prospero con le mani mie, e a Zaccaria feci mangiare un pugno di quella farina, con la terra dentro.'],
            effetti: [{ flag: 'c7_prospero_libero' }, { flag: 'c7_farina' }, { legame: ['c7_vituccio', 1] }, { qualita: ['cuore', 1] }, { memoria: 'Una riga di farina, vista con la torcia.' }] }
        ],
        prossimo: 'c7_moglie'
      },

      c7_colpo: {
        tipo: 'scelta', luogo: 'Bosco di Monticchio', anno: 'inverno 1861–62', titolo: 'Un colpo',
        testo: [
          'Vituccio tornò con la corda arrotolata bene, come si fa con una corda che deve servire ancora. «Fatto», disse.',
          { se: { flag: 'c7_farina' }, testo: 'Io la farina ce l\'avevo in mano. Dissi che la spia non c\'era mai stata, che era stato il sacco. Vituccio si sedette per terra di colpo. Per uno che aveva appena ammazzato un innocente mi parve sollevato.' },
          '«L\'hai sotterrato?», chiese Zaccaria. Vituccio aveva le mani pulite e le scarpe pure. «Ci pensano i lupi», disse.'
        ],
        opzioni: [
          { id: 'credo', etichetta: '«Bene. Vai a mangiare.»',
            testo: ['Andò. Il pane non lo toccò. Io pensai che era la prima volta, e che la prima volta fa a tutti così.'],
            effetti: [{ flag: 'c7_creduto' }] },
          { id: 'chiedo', etichetta: 'Lo prendo da parte. «Dove sta?»',
            testo: ['«Gli ho detto di correre», disse. «E ho sparato per aria.» Tremava dalla testa ai piedi. Nella banda uno che faceva una cosa del genere lo mettevano accanto alla spia.', '«I lupi», gli dissi. «Tu di\' sempre i lupi.»'],
            effetti: [{ flag: 'c7_segreto' }, { legame: ['c7_vituccio', 3] }, { qualita: ['cuore', 1] }, { memoria: '«Tu di\' sempre i lupi.»' }] },
          { id: 'controllo', etichetta: '«Zaccarì, vai a vedere.»',
            testo: [
              'Zaccaria ci mise poco. «Là non c\'è nessuno», disse, contento. Vituccio fu legato a un albero, un giorno e una notte, e ognuno che passava doveva guardarlo.',
              { se: { flag: 'c7_farina' }, testo: 'Prospero era innocente, e lo sapevamo tutti. L\'ordine però l\'avevo dato io.' },
              'Lo andai a slegare di persona. Non si appoggiò.'
            ],
            effetti: [{ flag: 'c7_punito' }, { legame: ['c7_vituccio', -3] }, { tratto: 'temuto' }, { qualita: ['paura', 1] }, { memoria: 'Un ragazzo legato a un albero, per non aver ammazzato nessuno.' }] }
        ],
        prossimo: 'c7_moglie'
      },

      c7_moglie: {
        tipo: 'scelta', luogo: 'Bosco di Monticchio', anno: 'primavera 1862', titolo: 'Il mantello',
        testo: [
          { se: { flag: 'c7_prospero_morto' }, testo: 'Dopo Pasqua salì al bosco Filippa, la moglie di Prospero. «Sono venuta per mio marito», disse. Uno dei miei le indicò la quercia. Ci andò da sola, e nessuno le andò dietro. Poi venne da me.' },
          { se: { uno: [{ flag: 'c7_prospero_libero' }, { flag: 'c7_prospero_salvo' }] }, testo: 'Dopo Pasqua salì al bosco Filippa, la moglie di Prospero. «Mio marito sta oltre il fiume, da un cugino», disse. «E qua non ci mette più piede.»' },
          { se: { tutti: [{ flag: 'c7_prospero_salvo' }, { flag: 'c7_creduto' }] }, testo: 'Io Prospero lo credevo morto. Mi voltai verso Vituccio. Non respirava. Non dissi niente, e dopo un po\' ricominciò.' },
          { se: { tutti: [{ flag: 'c7_prospero_salvo' }, { flag: 'c7_segreto' }] }, testo: 'Zaccaria alzò la testa: per lui Prospero era morto. «È il cugino, che si chiama Prospero pure lui», dissi io.' },
          { se: { tutti: [{ flag: 'c7_prospero_salvo' }, { flag: 'c7_punito' }] }, testo: 'Vituccio si tirò le maniche sui polsi. Lei i segni li aveva già visti.' },
          { se: { flag: 'c7_prospero_arruolato' }, testo: 'Dopo Pasqua salì al bosco Filippa, la moglie di Prospero. Lui le andò incontro col fucile in spalla. Lei guardò il fucile, e a lui non disse niente.' },
          'Poi vide Zaccaria. «Quel mantello è del padre mio», disse.',
          { se: { flag: 'c7_vecchio_morto' }, testo: '«Ce l\'aveva addosso quando sono venuti per la farina. Si è tenuto stretto alla fibbia, e la fibbia ce l\'aveva ancora in mano quando l\'abbiamo vestito per la chiesa.»' },
          { se: { tutti: [{ flag: 'c7_vecchio_morto' }, { flag: 'c7_non_ho_chiesto' }] }, testo: 'Io non lo sapevo. Cioè: non l\'avevo chiesto.' },
          { se: { tutti: [{ flag: 'c7_vecchio_morto' }, { flag: 'c7_non_ho_chiesto' }, { flag: 'c5_non_ho_chiesto' }] }, testo: 'Non era la prima volta che non chiedevo.' },
          { se: { tutti: [{ flag: 'c7_vecchio_morto' }, { flag: 'c7_chiesto' }] }, testo: 'Io quello strappo l\'avevo visto la mattina stessa, e avevo fatto distribuire la farina.' },
          { se: { flag: 'c7_mezza' }, testo: '«Gli avete lasciato mezza farina, e lui vi ha pure benedetto. Però ha passato l\'inverno senza mantello.»' },
          { se: { flag: 'c7_nessuno' }, testo: '«Non l\'avete toccato, è vero. Gli avete preso tutto, e ha passato l\'inverno a chiedere il pane.»' },
          { se: { flag: 'c7_visto' }, testo: '«C\'eravate pure voi», mi disse. «Ha contato fino a nove, e si ricorda la faccia vostra.»' },
          { se: { non: { flag: 'c7_farina' } }, testo: '«E il sacco perdeva», disse ancora. «La farina arrivava fino alla grotta. La seguivano le galline, figuratevi i soldati. E voi ve la siete presa con mio marito.» Zaccaria non disse più che erano i topi.' },
          { se: { flag: 'c7_farina' }, testo: 'Del sacco sapevamo già. Zaccaria adesso guardava la strada, e non me.' }
        ],
        opzioni: [
          { id: 'fucilo', etichetta: '«Zaccaria si fucila.»',
            testo: ['Tenne gli occhi aperti e i piedi uniti, da soldato. Si fece prima di sera, davanti a tutti. Filippa non era rimasta a guardare. Il mantello l\'aveva piegato e se l\'era portato via.', 'Dal giorno dopo, quando parlavo, non c\'era più bisogno di ripetere.'],
            effetti: [{ flag: 'c7_zaccaria_morto' }, { tratto: 'temuto' }, { qualita: ['paura', 1] }, { memoria: 'Zaccaria coi piedi uniti.' }] },
          { id: 'caccio', etichetta: '«Il mantello e il fucile per terra. E te ne vai.»',
            testo: ['Li posò tutti e due, piano. «Io i conti ve li ho sempre fatti tornare», disse. Se ne andò in camicia. Ninco Nanco mi disse che uno così o lo tieni o lo sotterri. Conosceva ogni nostro fuoco.'],
            effetti: [{ flag: 'c7_zaccaria_cacciato' }, { memoria: 'Zaccaria che se ne va in camicia.' }] },
          { id: 'tengo', etichetta: '«Ridalle il mantello. E tornate tutti a lavorare.»',
            testo: ['Zaccaria se lo tolse. Io feci portare a Filippa un sacco di farina, di quelli interi. Lei prese il mantello e la farina la lasciò lì. Zaccaria mi serviva: di uomini che sapevano tenere un conto ne avevo pochi.'],
            effetti: [{ flag: 'c7_zaccaria_tenuto' }, { legame: ['c7_vituccio', -1] }, { qualita: ['cuore', -1] }, { memoria: 'Un sacco di farina che nessuno volle.' }] },
          { id: 'porto', se: { qualita: ['cuore', '>=', 8] }, etichetta: 'Glielo tolgo io, e scendo con lei a riportarlo',
            testo: [
              'Scesi disarmato, con lei davanti che non si voltò mai.',
              { se: { flag: 'c7_vecchio_morto' }, testo: 'In casa c\'era la vecchia. Appese il mantello al chiodo di prima, e lisciò il panno dove mancava la fibbia. Di sedermi non me lo disse nessuno.' },
              { se: { non: { flag: 'c7_vecchio_morto' } }, testo: 'Il vecchio lo provò subito, davanti a me, per vedere se era ancora il suo. Poi mi indicò la porta.' },
              'Zaccaria restò con noi, ma i sacchi da quel giorno li contavo io.'
            ],
            effetti: [{ flag: 'c7_zaccaria_tenuto' }, { memoria: 'Un mantello riappeso al suo chiodo.' }] }
        ],
        prossimo: 'c7_carte_ordini'
      },

      c7_carte_ordini: {
        tipo: 'carte', titolo: 'Chi dava gli ordini', immagine: vignetta('carte'),
        intro: ['Il signore torna indietro di qualche riga. «Lei ha detto: le spie si fucilavano», mi legge. «Chi le fucilava, precisamente?»'],
        voci: [
          { chi: 'Crocco, intervistato in carcere', fonte: 'In R. Ribolla, Voci dall\'ergastolo, 1903', tono: 'popolare', etichetta: 'controverso',
            testo: ['Dei molti omicidi di cui lo accusano ne ammette due. E spiega: «Perché io ero il capo e davo gli ordini di ammazzare, ma non uccidevo di mia mano.»'] },
          { chi: 'Carmine Crocco', fonte: 'Autobiografia, 1903', tono: 'indulgente', etichetta: 'controverso',
            testo: ['Scrive che le spie venivano fucilate. Delle crudeltà peggiori dà la colpa ai suoi luogotenenti, e nega di averle ordinate.'] },
          { chi: 'Corte d\'assise di Potenza', fonte: 'Sentenza dell\'11 settembre 1872', tono: 'accusatorio', etichetta: 'documentato',
            testo: ['Lo ritiene responsabile anche delle uccisioni comandate ad altri. Tra queste, i fratelli Nodola, nel luglio del 1861.'] },
          { chi: 'Cinnella e Pinto, storici', fonte: 'E. Cinnella, Carmine Crocco, 2010; C. Pinto, Il brigante e il generale, 2022', tono: 'neutro', etichetta: 'controverso',
            testo: ['Cinnella, letti gli atti del processo, pensa che non tutte quelle atrocità fossero opera o ordine di Crocco. Pinto lo descrive come il capo di un\'organizzazione in cui la paura era uno strumento, e che poi diede la colpa ai suoi.'] },
          { chi: 'Questa partita', tono: 'neutro', etichetta: 'inventato',
            testo: [
              { se: { flag: 'c7_prospero_morto' }, testo: 'Il pastore Prospero è stato fucilato per ordine di Carmine.' },
              { se: { flag: 'c7_prospero_salvo' }, testo: 'Carmine ha ordinato di fucilare il pastore Prospero. Se è vivo, è perché un ragazzo ha disubbidito.' },
              { se: { flag: 'c7_prospero_libero' }, testo: 'Il pastore Prospero è stato legato e poi slegato. Portava il pane.' },
              { se: { flag: 'c7_prospero_arruolato' }, testo: 'Il pastore Prospero portava il pane. Adesso porta un fucile.' },
              { se: { flag: 'c7_vecchio_morto' }, testo: 'Un vecchio contadino è morto per nove sacchi. L\'ordine non diceva di ucciderlo, e nemmeno di non farlo.' }
            ] }
        ],
        sblocca: ['c7_arch_ordini', 'c7_arch_cartello', 'c7_arch_invenzioni'], prossimo: 'c7_mappa'
      },

      // --------------------------- c7_ep_biglietto, «La cucina di don Ignazio»
      c7_biglietto: {
        tipo: 'scelta', luogo: 'Una casa di signori', anno: '1862', titolo: 'Il biglietto',
        immagine: vignetta('c7_cucina'),
        testo: [
          'La roba dei poveri bisognava andarla a prendere. Quella dei signori arrivava da sola, di notte, su un mulo, e nessuno diceva chi la mandava.',
          'Don Ignazio mi faceva entrare dalla cucina, per la porta della legna. Sulla tavola c\'erano le posate d\'argento, con una forchetta che aveva un dente storto. Su una sedia si asciugava la sua giubba: era ufficiale della guardia nazionale, i cittadini armati che dovevano darmi la caccia.',
          'Mi offrì la polvere da sparo, e di avvisarmi quando uscivano i soldati. In cambio voleva una cosa sola. «Un biglietto di ricatto. Scritto da voi, a me. Trecento ducati, o mi bruciate la casa.»',
          'Voleva una carta da tirare fuori il giorno che gliel\'avessero chiesta. Lì sopra il brigante ero io, e lui il derubato.'
        ],
        opzioni: [
          { id: 'scrivo', etichetta: 'Lo scrivo come vuole lui',
            testo: [
              'Dettava, e mi correggeva. «Più cattivo», diceva. Firmai. La polvere arrivò tutta, e asciutta.',
              { se: { tutti: [{ fatto: ['nome', 'disobbedito'] }, { detto: ['nome', 'verita'] }] }, testo: 'Lo zio Martino diceva che chi non sa scrivere firma con la croce, e sopra ci scrivono gli altri. Io sapevo scrivere, e ci avevano scritto lo stesso.' }
            ],
            effetti: [{ qualita: ['testa', 1] }, { memoria: 'Un ricatto scritto sotto dettatura del ricattato.' }] },
          { id: 'davvero', etichetta: 'Lo scrivo, e i trecento ducati li voglio davvero',
            testo: [
              'Rise. Poi vide che aspettavo, e smise. Andò di là e ci mise un bel po\'. «Così quello che c\'è scritto è vero», gli dissi, contando. «Se vi chiamano a giurare state tranquillo.»',
              { se: { flag: 'diviso' }, testo: 'Li spartii la sera. I mucchi li feci come quella volta dopo il fiume: il mio più alto, e lo dissi.' }
            ],
            effetti: [{ memoria: 'Trecento ducati, e la faccia di don Ignazio.' }] },
          { id: 'rifiuto', etichetta: '«I biglietti li scrivo quando lo dico io.»',
            testo: ['Non insistette. Mi versò da bere e parlò del raccolto. La polvere arrivò lo stesso, la metà.'],
            effetti: [{ memoria: 'Una firma mia che non ho fatto io.' }] },
          { id: 'timore', se: { qualita: ['paura', '>=', 8] }, etichetta: '«Nessun biglietto. Vi basta sapere chi sono.»',
            testo: ['Gli bastava. La mano gli tremava tanto che il vino finì sulla tovaglia. La polvere arrivò tutta la notte stessa, e un barile in più. In quella cucina io mi vedo alto fino alle travi.'],
            effetti: [{ memoria: 'Il vino di don Ignazio sulla tovaglia.' }] }
        ],
        prossimo: 'c7_derubato'
      },

      c7_derubato: {
        tipo: 'narrazione', luogo: 'Potenza', anno: 'dopo l\'agosto 1863', titolo: 'Il derubato',
        effetti: [{ archivio: 'c7_arch_ignazio' }],
        testo: [
          'Vi dico subito come finì, anche se è roba dell\'anno dopo. Cercavano chi ci aiutava, e chiamarono anche don Ignazio. Si presentò in giubba. Gli diedero una sedia.',
          { se: { uno: [{ scelto: ['c7_biglietto', 'scrivo'] }, { scelto: ['c7_biglietto', 'davvero'] }] }, testo: 'Mise sul tavolo il biglietto: trecento ducati, o vi brucio la casa.' },
          { se: { scelto: ['c7_biglietto', 'davvero'] }, testo: 'Giurò che aveva pagato. E aveva pagato, che gli si poteva dire?' },
          { se: { scelto: ['c7_biglietto', 'rifiuto'] }, testo: 'Mise sul tavolo un biglietto: trecento ducati, o vi brucio la casa. Se l\'era fatto scrivere da un altro. Riconobbero la mia firma. Io non l\'avevo mai vista.' },
          { se: { scelto: ['c7_biglietto', 'timore'] }, testo: 'Biglietti non ne aveva. Raccontò di quando gli ero entrato in cucina, e tremava ancora. Era tutto vero, e gli credettero più che a una carta.' },
          'Accanto ci mise la denuncia di un furto d\'argenteria.',
          { se: { episodio: 'c7_ep_legge' }, testo: 'Era quella della tovaglia, alla Rendina. La forchetta col dente storto l\'avevo avuta in mano io.' },
          'Lo ringraziarono del coraggio.'
        ],
        prossimo: 'c7_mappa'
      },

      // ------------------------------------- c7_ep_donne, «La fotografia»
      c7_donne: {
        tipo: 'scelta', luogo: 'Portoferraio, il carcere', anno: 'primi anni del Novecento', titolo: 'Tre in posa',
        immagine: vignetta('c7_campo'),
        effetti: [{ incontra: 'c7_filomena' }, { incontra: 'c7_giuseppina' }, { incontra: 'c7_tito' }],
        testo: [
          'Il signore gira verso di me una fotografia. Tre donne in posa, una distesa davanti alle altre due. «Le brigantesse», dice. Noi le chiamavamo per nome.',
          'Filomena Pennacchio stava con Schiavone, un capobanda di Puglia. A cavallo passava davanti agli uomini, e a loro non piaceva. Giuseppina Vitale stava coi Sacchitiello, quelli di Bisaccia. Aveva avuto bottega: le cartucce le contava a dozzine, come le uova. Le vedevo quando le bande si univano.',
          'Il signore mette il dito su quella distesa. «Maria Giovanna Tito, di Ruvo del Monte. Al processo disse che l\'avevano costretta. Stava nella banda sua.» E aspetta.',
          { se: { uno: [{ episodio: 'c7_ep_legge' }, { episodio: 'c7_ep_rionero' }] }, testo: 'Il nome gliel\'ho già fatto io, poco fa.' }
        ],
        opzioni: [
          { id: 'no', etichetta: '«Donne in banda non ne avevo.»',
            testo: [
              { se: { uno: [{ episodio: 'c7_ep_legge' }, { episodio: 'c7_ep_rionero' }] }, testo: 'Volta indietro due pagine, trova il nome e me lo mostra. Dico che si è sbagliato a scrivere.' },
              { se: { non: { uno: [{ episodio: 'c7_ep_legge' }, { episodio: 'c7_ep_rionero' }] } }, testo: 'Lui guarda la fotografia, poi me. Gli dico che da qui non la riconosco. Da adesso in poi, dove nel racconto c\'era lei, non ci metto nessuno.' }
            ],
            effetti: [{ flag: 'c7_piega' }, { qualita: ['ombra', 1] }, { legame: ['c7_tito', -1] }, { memoria: 'Una fotografia che non ho voluto riconoscere.' }] },
          { id: 'vero', etichetta: '«Scrivete che è vero. Fu costretta.»',
            testo: ['«Da chi?», dice lui. Gli rispondo che una donna, da un bosco con cento uomini intorno, non se ne va quando vuole. Scrive. Il nome che manca non me lo chiede un\'altra volta.'],
            effetti: [{ qualita: ['cuore', 1] }] },
          { id: 'mestiere', etichetta: '«Vi dico che cosa faceva. Il resto chiedetelo a lei.»',
            testo: ['Quando di notte si cambiava bosco andava avanti lei, perché i cavalli dei soldati li sentiva prima dei cani. Una volta si fermò in mezzo al sentiero e non volle andare avanti. La presero in giro. Poi si sentirono i cavalli. «A lei, veramente, non so dove chiederlo», dice il signore. Non lo so nemmeno io.'],
            effetti: [{ qualita: ['banda', 1] }, { legame: ['c7_tito', 1] }] }
        ],
        prossimo: 'c7_carte_donne'
      },

      c7_carte_donne: {
        tipo: 'carte', titolo: 'Tre donne', immagine: vignetta('carte'),
        voci: [
          { chi: 'Filomena Pennacchio, davanti al tribunale', fonte: 'Deposizione citata negli articoli sul libro di V. Romano', tono: 'indulgente', etichetta: 'controverso',
            testo: ['Disse che Schiavone l\'aveva rapita nell\'agosto del 1863 e fatta salire a forza sul suo cavallo.'] },
          { chi: 'V. Romano, studioso', fonte: 'Ricerche su Pennacchio e Vitale', tono: 'neutro', etichetta: 'controverso',
            testo: ['Nelle carte trova Filomena con Schiavone già nell\'aprile del 1862, e un soldato che la ricorda gridare di uccidere tutti. Anche Giuseppina Vitale negò; altri documenti la mettono in mezzo alle azioni della banda.'] },
          { chi: 'Crocco, intervistato in carcere', fonte: 'In R. Ribolla, Voci dall\'ergastolo, 1903', tono: 'popolare', etichetta: 'controverso',
            testo: ['Gli chiesero se avesse qualche donna nella banda. «No», disse, «quando si trovavano si faceva come il beccafico: si beccava e via.» Il beccafico è un uccello che becca la frutta. Sono parole che fanno pensare a violenze, e le dice lui. Di Maria Giovanna Tito non parla.'] },
          { chi: 'Crocco, nel suo libro', fonte: 'Autobiografia, 1903', tono: 'indulgente', etichetta: 'controverso',
            testo: ['Una donna nella banda la ricorda. In uno scontro vicino a Lavello, a metà ottobre del 1861, i soldati fucilano otto o dieci prigionieri, «e tra questi la moglie del mio amico Teschetta, che seguiva la banda vestita da uomo». Il nome di lei non lo scrive. Della donna che stava con lui non dice niente.'] },
          { chi: 'José Borjes, generale', fonte: 'Giornale, 22 ottobre 1861', tono: 'accusatorio', etichetta: 'documentato',
            testo: ['Crocco arriva di notte, ma Borjes non lo vede: «Egli è andato a dormire con una sua concubina, che egli tiene in uno de\' boschi vicini, con grande scandalo di alcuni.» Per gli storici Cinnella e Pinto quella donna era Maria Giovanna Tito.'] },
          { chi: 'Il vecchio, al signore col quaderno', tono: 'indulgente', etichetta: 'inventato',
            testo: [
              { se: { scelto: ['c7_donne', 'no'] }, testo: 'Dice che donne in banda non ne aveva. Maria Giovanna Tito fu processata come donna della banda Crocco.' },
              { se: { scelto: ['c7_donne', 'vero'] }, testo: 'Di Maria Giovanna Tito dice che è vero, fu costretta. Non dice da chi.' },
              { se: { scelto: ['c7_donne', 'mestiere'] }, testo: 'Di Maria Giovanna Tito racconta quello che faceva. Sul resto non risponde.' }
            ] }
        ],
        sblocca: ['c7_arch_brigantesse', 'c7_arch_foto'], prossimo: 'c7_mappa'
      },

      // ------------------------------- c7_ep_catapano, «Catapano» (obbligato)
      c7_dove: {
        tipo: 'scelta', luogo: 'Portoferraio, il carcere', anno: 'primi anni del Novecento', titolo: 'Dove stava lei',
        testo: [
          'Da maggio si andò quasi sempre a cavallo, a piccoli gruppi, giù in Puglia e indietro.',
          { se: { tratto: 'tratturi' }, testo: 'Erano gli stessi tratturi di quando avevo le pecore. Sapevo ancora dove si beveva.' },
          'A novembre, vicino a Santa Croce di Magliano, trovammo una compagnia di fanteria. Ho scritto che non se ne salvò uno; il signore dice che ne morì la metà. Lo stesso mese, a Rapolla, erano morti dei nostri. Ogni sera qualcuno ne parlava.',
          'Il dodici marzo, dalla masseria Catapano, passò un drappello di cavalleggeri, soldati a cavallo. Li comandava un tenente, Giacomo Bianchi.',
          '«Lei dov\'era?», chiede il signore. Ha già la mano su un foglio mio.'
        ],
        opzioni: [
          { id: 'c_ero', etichetta: '«Lì. I posti li diedi io.»',
            testo: ['Toglie la mano dal foglio. «Qui non dice così», mi avverte. Lo so che cosa dice.'],
            prossimo: 'c7_catapano' },
          { id: 'bosco', etichetta: '«Nel bosco, a medicarmi.»',
            testo: ['Mi era scoppiato il fucile in mano, una ferita da poco. «Così ha scritto», dice il signore, e me lo mostra. Quale mano, non me lo chiede. Gliene faccio vedere una, poi l\'altra. Segni non ce ne sono più.'],
            effetti: [{ flag: 'c7_piega' }, { qualita: ['ombra', 1] }, { qualita: ['banda', -1] }],
            prossimo: 'c7_bosco' }
        ],
        prossimo: 'c7_catapano'
      },

      c7_bosco: {
        tipo: 'narrazione', luogo: 'Vicino a Melfi', anno: '12 marzo 1863', titolo: 'Dal bosco',
        testo: [
          'Da dove stavo si sentiva e non si vedeva. Durò poco. Poi vennero a dirmelo, uno alla volta, e ognuno cominciava da un punto diverso.',
          'Non se ne salvò quasi nessuno, e quelli a terra non furono lasciati stare. Al tenente si tagliò la testa. Al sergente pure. Io ho scritto che fu Teodoro, uno che prima faceva il guardiano dei campi, e l\'ha scritto anche un tribunale. Ho scritto pure che non potei impedirlo.',
          'Vituccio, il ragazzo che puliva i fucili, aveva diciassette anni. Teodoro se l\'era messo davanti, visto che a dire di no non c\'ero io. La sera mangiò per due e raccontò tutto a Bastiano, quello dei cavalli.',
          'Mentre lo racconto, però, la strada la vedo. Vedo il muretto, e l\'erba piegata. Al signore non lo dico.'
        ],
        effetti: [{ flag: 'c7_vituccio_duro' }, { memoria: 'Una strada che dal bosco non si vedeva.' }],
        prossimo: 'c7_carte_catapano'
      },

      c7_catapano: {
        tipo: 'ordine_dato', luogo: 'Masseria Catapano, vicino a Melfi', anno: '12 marzo 1863', titolo: 'Catapano',
        immagine: vignetta('c7_catapano'),
        testo: [
          'Con me c\'era caporal Teodoro, uno che prima faceva il guardiano dei campi. Dei morti di Rapolla non parlava più. Aveva solo domandato a che ora passavano. Si mise davanti coi suoi senza aspettare che lo dicessi io.',
          'Gli altri posti toccava a me darli. Bastiano governava i cavalli ed era sordo da un orecchio. Vituccio, il ragazzo dei fucili, aveva diciassette anni e voleva stare dove stava Teodoro.',
          { se: { flag: 'c7_punito' }, testo: 'Dopo l\'albero non mi aveva più chiesto niente. Guardava la strada.' }
        ],
        persone: ['c7_vituccio', 'c7_bastiano', 'io'],
        compiti: [
          { id: 'davanti', etichetta: 'stare davanti con Teodoro', frase: 'stai davanti con Teodoro', frase_io: 'sto davanti con Teodoro' },
          { id: 'strada', etichetta: 'chiudere la strada', frase: 'chiudi la strada dietro di loro', frase_io: 'chiudo la strada dietro di loro' },
          { id: 'cavalli', etichetta: 'tenere i cavalli', frase: 'tieni i cavalli dietro la masseria', frase_io: 'tengo i cavalli dietro la masseria', unico: true },
          { id: 'tetto', etichetta: 'salire sul tetto', frase: 'sali sul tetto e fai segno quando arrivano', frase_io: 'salgo sul tetto e faccio segno quando arrivano', unico: true }
        ],
        modi: [
          { id: 'arresi', etichetta: 'senza toccare chi si arrende', frase: 'e chi butta il fucile si lascia stare' }
        ],
        repliche: {
          c7_vituccio: {
            davanti: '«Sì!» Poi si ricorda di abbassare la voce.',
            strada: '«Da solo?» Non è chiaro che risposta vuole.',
            cavalli: '«I cavalli sono di Bastiano», dice, e gli diventano rosse le orecchie.',
            tetto: 'Guarda la scala. «Da là non si spara», dice. Sale.'
          },
          c7_bastiano: {
            davanti: '«Davanti a chi?» Gli si ripete dall\'altra parte.',
            strada: 'Fa sì con la testa e controlla le cinghie.',
            cavalli: 'Non risponde nemmeno. È già lì.',
            tetto: '«Gli occhi sono buoni», dice. È vero.'
          }
        },
        esiti: [
          // i suoi gli vogliono abbastanza bene da correggergli l'ordine
          { se: { tutti: [SOLO_SULLA_STRADA, { qualita: ['banda', '>=', 8] }] },
            testo: CATAPANO.concat([
              'Sulla strada, a chiudere, avevo messo Vituccio da solo. Quando uno a cavallo passò, di fucili ne trovò due. Bastiano aveva lasciato il posto suo ed era andato a mettersi accanto al ragazzo. «In due si chiude», mi disse dopo. «L\'avreste detto pure voi, se ci pensavate.»'
            ]),
            effetti: [{ legame: ['c7_bastiano', 1] }, { memoria: 'Bastiano che corregge un ordine mio.' }] },
          { se: SOLO_SULLA_STRADA,
            testo: CATAPANO.concat([
              'Uno a cavallo passò, e trovò sulla strada Vituccio da solo.',
              { se: { modo: { c7_vituccio: 'arresi' } }, testo: 'Il soldato il fucile l\'aveva perso. Il ragazzo, da come lo trovammo, aveva abbassato il suo. Al cavallo non l\'aveva detto nessuno. Gli passò sopra.' },
              { se: { non: { modo: { c7_vituccio: 'arresi' } } }, testo: 'Quando arrivammo il cavallo era lontano. Il ragazzo stava seduto contro il muretto, come uno che riposa.' },
              'In due la strada si chiudeva. Ne avevo messo uno.'
            ]),
            effetti: [{ flag: 'c7_vituccio_morto' }, { qualita: ['banda', -1] }, { memoria: 'Vituccio da solo sulla strada.' }] },
          { se: { tutti: [{ assegna: { c7_vituccio: 'davanti' } }, { modo: { c7_vituccio: 'arresi' } }] },
            testo: CATAPANO.concat([
              'Vituccio l\'ordine l\'aveva sentito. Uno buttò il fucile, e lui gli fece segno di sedersi per terra e gli si mise davanti. Lo spostarono con un braccio. Era un ragazzo, che ci voleva.',
              'Quando tutto finì lui stava ancora lì. «L\'avevate detto voi», mi disse. L\'avevo detto a lui. A Teodoro no.'
            ]),
            effetti: [{ flag: 'c7_detto_arresi' }, { memoria: '«L\'avevate detto voi.»' }] },
          { se: { assegna: { c7_vituccio: 'davanti' } },
            testo: CATAPANO.concat([
              'Vituccio stava davanti e fece quello che facevano gli altri. La sera mangiò per due e raccontò tutto a Bastiano, dalla parte dell\'orecchio buono. Per terra non guardava più.'
            ]),
            effetti: [{ flag: 'c7_vituccio_duro' }, { memoria: 'Vituccio che racconta, e mangia per due.' }] },
          { se: { uno: [{ modo: { c7_vituccio: 'arresi' } }, { modo: { c7_bastiano: 'arresi' } }] },
            testo: CATAPANO.concat([
              { se: { modo: { c7_vituccio: 'arresi' } }, testo: 'Vituccio l\'ordine l\'aveva sentito, e non era nel posto dove serviva. Mi domandò se non dovevo dirlo a Teodoro. Dovevo.' },
              { se: { non: { modo: { c7_vituccio: 'arresi' } } }, testo: 'A Teodoro, che i posti se li prendeva da solo, non avevo detto niente.' }
            ]),
            effetti: [{ flag: 'c7_detto_arresi' }, { memoria: 'Un ordine dato a chi non serviva.' }] },
          { testo: CATAPANO.concat([
              { se: { assegna: { c7_vituccio: 'tetto' } }, testo: 'Vituccio fece segno a tempo. Poi rimase sul tetto fino a sera, e dovemmo chiamarlo.' },
              { se: { assegna: { c7_vituccio: 'cavalli' } }, testo: 'Vituccio aveva tenuto i cavalli, con la faccia contro il collo del mio. Non vide niente, e per un mese ce l\'ebbe con me.' },
              { se: { assegna: { c7_vituccio: 'strada' } }, testo: 'Sulla strada, dietro, non passò nessuno. Vituccio aveva l\'erba attaccata alle ginocchia, e stava bene.' },
              'Prigionieri non ne facemmo. Nessuno aveva detto di farne, e l\'unico che poteva dirlo ero io.'
            ]),
            effetti: [{ memoria: 'Prigionieri, a Catapano, nessuno.' }] }
        ],
        prossimo: 'c7_carte_catapano'
      },

      c7_carte_catapano: {
        tipo: 'carte', titolo: 'Da una parte e dall\'altra', anno: '1862–1863', immagine: vignetta('carte'),
        voci: [
          { chi: 'Carmine Crocco', fonte: 'Autobiografia, 1903', tono: 'indulgente', etichetta: 'controverso',
            testo: ['Parla di venti soldati, e della vendetta per i caduti di Rapolla. Le teste, scrive, le tagliò Teodoro. Lui non poté impedirlo: ferito da uno scoppio del fucile, «dovetti starmene nell\'interno del bosco».'] },
          { chi: 'Basilide Del Zio, medico', fonte: 'Il brigante Crocco e la sua autobiografia, 1903', tono: 'accusatorio', etichetta: 'documentato',
            testo: [
              'Parla di diciotto cavalleggeri, e riporta la sentenza di un tribunale militare che dà la colpa a Teodoro Gioseffi.',
              'Dall\'altra parte, il primo ottobre 1862, vide i soldati fucilare otto prigionieri senza processo. Sei erano feriti. Tra loro c\'erano ragazzi di quindici e sedici anni. I nomi non li scrive.'
            ] },
          { chi: 'Una lettera da Melfi', fonte: '15 marzo 1863, stampata da un giornale di Napoli e poi da Del Zio', tono: 'accusatorio', etichetta: 'documentato',
            testo: ['Tre giorni dopo i fatti scrive che a pugnalare il tenente Bianchi, già caduto da cavallo, fu Coppa. I briganti erano appostati dietro le siepi della masseria.'] },
          { chi: 'Ettore Cinnella, storico', fonte: 'E. Cinnella, Carmine Crocco, 2010, cap. VII', tono: 'neutro', etichetta: 'controverso',
            testo: ['Riporta una ricostruzione in cui a finire il tenente Bianchi è Coppa, con un pugnale. Teodoro, lì, non c\'è. Crocco scrive di essere arrivato troppo tardi.'] },
          { chi: 'Corte d\'assise di Potenza', fonte: 'Sentenza dell\'11 settembre 1872', tono: 'accusatorio', etichetta: 'documentato',
            testo: ['Mette in conto a Crocco cinque donne. A Ruvo, nel dicembre del 1862, Grazia D\'Alessio e Maria Nicola Suozzi. A Ripacandida, nel giugno del 1863, Maria Giuditta Bonelli, Giovanna Spinazzola e Maria Michela Fusco.'] },
          { chi: 'Questa partita', tono: 'neutro', etichetta: 'inventato',
            testo: [
              { se: { scelto: ['c7_dove', 'bosco'] }, testo: 'Il vecchio dice che era nel bosco a medicarsi. Che ci fosse davvero lo scrive soltanto lui.' },
              { se: { scelto: ['c7_dove', 'c_ero'] }, testo: 'Il vecchio dice che c\'era, e che i posti li diede lui. Nella sua autobiografia ha scritto il contrario.' },
              { se: { flag: 'c7_detto_arresi' }, testo: 'Disse di risparmiare chi si arrendeva. A Teodoro non lo disse, e morirono lo stesso.' }
            ] }
        ],
        sblocca: ['c7_arch_catapano', 'c7_arch_vittime', 'c7_arch_battute'], prossimo: 'c7_penna'
      },

      c7_penna: {
        tipo: 'narrazione', luogo: 'Portoferraio, il carcere', anno: 'primi anni del Novecento', titolo: 'La penna',
        testo: [
          'Il signore ha scritto *quindici e sedici anni*, e si è fermato. Posa la penna sul tavolo, bagnata, che non lo fa mai.',
          { se: { flag: 'c7_vituccio_morto' }, testo: 'Io intanto penso a uno che ne aveva diciassette, e che non sta in nessuna carta.' },
          '«La mia famiglia è di quelle parti», dice poi. Lo dice al tavolo. «Un parente di mio nonno morì in quegli anni, in campagna. In casa se ne parlava poco. Se entravo io cambiavano discorso.»',
          '«Da che parte?»',
          '«Non l\'ho mai saputo.»',
          'Non gli dico niente. Guardo la macchia che si allarga nel legno. Dopo un po\' prende il fazzoletto, asciuga la penna, asciuga il tavolo, e volta pagina.'
        ],
        prossimo: 'c7_mappa'
      },

      // ------------------------------- c7_ep_avigliano, «Quelli di Avigliano»
      c7_delegati: {
        tipo: 'scelta', luogo: 'Portoferraio, il carcere', anno: 'primi anni del Novecento', titolo: 'Quando lo seppe',
        testo: [
          'A gennaio del sessantatré vennero da Avigliano per trattare: il delegato del paese, un capitano e qualche soldato. Ninco Nanco li ammazzò.',
          'Da quel giorno, per venire a parlare con noi, bisognava trovare uno stanco di vivere.',
          '«E lei», chiede il signore, «quando lo seppe?» Ha davanti due quaderni miei, aperti. In uno ho scritto una cosa e nell\'altro un\'altra.'
        ],
        opzioni: [
          { id: 'nascosto', etichetta: '«Dopo. Me lo tennero nascosto.»',
            testo: ['Erano venuti da me, gli dico. Risposi di no, e a Ninco Nanco ordinai di riportarli fuori dal bosco sani e salvi. Lui poi disse ai suoi di non farmi sapere niente.', '«Nella sua banda», dice il signore, «si poteva dare l\'ordine di tacerle una cosa così?» Lo scrive e basta. A me resta in testa un capo a cui non dicono le cose.'],
            effetti: [{ flag: 'c7_piega' }, { qualita: ['ombra', 1] }],
            prossimo: 'c7_carte_avigliano' },
          { id: 'lezione', etichetta: '«Subito. E a Ninco Nanco diedi una lezione.»',
            testo: ['C\'era di mezzo una lettera, gli dico: uno che proteggeva Ninco Nanco gli aveva messo in testa brutte cose sul delegato. «E la lezione?», chiede. Nel ricordo lo tengo per il collo con una mano sola, e lui non tocca terra. Il signore guarda la mia mano, che regge a stento il bicchiere.'],
            effetti: [{ flag: 'c7_piega' }, { qualita: ['ombra', 1] }, { legame: ['ninco_nanco', -1] }],
            prossimo: 'c7_carte_avigliano' },
          { id: 'sera', etichetta: '«La sera stessa. Me lo disse lui.»',
            testo: ['Il signore chiude tutti e due i quaderni. «Questo non l\'ha scritto da nessuna parte», dice.'],
            prossimo: 'c7_fuoco' }
        ],
        prossimo: 'c7_fuoco'
      },

      c7_fuoco: {
        tipo: 'scelta', luogo: 'I boschi', anno: 'gennaio 1863', titolo: 'Accanto al fuoco',
        testo: [
          'Ninco Nanco legò il cavallo e si mise a scaldarsi le mani. «Sono venuti da Avigliano», disse.',
          '«E che vogliono?»',
          '«Più niente.»'
        ],
        opzioni: [
          { id: 'zitto', etichetta: 'Gli faccio posto accanto al fuoco',
            testo: ['Si sedette, che era raro. Mangiammo. Era un danno anche per me, e a lui non lo dissi. «Allora l\'approvò», dice il signore. Gli feci posto, dico.'],
            effetti: [{ legame: ['ninco_nanco', 1] }] },
          { id: 'regola', etichetta: '«Chi viene a parlare non si tocca. Lo dico per tutti.»',
            testo: ['Lo dissi forte, che sentissero anche quelli dei cavalli. Ninco Nanco continuò a scaldarsi le mani. «Va bene», disse. «Dalla prossima volta.»'],
            effetti: [{ flag: 'c7_regola' }, { legame: ['ninco_nanco', -1] }] }
        ],
        prossimo: 'c7_carte_avigliano'
      },

      c7_carte_avigliano: {
        tipo: 'carte', titolo: 'Quando lo seppe', anno: 'gennaio 1863', immagine: vignetta('carte'),
        voci: [
          { chi: 'Carmine Crocco', fonte: 'Autobiografia, 1903', tono: 'indulgente', etichetta: 'controverso',
            testo: ['Un capitano, il delegato e un sergente vennero a proporre la resa. «Rifiutai ordinando a Ninco-Nanco di accompagnare incolumi fuori del bosco quei valorosi parlamentari.» Dopo seppe che Ninco Nanco li aveva uccisi di sua mano, «ordinando ai suoi di tenermi celato il delitto».'] },
          { chi: 'Crocco, in un altro manoscritto', fonte: 'In F. Cascella, Il brigantaggio, 1907', tono: 'indulgente', etichetta: 'controverso',
            testo: ['La colpa è di una lettera: un protettore di Ninco Nanco vi calunniava il delegato. I morti diventano «otto ufficiali», e lui a Ninco Nanco diede una «lezione».'] },
          { chi: 'Basilide Del Zio, medico', fonte: 'Il brigante Crocco e la sua autobiografia, 1903', tono: 'accusatorio', etichetta: 'controverso',
            testo: ['I morti sono sei: il delegato Costantino Polusella, il capitano Luigi Capoduro, un sergente e tre soldati. Scrive che la testa del capitano fu posata su un macigno, con un sasso tra i denti.'] },
          { chi: 'Questa partita', tono: 'neutro', etichetta: 'inventato',
            testo: [
              { se: { scelto: ['c7_delegati', 'nascosto'] }, testo: 'Il vecchio dice che glielo tennero nascosto. È una delle sue due versioni. L\'altra racconta che lo seppe, e che lo punì.' },
              { se: { scelto: ['c7_delegati', 'lezione'] }, testo: 'Il vecchio dice che lo seppe e lo punì. È una delle sue due versioni. L\'altra racconta che glielo tennero nascosto.' },
              { se: { scelto: ['c7_fuoco', 'zitto'] }, testo: 'Il vecchio dice che lo seppe la sera stessa, e che a Ninco Nanco fece posto. Nessuna carta lo racconta.' },
              { se: { scelto: ['c7_fuoco', 'regola'] }, testo: 'Il vecchio dice che lo seppe la sera stessa, e che lo vietò per l\'avvenire. Nessuna carta lo racconta.' }
            ] }
        ],
        sblocca: ['c7_arch_avigliano'], prossimo: 'c7_mappa'
      },

      // ----------------------------------- c7_ep_legge, «Il foglio» (obbligato)
      c7_rendina: {
        tipo: 'narrazione', luogo: 'Contrada Rendina', anno: '26 luglio 1863', titolo: 'La tovaglia',
        effetti: [{ archivio: 'c7_arch_coppa' }],
        testo: [
          'All\'inizio dell\'estate a Coppa aveva sparato uno dei nostri, e lo seppellii io. Il ventisei luglio, in contrada Rendina, toccò a un altro drappello di cavalleria, quello del tenente Borromeo. C\'eravamo quasi tutti. Loro scrissero ventuno morti. Il tenente si salvò perché aveva un cavallo migliore dei nostri.',
          'Quel giorno si mangiò all\'ombra, seduti, su una tovaglia, con le posate d\'argento. Dicevano tutti che le mandavano i signori. Quali, non lo scrisse nessuno.',
          { se: { episodio: 'c7_ep_biglietto' }, testo: 'A me toccò una forchetta con un dente storto. La conoscevo.' }
        ],
        prossimo: 'c7_foglio'
      },

      c7_foglio: {
        tipo: 'scelta', luogo: 'I boschi', anno: 'agosto 1863', titolo: 'Il foglio',
        immagine: vignetta('c7_manifesto'),
        testo: [
          'Ad agosto fecero una legge apposta per noi, la legge Pica, dal nome del deputato che l\'aveva voluta.',
          { se: { scelto: ['c7_donne', 'no'] }, testo: 'Il foglio stampato me lo trovai in mano, piegato in un fazzoletto. «Un fazzoletto di chi?», chiede il signore. Di nessuno, gli dico.' },
          { se: { non: { scelto: ['c7_donne', 'no'] } }, testo: 'Il foglio stampato ce lo portò Maria Giovanna Tito, una di Ruvo che stava con noi, piegato nel fazzoletto. L\'aveva staccato da una porta.' },
          'Prima lo lessi con gli occhi. Tribunali militari. Chi si faceva prendere sparando, fucilato. Chi ci dava pane, un letto o una notizia, lavori forzati a vita. Per i sospetti il domicilio coatto, cioè a vivere lontano, sorvegliati, senza processo. In mezzo c\'era un articolo corto: chi si presentava entro un mese aveva uno sconto di pena.',
          { se: { flag: 'c7_zaccaria_cacciato' }, testo: 'Pagava pure i volontari, due lire al giorno a piedi e cinque a cavallo. Mi dissero che Zaccaria si era già procurato il cavallo.' },
          { se: { flag: 'c7_zaccaria_tenuto' }, testo: 'Zaccaria, che teneva i conti, voleva sapere da che giorno cominciava a contare il mese. Dello sconto non avevo ancora detto niente.' },
          { se: { flag: 'c7_zaccaria_morto' }, testo: 'I conti, morto Zaccaria, li teneva uno che si fermava a venti. Mi chiese che voleva dire *un mese*.' },
          'Alzai gli occhi. Erano una quarantina, e aspettavano.',
          { se: { tutti: [{ flag: 'c7_vituccio_duro' }, { non: { flag: 'c7_vituccio_morto' } }] }, testo: 'Vituccio stava in prima fila, con una sciabola da cavalleggero che gli batteva sul polpaccio.' },
          { se: TEMUTO, testo: 'Zitti come in chiesa. Da un pezzo, quando mi alzavo in piedi, era così.' }
        ],
        opzioni: [
          { id: 'tutto', etichetta: 'Leggo tutto, anche lo sconto',
            testo: ['Lessi fino in fondo. «Chi vuole andare va adesso, e mi saluta», dissi. «Domani no.»'],
            prossimo: [
              { se: { tutti: [TEMUTO, { non: { qualita: ['banda', '>=', 8] } }] }, vai: 'c7_foglio_nessuno' },
              { vai: 'c7_foglio_sei' }
            ] },
          { id: 'loro', se: { qualita: ['banda', '>=', 8] }, etichetta: 'Lo do a loro. «Chi sa leggere legga agli altri.»',
            testo: ['Se lo passarono. Uno leggeva, un altro gli teneva la candela e lo correggeva. All\'articolo corto si fermarono, e guardarono me. «Continuate», dissi. «Chi vuole andare mi saluta, e va.»'],
            prossimo: 'c7_foglio_sei' },
          { id: 'salto', etichetta: 'Leggo, ma lo sconto lo salto',
            testo: [
              'Lessi della fucilazione e dei lavori forzati. Poi piegai il foglio. «Finisce così?», disse uno. «Finisce così.»',
              { se: { tutti: [{ fatto: ['lettera', 'a_modo_tuo'] }, { tratto: 'leggere' }] }, testo: 'Da ragazzo l\'avevo fatto con una lettera, per non far piangere mia madre. Stavolta lo facevo per me.' },
              { se: { non: { scelto: ['c7_donne', 'no'] } }, testo: 'Maria Giovanna mi guardò mettere il foglio in tasca. Non so quanto ne avesse letto, per strada.' }
            ],
            effetti: [{ flag: 'c7_taciuto' }, { legame: ['c7_tito', -1] }, { qualita: ['banda', -1] }, { memoria: 'Un articolo corto che non ho letto a nessuno.' }] },
          { id: 'brucio', etichetta: 'Lo brucio. «Chi si presenta lo vado a prendere io.»',
            testo: ['«A lui», dissi, «e a quelli che gli stanno in casa.» Il foglio bruciò in un momento, e nessuno chiese che c\'era scritto. Si capiva che era una cosa buona per loro, se la bruciavo.', 'Quella notte dormii con la pistola sotto la mano. I soldati non c\'entravano.'],
            effetti: [{ flag: 'c7_paura' }, { tratto: 'temuto' }, { qualita: ['paura', 1] }, { qualita: ['banda', -1] }, { memoria: 'La pistola sotto la mano, in mezzo ai miei.' }] }
        ],
        prossimo: 'c7_pane'
      },

      c7_foglio_sei: {
        tipo: 'narrazione', luogo: 'I boschi', anno: 'agosto 1863', titolo: 'Sei',
        effetti: [{ flag: 'c7_patto' }, { qualita: ['banda', 1] }, { memoria: 'Sei che se ne vanno, e mi salutano.' }],
        testo: [
          'Per un po\' non si mosse nessuno. Poi se ne andarono in sei.',
          { se: { flag: 'c7_prospero_arruolato' }, testo: 'Il primo fu Prospero. Posò il fucile per terra come una cosa avuta in prestito.' },
          'A qualcuno diedi pure il pane per la strada. Quella notte non misi sentinelle dalla parte nostra.'
        ],
        prossimo: 'c7_pane'
      },

      c7_foglio_nessuno: {
        tipo: 'narrazione', luogo: 'I boschi', anno: 'agosto 1863', titolo: 'Nessuno',
        effetti: [{ flag: 'c7_paura' }, { qualita: ['paura', 1] }, { memoria: 'Una porta aperta, e nessuno che ci passa.' }],
        testo: [
          'Non si mosse nessuno. Aspettai. Uno in fondo spostò un piede, si accorse che lo guardavo e lo rimise dov\'era.',
          'Credevano che volessi contare chi si alzava. Il foglio diceva la verità, e pure io, per una volta. Ma lo dicevo con la faccia di sempre, e quella la conoscevano.',
          'Ripiegai il foglio. Quella notte dormii con la pistola sotto la mano.'
        ],
        prossimo: 'c7_pane'
      },

      c7_pane: {
        tipo: 'narrazione', luogo: 'I paesi', anno: 'dopo l\'agosto 1863', titolo: 'Cominciarono dal pane',
        testo: [
          { se: { non: { episodio: 'c7_ep_spia' } }, testo: 'Con quella legge cominciarono dal pane. Presero Filippa, la moglie di un pastore, perché qualcuno disse che le pagnotte per noi uscivano da casa sua. Un anno di domicilio coatto.' },
          { se: { episodio: 'c7_ep_spia' }, testo: 'Con quella legge cominciarono dal pane. Presero Filippa, la moglie di Prospero, perché qualcuno disse che le pagnotte per noi uscivano da casa sua. Un anno di domicilio coatto.' },
          { se: { flag: 'c7_prospero_morto' }, testo: 'Suo marito l\'avevamo fucilato noi perché ci tradiva. A lei la mandarono via perché ci aiutava.' },
          { se: { uno: [{ flag: 'c7_prospero_libero' }, { flag: 'c7_prospero_salvo' }] }, testo: 'Suo marito stava oltre il fiume, e lo venne a sapere tardi.' },
          { se: { tutti: [{ flag: 'c7_prospero_arruolato' }, { flag: 'c7_patto' }] }, testo: 'Suo marito si era presentato, e aspettava lo sconto in un\'altra prigione.' },
          { se: { tutti: [{ flag: 'c7_prospero_arruolato' }, { non: { flag: 'c7_patto' } }] }, testo: 'Suo marito stava nel bosco con noi, col fucile che gli avevo dato io.' }
        ],
        prossimo: 'c7_carte_legge'
      },

      c7_carte_legge: {
        tipo: 'carte', titolo: 'L\'inchiesta e la legge', anno: '1863', immagine: vignetta('carte'),
        intro: ['Il signore mette vicini due stampati dello stesso anno. Quello di maggio è molto più grosso di quello di agosto.'],
        voci: [
          { chi: 'Giuseppe Massari, deputato', fonte: 'Relazione alla Camera, 3 maggio 1863', tono: 'neutro', etichetta: 'documentato',
            testo: ['È l\'inchiesta Massari. Scrive: «Le prime cause adunque del brigantaggio sono le cause predisponenti. E prima fra tutte, la condizione sociale, lo stato economico del campagnuolo». Tra i rimedi propone terre e strade, e anche una taglia sui capi.'] },
          { chi: 'Il Parlamento', fonte: 'Legge 15 agosto 1863, n. 1409, articolo 2', tono: 'accusatorio', etichetta: 'documentato',
            testo: ['«I colpevoli del reato di brigantaggio, i quali armata mano oppongono resistenza alla forza pubblica, saranno puniti colla fucilazione, o co\' lavori forzati a vita concorrendovi circostanze attenuanti.» Di terre, nella legge, non si parla.'] },
          { chi: 'Pietro Calà Ulloa, ministro del re caduto', fonte: 'Unione non Unità d\'Italia, 1867', tono: 'accusatorio', etichetta: 'controverso',
            testo: ['Per lui la legge Pica e quella Crispi hanno dato soltanto «innumerevoli occasioni di vergognosi mercati». È un avversario del nuovo regno, e scrive da avversario.'] },
          { chi: 'Tribunale militare di Potenza', fonte: 'Sentenze contate dallo studioso Landi', tono: 'neutro', etichetta: 'documentato',
            testo: ['Duecentosei sentenze per brigantaggio. Ottocentoventuno per averlo aiutato.'] }
        ],
        sblocca: ['c7_arch_massari', 'c7_arch_pica', 'c7_arch_cifre', 'c7_arch_invenzioni'], prossimo: 'c7_mappa'
      },

      // -------------------------------- c7_ep_rionero, «Otto giorni» (obbligato)
      c7_salvacondotto: {
        tipo: 'narrazione', luogo: 'I boschi', anno: 'fine agosto 1863', titolo: 'La carta',
        testo: [
          'Alla fine di agosto ci mandarono a dire che si poteva parlare. Il giorno era il sette settembre, a Rionero, col generale Fontana. Ci davano un salvacondotto, una carta per cui per otto giorni nessuno ci poteva toccare.',
          'Rionero è il paese mio. Con me venivano Donato Tortora e gli altri capi.',
          { se: { flag: 'c7_regola' }, testo: 'Ninco Nanco affilava il coltello. «Chi viene a parlare non si tocca», disse. «E loro lo sanno, o lo sappiamo solo noi?»' },
          { se: { non: { flag: 'c7_regola' } }, testo: 'Ninco Nanco affilava il coltello. «Io lo so come va a finire chi va a trattare», disse.' },
          'Caruso chiese se la carta valeva per tutti.',
          { se: { non: { scelto: ['c7_donne', 'no'] } }, testo: 'Maria Giovanna aveva fatto prima a leggerla: «Il nome mio non c\'è», disse. Le donne se l\'erano scordate.' },
          { se: { scelto: ['c7_donne', 'no'] }, testo: 'Qualcuno disse che sulla carta il nome suo mancava. Chi, al signore non lo dico: di donne in banda non ne avevo, l\'ha già scritto. A Rionero, allora, mi tocca andarci con uno di meno.' }
        ],
        prossimo: [
          { se: { scelto: ['c7_donne', 'no'] }, vai: 'c7_rionero_soli' },
          { vai: 'c7_rionero' }
        ]
      },

      c7_rionero: rionero(true),
      c7_rionero_soli: rionero(false),

      c7_perche: {
        tipo: 'scelta', luogo: 'Portoferraio, il carcere', anno: 'primi anni del Novecento', titolo: 'Dopo la frutta',
        testo: [
          'Prima che finissero gli otto giorni eravamo di nuovo nel bosco.',
          '«Era a casa sua», dice il signore. «Aveva la carta firmata. Perché tornò indietro?» Me l\'hanno domandato pure in tribunale.'
        ],
        opzioni: [
          { id: 'telegramma', se: { flag: 'c7_telegramma' }, etichetta: '«Avevano già scritto che mi ero arreso. Senza condizioni.»',
            testo: ['Cerca nella cartella. Quel telegramma non c\'è. «Lei lo vide?» Vederlo no. Me lo dissero a Rionero, quel giorno.'] },
          { id: 'galera', etichetta: '«Per non finire in galera a vita.»',
            testo: ['Il signore alza gli occhi alla finestra, alle sbarre, e subito li riabbassa. Gli dico che può ridere. Non ride.'] },
          { id: 'comando', etichetta: '«Perché là ero uno che si arrende. Nel bosco comandavo io.»',
            testo: ['Me lo fa ripetere. In tribunale questa non l\'avevo detta, e nelle mie carte nemmeno. La scrive tutta, poi mi chiede se è sicuro che la deve lasciare. Gli dico di fare come crede.'] },
          { id: 'non_so', se: { non: { flag: 'c7_piega' } }, etichetta: '«Non me lo ricordo più.»',
            testo: ['Ne ho dette tante, in quarant\'anni, che quella vera non la distinguo. Il signore tiene la penna alzata, poi scrive quattro parole. Sono contento che l\'abbia scritto, e mi sento vecchio.'],
            effetti: [{ qualita: ['testa', -1] }] }
        ],
        prossimo: 'c7_carte_rionero'
      },

      c7_carte_rionero: {
        tipo: 'carte', titolo: 'Perché non finì a Rionero', anno: 'settembre 1863', immagine: vignetta('carte'),
        voci: [
          { chi: 'Bourelly, ufficiale', fonte: 'Citato da Del Zio, 1903', tono: 'accusatorio', etichetta: 'controverso',
            testo: ['Racconta che Crocco entrò in paese solo e disarmato, con la bandiera italiana, gridando «Viva il Re» e «Viva Garibaldi». Promise di portarne altri, duecentocinquanta in tutto. Se ne presentarono sedici.'] },
          { chi: 'Cinnella e Pinto, storici', fonte: 'E. Cinnella, Carmine Crocco, 2010; C. Pinto, Il brigante e il generale, 2022', tono: 'neutro', etichetta: 'controverso',
            testo: ['In Cinnella Crocco è disarmato, bacia la bandiera, piange e si inginocchia. In Pinto entra con una settantina di uomini armati, da «attore consumato». La giornata è la stessa.'] },
          { chi: 'Carmine Crocco', fonte: 'Autobiografia, 1903', tono: 'indulgente', etichetta: 'controverso',
            testo: ['«Una sola volta mi venne in mente di presentarmi alla forza». Chiese un salvacondotto. «Ma prima ancora che giungesse la risposta avevo cambiato pensiero». Della bandiera e del pranzo non dice niente.'] },
          { chi: 'Crocco, interrogato dai giudici', fonte: '1872, in Del Zio', tono: 'indulgente', etichetta: 'controverso',
            testo: ['Disse di aver concluso un trattato col generale Fontana. Poi seppe di un telegramma: «domani si presenterà Crocco senza condizioni». Chi gliel\'avesse detto non volle dirlo. Del Zio, suo avversario, al telegramma ci crede.'] },
          { chi: 'Il vecchio, al signore col quaderno', tono: 'indulgente', etichetta: 'inventato',
            testo: [
              { se: { scelto: ['c7_perche', 'telegramma'] }, testo: 'Dice che fu il telegramma. Non l\'aveva visto.' },
              { se: { scelto: ['c7_perche', 'galera'] }, testo: 'Dice che fu la paura della galera a vita. Lo dice dal carcere.' },
              { se: { scelto: ['c7_perche', 'comando'] }, testo: 'Dice che nel bosco comandava lui.' },
              { se: { scelto: ['c7_perche', 'non_so'] }, testo: 'Dice che non se lo ricorda più.' }
            ] }
        ],
        sblocca: ['c7_arch_rionero', 'c7_arch_silenzi', 'c7_arch_pieghe'], prossimo: 'c7_mappa'
      },

      // ------------------------------------------------------------- finali
      c7_fine_patto: {
        tipo: 'fine', luogo: 'I boschi', anno: 'settembre 1863', titolo: 'Il posto vuoto',
        capitolo_successivo: 'c8',
        immagine: vignetta('c7_posto_vuoto'),
        testo: [
          'La sera che tornammo da Rionero si fece un fuoco piccolo, in una buca, come d\'inverno. Parlavano tutti insieme. Io mi misi a contare. È un vizio che mi è rimasto dalle pecore: si contano quando arrivano, e un\'altra volta quando sono ferme.',
          { se: { flag: 'c7_vituccio_morto' }, testo: 'Al posto di Vituccio, da marzo, ci mettevamo la legna.' },
          { se: { non: { flag: 'c7_vituccio_morto' } }, testo: 'Vituccio girava la minestra. Ne aveva già riempite, a occhio, una di troppo.' },
          'Uno mancava. Tra Ninco Nanco e l\'albero c\'era lo spazio di un uomo, con la coperta piegata. Smisero di parlare, uno dopo l\'altro, e guardarono me.',
          'Ad agosto l\'avevo detto davanti a tutti: chi vuole andare va, e mi saluta. In sei mi avevano salutato. Questo no.'
        ].concat(CODA, ['«Di chi era?», chiede il signore. Gli dico che è tardi, e che la penna gli perde. La guarda. Non perde. «Domani», gli dico.'])
      },

      c7_fine_paura: {
        tipo: 'fine', luogo: 'I boschi', anno: 'settembre 1863', titolo: 'Il posto vuoto',
        capitolo_successivo: 'c8',
        immagine: vignetta('c7_posto_vuoto'),
        testo: [
          'La sera che tornammo da Rionero si fece un fuoco piccolo, in una buca. Mangiavano a testa bassa. Io mi misi a contarli, come le pecore, e loro si accorsero che contavo.',
          { se: { flag: 'c7_vituccio_morto' }, testo: 'Al posto di Vituccio, da marzo, ci mettevamo la legna.' },
          { se: { non: { flag: 'c7_vituccio_morto' } }, testo: 'Vituccio smise di masticare.' },
          'Uno mancava. Tra Ninco Nanco e l\'albero c\'era una coperta piegata. I due vicini si erano stretti un poco, perché si vedesse meno.',
          { se: { scelto: ['c7_foglio', 'brucio'] }, testo: 'Avevo detto che chi si presentava lo andavo a prendere io, a casa sua. Aspettavano di vedere se mi alzavo. Rimasi seduto.' },
          { se: { scelto: ['c7_foglio', 'tutto'] }, testo: 'Ad agosto avevo aperto la porta, e non mi avevano creduto. Uno ci era passato di notte, senza dirmelo.' }
        ].concat(CODA, ['«Di chi era?», chiede il signore. Nessuno me lo disse, quella sera. Avevano paura di dirmelo. Me ne accorsi, e non mi fece piacere come le altre volte.', '«Ma lei lo sapeva.» «Domani», gli dico.'])
      },

      c7_fine_taciuto: {
        tipo: 'fine', luogo: 'I boschi', anno: 'settembre 1863', titolo: 'Il posto vuoto',
        capitolo_successivo: 'c8',
        immagine: vignetta('c7_posto_vuoto'),
        testo: [
          'La sera che tornammo da Rionero si fece un fuoco piccolo, in una buca. Due parlavano piano, e quando mi sedetti parlarono del tempo. Io mi misi a contare, come con le pecore.',
          { se: { flag: 'c7_vituccio_morto' }, testo: 'Al posto di Vituccio, da marzo, ci mettevamo la legna.' },
          { se: { non: { flag: 'c7_vituccio_morto' } }, testo: 'Vituccio versava la minestra. Con una scodella in mano si fermò, e la rimise nel mucchio.' },
          'Uno mancava. Tra Ninco Nanco e l\'albero c\'era lo spazio di un uomo, con la coperta piegata.',
          'Il foglio della legge ce l\'avevo ancora in tasca, con l\'articolo che non avevo letto. In paese quell\'articolo stava attaccato su ogni porta. Nessuno disse di chi era il posto, e nessuno chiese a me se sapevo qualcosa. Lo sapevano già tutti, e sapevano che lo sapevo io.'
        ].concat(CODA, ['«Di chi era?», chiede il signore. Mi tocco la tasca. Qui non ce l\'hanno data, la tasca. «Domani», gli dico.'])
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
