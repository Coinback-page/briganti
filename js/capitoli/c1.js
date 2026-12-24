// Capitolo 1, «Il ragazzo» (1830–1849). Formato: docs/SPEC.md. Base storica: docs/fonti.md.
// Un albero di episodi: apertura → mappa_c1 → … → leva → fine. Ogni episodio torna a mappa_c1 e
// può dare per letti solo gli episodi che stanno nel suo `dopo` (e prima di quelli).
// Qualità, soglie del capitolo 1: alta >= 2, bassa <= 0. Chi le legge: banda → fiume e finali;
// paura → rosolio; cuore → leva; ombra → mappa, quarantotto, finali.
(function (root) {
  var B = root.BRIGANTI;

  // Vignette di scena, con alt e didascalia da docs/immagini.md: la stessa può servire a più nodi.
  var VIGNETTE = {
    portoferraio: ['Un vecchio detenuto dalla barba bianca scrive a un tavolo in una cella; dalla finestra con le sbarre si vede il mare con una vela.', 'Portoferraio, il bagno penale.'],
    rionero: ['Un paese di case basse con il campanile, ai piedi di un monte scuro a due cime; una donna e un bambino sulla strada.', 'Rionero, sotto il Vulture.'],
    zio_martino: ['Un reduce dalla barba bianca con una gamba di legno, seduto su uno sgabello, tiene un libro aperto davanti a un bambino in piedi, accanto al focolare.', 'Zio Martino e il libro.'],
    signorotto: ['In un\'aia un galantuomo col cilindro e il bastone, il cane al guinzaglio davanti a sé, fronteggia una contadina incinta; dietro di lei un bambino.', 'Il signore, il cane, mia madre.'],
    carcere_padre: ['Dall\'interno buio di una casa, oltre la porta spalancata, un uomo con le mani legate si allontana di spalle tra due gendarmi; a terra uno sgabello rovesciato.', 'Mio padre portato via.'],
    tratturo: ['Un ragazzo pastore di spalle, con il bastone e una casacca di pelle, e il suo cane seguono il gregge lungo un tratturo largo verso la pianura.', 'Il tratturo, verso la Puglia.'],
    masseria: ['Una masseria fortificata con garitte agli angoli e un grande portale; il massaro sta sulla soglia, un ragazzo aspetta di spalle col cappello in mano.', 'La masseria.'],
    ofanto: ['Due ragazzi sulla riva tirano una corda a cui si aggrappa un uomo nel fiume in piena; il suo cilindro galleggia via.', 'L\'Ofanto in piena.'],
    ricompensa: ['Un ragazzo di spalle, col cappello stretto dietro la schiena, davanti a un tavolo dove siedono tre notabili; uno di loro spinge avanti delle monete.', 'La ricompensa.'],
    leva: ['Cinque giovani coscritti in fila, due col cappello in mano, davanti a un ufficiale borbonico seduto che scrive nel registro, con un soldato di guardia.', 'La leva, 1849.'],
    carte: ['Su un tavolo scuro un manoscritto, un fascicolo legato con lo spago e chiuso da un sigillo, un foglio stracciato, un calamaio con la penna.', 'Le carte.']
  };
  function vignetta(nome) {
    return { src: 'img/vignette/' + nome + '.svg', alt: VIGNETTE[nome][0], didascalia: VIGNETTE[nome][1] };
  }

  var AUTOBIOGRAFIA = 'Carmine Crocco, autobiografia, in Eugenio Massa (a cura di), Gli ultimi briganti della Basilicata, Melfi 1903; ristampata come Come divenni brigante';
  var DBI = 'Luigi Agnello, «Crocco Donatelli, Carmine», Dizionario Biografico degli Italiani, vol. 31, 1985';
  var DEL_ZIO = 'Basilide Del Zio, Il brigante Crocco e la sua autobiografia, Melfi 1903';
  var NITTI = 'Francesco Saverio Nitti, Eroi e briganti, 1899';
  var DI_GIACOMO = 'Salvatore Di Giacomo, Per la storia del brigantaggio nel Napoletano, 1904';
  var DE_SIVO = 'Giacinto De Sivo, I Napolitani al cospetto delle nazioni civili, 1861';
  var RICORDANZE = 'Luigi Settembrini, Ricordanze della mia vita, parte prima';
  var LEVA = 'Decreto organico pel reclutamento dell\'esercito, 19 marzo 1834, nella raccolta commentata di I. Mastantuoni, 1851';
  var MONTANELLI = 'Indro Montanelli, Storia d\'Italia, vol. VI, Rizzoli, 1979, «I briganti» (letto in una trascrizione in rete)';
  var RACIOPPI = 'Giacomo Racioppi, Storia dei moti di Basilicata e delle provincie contermine nel 1860, Napoli 1867';
  var SENTENZA = 'Sentenza della Corte d\'assise di Potenza, 11 settembre 1872, nella trascrizione in rete aggiunta a una ristampa di Del Zio (il libro del 1903 non la contiene)';
  var CASCELLA = 'Francesco Cascella, Il brigantaggio, 1907 (frammenti di un secondo manoscritto di Crocco)';
  var RIBOLLA = 'Intervista a Crocco in R. Ribolla, Voci dall\'ergastolo, 1903';
  var CINNELLA = 'Ettore Cinnella, Carmine Crocco. Un brigante nella grande storia, Della Porta, 2010, capp. I–III';
  var PINTO = 'Carmine Pinto, Il brigante e il generale, Laterza, 2022, capp. 1 e 5';

  B.registra({
    capitolo: {
      id: 'c1',
      numero: 1,
      titolo: 'Il ragazzo',
      sottotitolo: 'Vita di Carmine Crocco, raccontata da lui e da altri',
      periodo: '1830–1849',
      inizio: 'apertura',
      orme: 'scalzo'
    },

    // ============================================================== persone
    persone: {
      padre: {
        nome: 'Francesco, mio padre', chiamata: 'Tata', ruolo: 'pastore e contadino', legame_iniziale: 1,
        impressioni: {
          bassa: 'Quando parlo guarda le mie mani, non la faccia.',
          media: 'Mi tratta da figlio, cioè da braccia.',
          alta: 'Mi dice le cose una volta sola. Vuol dire che si fida.'
        }
      },
      madre: {
        nome: 'Maria Gerarda, mia madre', chiamata: 'Mà', ruolo: 'carda la lana', legame_iniziale: 1,
        impressioni: {
          bassa: 'Mi guarda come si guarda la porta di notte.',
          media: 'Mi conta insieme agli altri, la sera, per vedere se ci siamo tutti.',
          alta: 'Mi tiene il pane da parte e non lo dice.'
        }
      },
      martino: {
        nome: 'Lo zio Martino', chiamata: 'Zio Martì', ruolo: 'reduce, maestro di scuola', legame_iniziale: 0,
        impressioni: {
          bassa: 'Dice che ho la testa buona e che è un peccato.',
          media: 'Mi chiama recluta.',
          alta: 'Mi lascia tenere il libro senza lavarmi le mani.'
        }
      },
      donato: {
        nome: 'Donato, mio fratello', chiamata: 'Donà', ruolo: 'fratello maggiore', legame_iniziale: 1,
        impressioni: {
          bassa: 'Se entro io, esce lui.',
          media: 'Mi cammina davanti e non si volta. Però rallenta.',
          alta: 'Prende le botte sue e, se può, le mie.'
        }
      },
      massaro: {
        nome: 'Saverio, il massaro', chiamata: 'Massà', ruolo: 'massaro di pecore in Puglia', legame_iniziale: 0,
        impressioni: {
          bassa: 'Conta le pecore, poi conta me.',
          media: 'Per lui sono due gambe e un bastone.',
          alta: 'Mi manda dove non manda gli altri.'
        }
      },
      rocco: {
        nome: 'Rocco, garzone', chiamata: 'Rocco', ruolo: 'garzone di pecore, forte e lento', legame_iniziale: 0,
        impressioni: {
          bassa: 'Fa quello che dico. Dopo un po\', e senza guardarmi.',
          media: 'Mangia con me. Con altri no.',
          alta: 'Se mi siedo, si siede.'
        }
      },
      nunzio: {
        nome: 'Nunzio, garzone', chiamata: 'Nunzio', ruolo: 'garzone di pecore, il più piccolo e il più svelto', legame_iniziale: 0,
        impressioni: {
          bassa: 'Gira largo.',
          media: 'Parte prima che uno abbia finito di parlare.',
          alta: 'Aspetta che finisca di parlare. Per lui è molto.'
        }
      },
      rosina: {
        nome: 'Rosina, mia sorella', chiamata: 'Rosì', ruolo: 'sorella', legame_iniziale: 1,
        impressioni: {
          bassa: 'Risponde sì e pensa ad altro.',
          media: 'Mi tiene d\'occhio, e crede che non me ne accorga.',
          alta: 'Mi dice quello che agli altri tace.'
        }
      },
      ferdinando: {
        nome: 'Don Ferdinando C.', chiamata: 'Don Ferdinà', ruolo: 'galantuomo, figlio di don Vincenzo', legame_iniziale: 0,
        impressioni: {
          bassa: 'È cortese. Tiene la porta aperta alle mie spalle.',
          media: 'Mi dà del voi. È il primo.',
          alta: 'Mi ascolta fino in fondo, e non è obbligato.'
        }
      }
    },

    // =============================================================== tratti
    tratti: {
      leggere: { nome: 'So leggere', descrizione: 'Prima il nome mio, poi tutto il resto. Le carte dei signori non mi fanno più paura; mi fanno rabbia.' },
      tratturi: { nome: 'Conosco i tratturi', descrizione: 'Di notte, senza luna, so dove porta una strada d\'erba e dove si beve.' },
      mentire: { nome: 'Mento bene', descrizione: 'Poche parole, una cosa vera in mezzo, e gli occhi fermi.' },
      comandare: { nome: 'So dare un ordine', descrizione: 'A ognuno la cosa sua, detta corta. E poi stare a guardare se la fa.' }
    },

    // ============================================================= archivio
    archivio: {
      arch_cornice: {
        titolo: 'Il signore col quaderno', etichetta: 'inventato',
        testo: [
          'Crocco morì detenuto a Portoferraio il 18 giugno 1905. In carcere scrisse la propria vita, a partire dal 1889, e verso il 1902 rispose alle domande di un intervistatore.',
          'Il visitatore che in questo gioco lo ascolta e prende appunti non è nessuna persona precisa. La cella, le interruzioni e le frasi del vecchio sono scritte da noi.',
          'Il ragazzo che il vecchio ricorda non è per forza quello che fu. Ogni tanto si può fargli raccontare una cosa più grande di com\'era: quelle risposte le abbiamo inventate noi. Le carte sul tavolo, invece, restano quelle.',
          'Alcune delle carte che tira fuori, un visitatore di quegli anni non poteva averle: il libro di Cascella è del 1907, il Dizionario Biografico del 1985, la Storia d\'Italia di Montanelli del 1979, i libri di Ettore Cinnella e Carmine Pinto del 2010 e del 2022. Le abbiamo messe lo stesso sul suo tavolo, perché il racconto si possa confrontare con quello che si è trovato dopo.'
        ],
        fonti: [DBI, RIBOLLA, 'Ettore Cinnella, Carmine Crocco. Un brigante nella grande storia, Della Porta, 2010, capp. I e VIII']
      },
      arch_portoferraio: {
        titolo: 'Il bagno penale', etichetta: 'controverso',
        immagine: {
          src: 'img/epoca/portoferraio_signorini.jpg',
          alt: 'Dipinto di un camerone del carcere con due file di detenuti in divisa a righe e alcuni uomini in abito scuro.',
          didascalia: 'Il bagno penale di Portoferraio, dipinto da Telemaco Signorini tra il 1888 e il 1894.',
          credito: 'Telemaco Signorini, Bagno penale a Portoferraio. Wikimedia Commons, pubblico dominio.'
        },
        testo: [
          'Crocco morì qui nel 1905. Il quadro è di qualche anno prima: mostra il luogo e la divisa dei detenuti.',
          'In rete si legge che il primo detenuto a destra è lui. Non è verificato: non ne abbiamo trovato conferma in una fonte d\'epoca, in un museo o in un catalogo. Può essere vero, e può essere un\'altra storia nata intorno al suo nome.'
        ],
        fonti: [DBI]
      },
      arch_ritratto: {
        titolo: 'La faccia di Crocco', etichetta: 'controverso',
        immagine: {
          src: 'img/epoca/crocco_ritratto.jpg',
          alt: 'Fotografia in bianco e nero di un uomo dalla lunga barba scura, con cappello e giacca abbottonata.',
          didascalia: 'Ritratto tradizionalmente identificato con Carmine Crocco. Data ignota.',
          credito: 'Fotografo ignoto, data ignota. Wikimedia Commons, pubblico dominio.'
        },
        testo: [
          'È la fotografia che oggi accompagna quasi sempre il suo nome. L\'identificazione è tradizionale, ma non è verificata su fonti d\'epoca: non si sa chi l\'abbia scattata, né quando, né quale archivio conservi l\'originale.',
          'Il ragazzo di questo capitolo, comunque, una faccia non ce l\'ha: di Crocco giovane non abbiamo trovato immagini.'
        ],
        fonti: ['La riproduzione su Wikimedia Commons, senza indicazione dell\'originale']
      },
      arch_carta: {
        titolo: 'Il Vulture sulla carta', etichetta: 'documentato',
        immagine: {
          src: 'img/epoca/carta_vulture_dettaglio.jpg',
          alt: 'Dettaglio di carta antica: il Vulture con Rionero e Melfi, il fiume Ofanto e il confine con la Puglia.',
          didascalia: 'Il Vulture e il confine pugliese, circa 1868 (dettaglio).',
          credito: 'Atlante Vallardi, circa 1868 (dettaglio). Beinecke Library / Wikimedia Commons, pubblico dominio.'
        },
        testo: [
          'Rionero, Melfi, Venosa, il castello di Lagopesole, l\'Ofanto e, appena oltre, la Puglia: quasi tutto il capitolo sta in questo pezzo di carta.',
          'La carta è di circa vent\'anni dopo, quando il Regno delle Due Sicilie non c\'era più. Una carta borbonica altrettanto leggibile non l\'abbiamo trovata.'
        ],
        fonti: ['Atlante Vallardi, Milano, circa 1868']
      },
      arch_contadini: {
        titolo: 'Quanto valeva una giornata', etichetta: 'documentato',
        immagine: {
          src: 'img/epoca/sposalizio_basilicata_1877.jpg',
          alt: 'Incisione di un corteo di nozze con donne dal capo velato e uomini col cappello, che scende la scalinata di una chiesa sotto la neve.',
          didascalia: 'Uno sposalizio in Basilicata: incisione del 1877 da un quadro di Giacomo Di Chirico.',
          credito: 'Da Giacomo Di Chirico, incisione di Centenari, L\'Illustrazione Italiana, 1877. Wikimedia Commons, pubblico dominio.'
        },
        testo: [
          'In un libro del 1839 l\'economista Luca de Samuele Cagnazzi stima per i contadini del Regno quindici o venti grana al giorno, niente la domenica e nelle feste. Scrive che i montanari di Basilicata stavano peggio dei contadini pugliesi. Lo citiamo di seconda mano.',
          'Le cifre che dà Crocco sulle proprie paghe non concordano tra loro, e sono in lire, non nella moneta del Regno. Alla masseria, scrive, la terra gliela assegnò il fattore, Marco Consiglio.',
          'L\'incisione dà un\'idea dei costumi. È una scena dipinta, non una cronaca, e viene trent\'anni dopo la giovinezza di Crocco.'
        ],
        fonti: ['Luca de Samuele Cagnazzi, 1839, citato in mezzogiornoerisorgimento.it', AUTOBIOGRAFIA]
      },
      arch_nascita: {
        titolo: 'Carmine Crocco, detto Donatello', etichetta: 'documentato',
        immagine: {
          src: 'img/epoca/vulture_1930.jpg',
          alt: 'Fotografia in bianco e nero: colline coltivate e, sullo sfondo, il profilo largo del monte Vulture.',
          didascalia: 'Il Vulture visto da San Fele, in una foto del 1930.',
          credito: 'Foto di Immanuel Friedlaender, 1930. ETH-Bibliothek / Wikimedia Commons, pubblico dominio.'
        },
        testo: [
          'Nasce a Rionero in Vulture il 5 giugno 1830, da Francesco, contadino, e Maria Gerarda Santomauro. Lo dice l\'atto di nascita. Il cognome è Crocco; Donatello, o Donatelli, è un soprannome che viene dal nonno.',
          'Lui scrive di essere nato «la prima domenica di giugno dell\'anno 1830». Il 5 giugno di quell\'anno era un sabato.',
          'Nell\'intervista in carcere uscita nel 1903 lo presentano così: «di anni settantasei». Ma se i trentotto anni di carcere che dice di compiere ad agosto si contano dal 1864, si era nel 1902, e con quell\'atto di nascita ne aveva settantadue.',
          'La fotografia è di un secolo dopo la sua nascita: serve solo a dare un\'idea del monte sotto cui sta Rionero.'
        ],
        fonti: [DBI, 'Atto di nascita, in Ettore Cinnella, Carmine Crocco, 2010, cap. III', PINTO, AUTOBIOGRAFIA, RIBOLLA]
      },
      arch_martino: {
        titolo: 'Chi gli insegnò a leggere', etichetta: 'controverso',
        immagine: {
          src: 'img/epoca/crocco_schizzo_penta.jpg',
          alt: 'Disegno a penna del profilo di un uomo anziano, rasato, con la giubba del carcere.',
          didascalia: 'Crocco detenuto a Santo Stefano. È un disegno di Penta, non una fotografia.',
          credito: 'Disegno di Pasquale Penta. Wikimedia Commons, pubblico dominio.'
        },
        testo: [
          'Crocco racconta di uno zio Martino, «un vecchio sergente maggiore d\'artiglieria», che avrebbe perso una gamba a Saragozza e fu il suo maestro. Nel libro dello storico Carmine Pinto, invece, lo zio la gamba la perse in Russia, con l\'esercito di Napoleone.',
          'Lo psichiatra Pasquale Penta, che lo visitò, riferisce un\'altra cosa: a scuola non andò mai, e imparò da pastore, un po\' da solo e un po\' con l\'aiuto di qualche compagno. Al processo del 1872 Crocco stesso disse che i primi rudimenti li aveva avuti dal padre. Il Dizionario Biografico parla di uno zio che gli diede un\'istruzione modestissima, e non ne fa il nome. Ettore Cinnella allo zio Martino crede: pensa che ai giudici Crocco volesse dire soltanto di non essere mai andato a scuola.',
          'Il compito con il carbone è inventato dal gioco.'
        ],
        fonti: [AUTOBIOGRAFIA, 'Pasquale Penta, citato in Del Zio 1903, fine del cap. V', DBI, CINNELLA, PINTO]
      },
      arch_autobiografia: {
        titolo: 'L\'autobiografia', etichetta: 'documentato',
        testo: [
          'Quasi tutto ciò che si racconta dell\'infanzia di Crocco viene da Crocco, che scrive in carcere una quarantina d\'anni dopo i fatti.',
          'Il testo uscì a Melfi nel 1903, a cura di Eugenio Massa, capitano dell\'esercito, che ne corresse la lingua. Quanto lo abbia corretto è ancora discusso. Cinnella fa tre ipotesi: Massa lo riscrisse, oppure lavorò su degli appunti, oppure qualcuno lo aveva già ripulito in carcere. Crocco aveva scritto la sua vita anche per lo psichiatra Pasquale Penta, che quelle carte le perse. Frammenti di un altro manoscritto, molto diverso, uscirono nel 1907 nel libro di Francesco Cascella.',
          'Basilide Del Zio, medico dei distaccamenti militari, lo ritiene scritto davvero da Crocco, ma pieno di menzogne ed esagerazioni. Dichiara però di scrivere contro di lui. Indro Montanelli, nel 1979, trovò il libro enfatico e reticente, ma «abbastanza sincero». Per il Dizionario Biografico restano una fonte indispensabile, e poco credibile proprio sull\'infanzia.',
          'Anche Salvatore Di Giacomo, nel 1904, avvertiva che in racconti così può «scivolare la menzogna o l\'esagerazione». Crocco giura di aver scritto «la verità pura e semplice». Nella stessa pagina, però, dice che per vergogna si mantiene spesso «in un prudente riserbo»: certe cose, dunque, le tace, e lo ammette.'
        ],
        fonti: [AUTOBIOGRAFIA, CASCELLA, DEL_ZIO, DBI, CINNELLA, MONTANELLI, DI_GIACOMO]
      },
      arch_cane: {
        titolo: 'Il cane e il calcio', etichetta: 'controverso',
        testo: [
          'Il levriero, il coniglio, la frusta, il calcio alla madre incinta: tutto sta soltanto nell\'autobiografia. Crocco tace il cognome del signore, che chiama Vincenzo C.',
          'Chi ha preparato questo gioco non ha trovato nessun riscontro indipendente. Il Dizionario Biografico considera il racconto poco credibile, costruito sul modello del contadino che si fa brigante per vendicare l\'onore. Ettore Cinnella scrive che quanto ci sia di vero «è impossibile dire». Di certo, per lui, ci sono solo due cose: il padre in prigione per qualche tempo e la madre in manicomio. Carmine Pinto è più netto: le offese alla famiglia erano una giustificazione, già smontata dall\'accusa al processo del 1872 e ripresa nel libro del 1903.',
          'Nel racconto di Crocco, però, anche don Vincenzo ha un momento da uomo: dopo il calcio si chiude in camera e piange, «per l\'onta e per il rimorso».',
          'Anche i tempi non tornano: la madre, incinta di cinque mesi nell\'aprile del 1836, resta a letto fino al maggio del 1839, e l\'autobiografia non spiega come. In quegli anni, scrive, il re era Francesco II, che nel 1836 era appena nato. Qualche pagina dopo, a far uscire il padre dal carcere, il re è Ferdinando II, ed è quello giusto.',
          'La storia, però, è passata nei libri di grande diffusione. Salvatore Di Giacomo, nel 1904, chiama «confutabili» queste memorie, eppure il cane, il calcio e la pazzia li riassume senza un dubbio. Nella Storia d\'Italia di Indro Montanelli, del 1979, il cane e il coniglio sono un fatto, messo «all\'origine della sua rivolta», senza dire che a raccontarlo è solo Crocco.'
        ],
        fonti: [AUTOBIOGRAFIA, DBI, DEL_ZIO + ', prefazione', CINNELLA, PINTO, MONTANELLI, DI_GIACOMO]
      },
      arch_porta: {
        titolo: 'La porta', etichetta: 'inventato',
        testo: [
          'L\'ordine del padre, la mezza porta e il gancio non sono in nessuna fonte. Nemmeno il signore che passa col cane qualche giorno prima.',
          'Nell\'autobiografia il cane entra e basta. Il gioco ha aggiunto una cosa che il vecchio avrebbe potuto tacere.',
          'Nostra è anche la domanda su che cosa facesse lui durante il calcio, con le due risposte. L\'autobiografia racconta le frustate ai bambini; il morso al signore l\'abbiamo inventato.'
        ],
        fonti: []
      },
      arch_cecco: {
        titolo: 'La fucilata e lo zio Cecco', etichetta: 'controverso',
        testo: [
          'Secondo l\'autobiografia qualcuno sparò a don Vincenzo vicino a La Torre, a circa tre miglia da Rionero. Il padre di Crocco fu arrestato benché fosse a Venosa, e ventotto testimoni non bastarono.',
          'Al funerale di Francesco A., lo zio Cecco, il parroco don Leonardo Cecero lesse la sua confessione: era stato lui, per vendicare la trovatella Margherita. Il parroco andò a Napoli, dal re, e il padre fu scarcerato dopo trentuno mesi.',
          'Poche pagine prima, nello stesso libro, la storia è un\'altra: chi spara è un «vile», che prepara false testimonianze per far condannare il padre, e la mandante è «una druda di Don Vincenzo», cioè una sua amante. Crocco non mette d\'accordo le due versioni.',
          'In rete ne circola una terza, attribuita allo storico Tommaso Pedio: il padre sarebbe stato liberato dopo il 1845, grazie a un parente dell\'uomo salvato dall\'Ofanto. Non è verificata su fonti d\'epoca, e il libro di Pedio non l\'abbiamo letto. Nell\'autobiografia, nel 1845, il padre è già libero.',
          'Il parroco, scrive ancora, chiese perdono ai figli e ai nipoti di quelli che erano stati fucilati al posto di Cecco, per i suoi delitti più vecchi. Atti che confermino tutto questo non ne sono stati trovati.'
        ],
        fonti: [AUTOBIOGRAFIA]
      },
      arch_arresto: {
        titolo: 'Il padre in carcere', etichetta: 'controverso',
        testo: [
          'La fucilata vicino a La Torre, i Santangelo di Venosa, i ventotto testimoni e gli altri cinque arrestati vengono dall\'autobiografia. Atti che lo confermino non ne abbiamo trovati. Che il padre sia stato in prigione per qualche tempo, Ettore Cinnella lo dà per certo; il perché lo racconta solo Crocco, e Carmine Pinto non gli crede. Si legge a volte che a sparare fu il padre: nel racconto di Crocco non è così.',
          'Il padre legato che si ferma sulla soglia è una scena del gioco. Che dal carcere di Potenza scrivesse «lettere strazianti» lo dice Crocco; questa lettera, la croce al posto della firma e il ragazzo che la legge sono nostri.'
        ],
        fonti: [AUTOBIOGRAFIA, CINNELLA, PINTO]
      },
      arch_madre: {
        titolo: 'Maria Gerarda', etichetta: 'controverso',
        testo: [
          'Si chiamava Maria Gerarda Santomauro: così l\'atto di nascita del figlio. In giro si legge altro. Il Dizionario Biografico scrive Gerardi, che per Cinnella è un errore; la sentenza del 1872 scrive Libutti. Libutti è anche il cognome falso che Crocco diede nel 1861 al giudice di Cerignola: «Francesco Libutti». Per Pinto era il nome di un massaro dei Fortunato.',
          'Il figlio, nell\'autobiografia, scrive «Maria Gera di Santo Mauro»: il cognome c\'è, ma spezzato. Di Giacomo, che quel libro lo riassume, ne prende solo l\'inizio, e la madre diventa Maria Gera.',
          'Crocco scrive che perse la ragione dopo l\'arresto del marito e che morì nel manicomio di Aversa. Del Zio, riassumendo Penta, dà l\'anno 1851. Che sia stata in manicomio, per Cinnella, è certo. Il motivo e l\'anno possono venire da Crocco stesso: atti del manicomio non ne abbiamo trovati.',
          'Neppure sul quando i racconti vanno d\'accordo. Per Di Giacomo era già morta quando il marito uscì dal carcere, e Carmine aveva quindici anni. Nell\'intervista Crocco la fa morire mentre lui è soldato. Nel libro la data non c\'è.',
          'Le parole sul serpente sono nell\'autobiografia. Che quel giorno vedesse lontano lo scrive lui, quando il seguito si sapeva già. Lo scranno accanto alla porta e il formaggio sono del gioco.'
        ],
        fonti: [AUTOBIOGRAFIA, DBI, DEL_ZIO + ', capp. I e V', SENTENZA, CINNELLA, PINTO, RIBOLLA, DI_GIACOMO]
      },
      arch_pastori: {
        titolo: 'Ragazzi di pecore', etichetta: 'documentato',
        immagine: {
          src: 'img/epoca/pastore_palizzi.jpg',
          alt: 'Dipinto: un ragazzo con giacca rossa e cappello guida un gregge di pecore con un cane.',
          didascalia: 'Un pastore e il suo gregge, in un dipinto di Giuseppe Palizzi. Luogo e data non sono indicati.',
          credito: 'Giuseppe Palizzi, olio su tela. Wikimedia Commons, pubblico dominio.'
        },
        testo: [
          'Il Dizionario Biografico conferma, senza dettagli, che Crocco lavorò da pastore e contadino tra Puglia e Basilicata, e dice che cominciò a sei anni. Nell\'autobiografia a quell\'età il cane è appena entrato in casa, e in Puglia lui ci va solo anni dopo, quando arrestano il padre. Le due cose non vanno d\'accordo.',
          'Pinto scrive che lavorò anche come mandriano dei Fortunato, i grandi proprietari di Rionero. Nell\'autobiografia, per quello che ne abbiamo letto, Crocco non li nomina tra i suoi padroni. Del Zio ne indica altri: scrive che fu capraio dei Saraceno, ricchi proprietari di Atella.',
          'Crocco dice di aver avuto la sorte di Donato, ma presso un altro padrone: non scrive che in Puglia fossero insieme.',
          'Le greggi passavano l\'inverno in pianura e l\'estate in montagna, lungo i tratturi: nelle carte della dogana di Foggia, che per secoli governò quei passaggi, le regole di viaggio ci sono tutte. Nel 1862 un giornale lucano scriveva degli armenti del Melfese «che lasciano i piani di Puglia» per i pascoli e le acque di questi monti. Comandava il massaro; sotto di lui il sottomassaro, i pastori, i ragazzi, il casaro.',
          'Il dipinto dà un\'idea del mestiere e basta: non è una scena lucana o pugliese, e non documenta la transumanza.'
        ],
        fonti: [DBI, AUTOBIOGRAFIA, PINTO, 'ugodugo.it, pagina su tratturi e transumanza (riferita al Molise)', 'Domenico De Martino, Lavoro istorico positivo sul Tavoliere di Puglia, 1859 (raccolta di atti)', DEL_ZIO + ', documento VI']
      },
      arch_galline: {
        titolo: 'Due galline', etichetta: 'controverso',
        testo: [
          'Nel secondo manoscritto, verso il 1842, il giovane Carmine guarda le vacche dalle parti di Pierno. Ruba due galline, va a confessarsi alla festa e paga venticinque soldi.',
          'È un ragazzo molto diverso dal vendicatore dell\'autobiografia stampata nel 1903. Il testo che abbiamo letto in rete è dichiarato provvisorio.'
        ],
        fonti: [CASCELLA + ', pp. 316–317']
      },
      arch_ofanto: {
        titolo: 'L\'uomo salvato', etichetta: 'controverso',
        immagine: {
          src: 'img/epoca/ofanto_santa_venere_1884.jpg',
          alt: 'Incisione di un vecchio ponte di pietra a più arcate sul fiume Ofanto, sotto un\'altura rocciosa.',
          didascalia: 'Il ponte di Santa Venere sull\'Ofanto, in una stampa del 1884.',
          credito: 'L\'Illustrazione Italiana, 1884. Wikimedia Commons, CC0.'
        },
        testo: [
          'Crocco scrive di aver salvato dall\'Ofanto, nel 1845, Giovanni Aquilecchia di Atella, uomo ricco, e di averne avuto cinquanta scudi. Spesso si legge cinquanta ducati: nel testo sono scudi.',
          'È lui l\'unico testimone. Un Aquilecchia di Melfi fu arrestato nel 1861 come suo favoreggiatore e poi prosciolto, ma un legame con l\'uomo del fiume non è accertato.',
          'La stampa serve a dare un\'idea del fiume, una quarantina d\'anni dopo. Il punto del salvataggio non è noto.'
        ],
        fonti: [AUTOBIOGRAFIA, DBI]
      },
      arch_compagni: {
        titolo: 'Rocco, Nunzio e il massaro Saverio', etichetta: 'inventato',
        testo: [
          'Non sono mai esistiti. Dai testi che abbiamo letto non risulta chi fosse con Crocco sulla riva dell\'Ofanto, né se ci fosse qualcuno.',
          'Sono inventati anche la notte delle novanta pecore, la corda, gli ordini dati sulla riva e la sorte del denaro.'
        ],
        fonti: []
      },
      arch_cappello: {
        titolo: 'Il cappello', etichetta: 'inventato',
        testo: [
          'La domenica del cappello è una scena del gioco. Viene però da cose che Crocco scrive: il calzolaio del vicinato che faceva la spia, il padre tornato sotto sorveglianza e deciso a non ribellarsi, il figlio che voleva convincerlo del contrario.',
          'Anche la casa l\'abbiamo cambiata. Nell\'autobiografia il padre, in quegli anni, resta «al podere del suo padrone», e Carmine torna a Rionero solo con Rosina, che gli tiene la casa. Nel gioco il padre abita a Rionero.'
        ],
        fonti: [AUTOBIOGRAFIA]
      },
      arch_ferdinando: {
        titolo: 'Don Ferdinando', etichetta: 'controverso',
        testo: [
          'Lo conosciamo solo dall\'autobiografia. Nel maggio del 1847 Crocco cerca di provocarlo e ne riceve ospitalità, l\'offerta di un posto di fattore e la promessa di un aiuto per l\'esonero dalla leva.',
          'Crocco scrive che era «immischiato nei partiti politici» e che a Napoli, il 15 maggio 1848, «fu trucidato dagli svizzeri mercenari sotto il palazzo del Duca di Gravina». Gli scontri di quel giorno sono storia. Luigi Settembrini, che era a Napoli, scrive che palazzo Gravina, «dove era il Circolo nazionale», fu bruciato. Ad assalirlo, però, dice che furono le guardie reali; gli Svizzeri li racconta in altre strade. Su don Ferdinando non è stato trovato nessun riscontro.',
          'Così l\'unico signore buono di questa storia muore per mano dei soldati del re, e pochi mesi dopo Crocco è un soldato del re. Lui, nel libro, mette le due cose una dopo l\'altra e non le commenta.',
          'Nell\'autobiografia il giovane signore legge un manoscritto di Carmine sulle sventure della famiglia. Gli altri modi di parlargli, il fucile posato sul tavolo e il cane zoppo sono del gioco.'
        ],
        fonti: [AUTOBIOGRAFIA, RICORDANZE + ', capp. XXI–XXII']
      },
      arch_quarantotto: {
        titolo: 'Rionero, aprile 1848', etichetta: 'controverso',
        testo: [
          'Nella primavera del 1848, con la Costituzione appena concessa, in Basilicata i contadini occuparono le terre demaniali. Lo racconta Giacomo Racioppi, che ne scrisse nel 1867: tumulti di plebe, a volte con il sangue, «come a Venosa». Per Carmine Pinto, nel Vulture si cominciò dalle tenute dei Fortunato a Gaudiano.',
          'Quello che il vecchio dice di Rionero, il sindaco costretto a togliere il dazio sul macinato e il bosco di Lagopesole invaso, non è verificato su fonti d\'epoca: l\'abbiamo letto soltanto in rete.',
          'Crocco aveva diciassette anni. Per Pinto quell\'anno, con un gruppo di pastori, assisté alle occupazioni. Che vi abbia preso parte non risulta. Le risposte che può dare al signore sono nostre, anche quella in cui sta davanti a tutti nel bosco: è il vecchio che si fa più grande.'
        ],
        fonti: [RACIOPPI + ', p. 13', PINTO]
      },
      arch_leva: {
        titolo: 'Soldato di Ferdinando II', etichetta: 'documentato',
        immagine: {
          src: 'img/epoca/borbonici_treno_1854.jpg',
          alt: 'Litografia a colori di un soldato borbonico in uniforme blu a cavallo, che guida un traino a due cavalli.',
          didascalia: 'Esercito delle Due Sicilie, 1854: un soldato del Treno, il corpo dei trasporti.',
          credito: 'Antonio Zezon, 1854. Wikimedia Commons, pubblico dominio.'
        },
        testo: [
          'Che Crocco sia stato soldato borbonico, e poi caporale, è documentato. Per Pinto entrò nell\'esercito il 15 marzo 1849. I giorni del viaggio, 19 e 26 marzo, e l\'elogio della propria condotta vengono da lui.',
          'La leva era per sorteggio, tra i diciotto e i venticinque anni; in artiglieria il servizio attivo durava otto anni. Chi poteva pagava un sostituto. Le cifre non concordano: Crocco parla di duecento scudi, la tariffa ufficiale era di duecentoquaranta ducati, e al sostituto ne davano subito quaranta. Secondo Pinto, Crocco disse anche di essere partito lui al posto di un notabile del paese.',
          'Dal lato dei Borbone la ricordavano in un altro modo. Giacinto De Sivo, nel 1861, scrive che il paese «dava senza sforzo centomila coscritti al suo re». Crocco invece racconta di aver cercato i soldi per non partire, e di essere partito perché non li trovò.',
          'I saluti sulla strada sono inventati, anche quello della fidanzata, che nel libro ha mezza riga. Nell\'autobiografia il padre non risulta a Rionero, e quando la madre fu portata ad Aversa non è detto: che nel 1849 fosse già là l\'abbiamo deciso noi.',
          'La litografia dà un\'idea delle uniformi di quegli anni. Non mostra un cannoniere, né il reparto di Crocco.'
        ],
        fonti: [DBI, PINTO, SENTENZA, AUTOBIOGRAFIA, LEVA, DE_SIVO]
      }
    },

    // =============================================================== schede
    schede: {
      crocco: {
        nome: 'Carmine Crocco', tipo: 'persona', etichetta: 'documentato',
        nomi: ['Carmine Crocco', 'Crocco'],
        testo: [
          'Nato a Rionero in Vulture nel 1830, pastore e contadino, soldato borbonico, poi capobrigante. In carcere scrisse la propria vita: quasi tutto ciò che si racconta della sua infanzia viene da lì.',
          'Il ritratto è quello che gli si attribuisce per tradizione. Non si sa chi l\'abbia scattato, né quando.'
        ],
        immagine: {
          src: 'img/epoca/crocco_ritratto.jpg',
          alt: 'Fotografia in bianco e nero di un uomo dalla lunga barba scura, con cappello e giacca abbottonata.',
          didascalia: 'Ritratto tradizionalmente identificato con Carmine Crocco. Data ignota.',
          credito: 'Fotografo ignoto, data ignota. Wikimedia Commons, pubblico dominio.'
        }
      },
      padre: {
        nome: 'Francesco Crocco', tipo: 'persona', etichetta: 'documentato',
        nomi: ['mio padre', 'Mio padre'],
        testo: [
          'Il padre di Carmine. L\'autobiografia lo dice pastore e contadino; il Dizionario Biografico, piccolo affittuario.',
          'Secondo Crocco era anche guardia urbana. Le parole che dice in questo gioco sono inventate.'
        ],
        immagine: {
          src: 'img/schede/padre.svg',
          alt: 'Un contadino sui quarant\'anni, magro, con la bisaccia in spalla, fermo sulla soglia di casa.',
          didascalia: 'Disegno d\'invenzione'
        }
      },
      madre: {
        nome: 'Maria Gerarda Santomauro', tipo: 'persona', etichetta: 'documentato',
        nomi: ['Gerarda', 'mia madre', 'Mia madre'],
        testo: [
          'La madre di Carmine, cardatrice di lana. Il cognome viene dall\'atto di nascita del figlio.',
          'In altri libri si legge Gerardi, o Libutti, o soltanto Maria Gera. Le parole che dice in questo gioco sono inventate.'
        ],
        immagine: {
          src: 'img/schede/madre.svg',
          alt: 'Una donna giovane col fazzoletto in testa, seduta, che carda la lana.',
          didascalia: 'Disegno d\'invenzione'
        }
      },
      donato: {
        nome: 'Donato', tipo: 'persona', etichetta: 'documentato',
        nomi: ['Donato'],
        testo: [
          'Il fratello maggiore di Carmine. Al processo del 1872 si raccontò che nel 1860 voleva farsi brigante anche lui: Carmine lo dissuase, e per sicurezza lo fece arrestare dalla guardia nazionale.',
          'Anche il soprannome della famiglia, Donatello, viene da un Donato: il nonno.'
        ],
        immagine: {
          src: 'img/schede/donato.svg',
          alt: 'Un ragazzo più grande, serio, con un fascio di legna sulla spalla.',
          didascalia: 'Disegno d\'invenzione'
        }
      },
      rosina: {
        nome: 'Rosina', tipo: 'persona', etichetta: 'controverso',
        nomi: ['Rosina'],
        testo: [
          'La sorella di Carmine. Secondo Carmine Pinto, nel 1864 fu arrestata e portata via da Rionero. La storia dell\'offesa, invece, viene solo dal fratello.',
          'Nell\'autobiografia è l\'unica sorella. In un\'intervista data in carcere, Crocco ne conta sei.'
        ],
        immagine: {
          src: 'img/schede/rosina.svg',
          alt: 'Una ragazza col fazzoletto annodato, il mento alto, davanti a una porta.',
          didascalia: 'Disegno d\'invenzione'
        }
      },
      zio_martino: {
        nome: 'Lo zio Martino', tipo: 'persona', etichetta: 'controverso',
        nomi: ['zio Martino', 'Martino'],
        testo: [
          'Secondo Crocco, un vecchio sergente maggiore d\'artiglieria, senza una gamba, che faceva il maestro e gli insegnò a leggere.',
          'Ettore Cinnella lo dà per vero; il Dizionario Biografico parla soltanto di uno zio, senza nome. Lo psichiatra Penta scrive invece che Crocco imparò da pastore, quasi da solo, e nel 1872 Crocco disse di aver imparato dal padre.'
        ],
        immagine: {
          src: 'img/schede/zio_martino.svg',
          alt: 'Un vecchio reduce dalla barba bianca, con una gamba di legno e un libro sulle ginocchia.',
          didascalia: 'Disegno d\'invenzione'
        }
      },
      don_vincenzo: {
        nome: 'Don Vincenzo C.', tipo: 'persona', etichetta: 'controverso',
        nomi: ['don Vincenzo', 'Don Vincenzo'],
        testo: [
          'Un signore di Rionero. Compare solo nell\'autobiografia, e Crocco ne tace apposta il cognome.',
          'Fuori dal suo racconto non se ne è trovata traccia.'
        ],
        immagine: {
          src: 'img/schede/don_vincenzo.svg',
          alt: 'Un galantuomo col cilindro e il frustino, visto di tre quarti, il viso in ombra.',
          didascalia: 'Disegno d\'invenzione'
        }
      },
      don_ferdinando: {
        nome: 'Don Ferdinando C.', tipo: 'persona', etichetta: 'controverso',
        nomi: ['don Ferdinando', 'Don Ferdinando'],
        testo: [
          'Il figlio di don Vincenzo. Anche lui compare solo nell\'autobiografia, senza cognome.',
          'Crocco lo descrive giovane, colto e cortese.'
        ],
        immagine: {
          src: 'img/schede/don_ferdinando.svg',
          alt: 'Un giovane signore elegante, in piedi vicino a una finestra, con dei fogli in mano.',
          didascalia: 'Disegno d\'invenzione'
        }
      },
      svizzeri: {
        nome: 'Gli Svizzeri', tipo: 'cosa', etichetta: 'documentato',
        nomi: ['Svizzeri'],
        testo: [
          'Soldati svizzeri di mestiere, al servizio del re di Napoli: quattro reggimenti. Luigi Settembrini, nemico dei Borbone, scriveva nel 1847 che avevano paga doppia e un vitto migliore di quello dei soldati del Regno.'
        ]
      },
      zio_cecco: {
        nome: 'Lo zio Cecco', tipo: 'persona', etichetta: 'controverso',
        nomi: ['zio Cecco'],
        testo: [
          'Nell\'autobiografia è Francesco A., un vecchio stimato da tutto il paese. Zio, qui, è un modo rispettoso di chiamare gli anziani.',
          'Lo conosciamo soltanto dal racconto di Crocco, che ne tace il cognome.'
        ],
        immagine: {
          src: 'img/schede/zio_cecco.svg',
          alt: 'Un vecchio dal viso buono, con il cappello posato sulle ginocchia.',
          didascalia: 'Disegno d\'invenzione'
        }
      },
      cecero: {
        nome: 'Don Leonardo Cecero', tipo: 'persona', etichetta: 'controverso',
        nomi: ['don Leonardo Cecero'],
        testo: [
          'Il parroco di Rionero, secondo l\'autobiografia. Non se ne è trovato riscontro in altre carte.',
          'Il don spettava ai preti come ai signori.'
        ],
        immagine: {
          src: 'img/schede/cecero.svg',
          alt: 'Un parroco di paese in tonaca, con un foglio aperto in mano.',
          didascalia: 'Disegno d\'invenzione'
        }
      },
      aquilecchia: {
        nome: 'Giovanni Aquilecchia', tipo: 'persona', etichetta: 'controverso',
        nomi: ['Giovanni Aquilecchia di Atella', 'Giovanni Aquilecchia'],
        testo: [
          'Un uomo ricco di Atella, secondo l\'autobiografia. Crocco è l\'unico a parlarne.',
          'Un Aquilecchia di Melfi compare in carte del 1861, ma un legame tra i due non è accertato.'
        ],
        immagine: {
          src: 'img/schede/aquilecchia.svg',
          alt: 'Un signore bagnato, avvolto in una coperta, con un bicchiere in mano.',
          didascalia: 'Disegno d\'invenzione'
        }
      },
      saverio: {
        nome: 'Saverio, il massaro', tipo: 'persona', etichetta: 'inventato',
        nomi: ['Saverio'],
        testo: [
          'Personaggio inventato dal gioco. Crocco lavorò davvero per dei padroni in Puglia, ma questo massaro non è mai esistito.'
        ],
        immagine: {
          src: 'img/schede/saverio.svg',
          alt: 'Un massaro robusto con il bastone, che conta con lo sguardo.',
          didascalia: 'Disegno d\'invenzione'
        }
      },
      rocco: {
        nome: 'Rocco', tipo: 'persona', etichetta: 'inventato',
        nomi: ['Rocco'],
        testo: [
          'Personaggio inventato dal gioco: un garzone di pecore, forte e lento.',
          'Crocco non dice con chi lavorasse in quegli anni.'
        ],
        immagine: {
          src: 'img/schede/rocco.svg',
          alt: 'Un ragazzo grande e grosso, con una corda arrotolata intorno al polso.',
          didascalia: 'Disegno d\'invenzione'
        }
      },
      nunzio: {
        nome: 'Nunzio', tipo: 'persona', etichetta: 'inventato',
        nomi: ['Nunzio'],
        testo: [
          'Personaggio inventato dal gioco: il più giovane dei garzoni, e il più svelto.'
        ],
        immagine: {
          src: 'img/schede/nunzio.svg',
          alt: 'Un ragazzino magro, già in corsa, che si volta appena.',
          didascalia: 'Disegno d\'invenzione'
        }
      },
      signore_quaderno: {
        nome: 'Il signore col quaderno', tipo: 'persona', etichetta: 'inventato',
        nomi: ['signore col quaderno'],
        testo: [
          'Personaggio inventato dal gioco. In carcere Crocco fu davvero intervistato, e visitato da uno psichiatra, ma questo visitatore non è nessuno dei due.'
        ],
        immagine: {
          src: 'img/schede/signore_quaderno.svg',
          alt: 'Un visitatore in abito scuro, seduto su uno sgabello, che scrive su un quaderno.',
          didascalia: 'Disegno d\'invenzione'
        }
      },
      fra_diavolo: {
        nome: 'Fra Diavolo', tipo: 'persona', etichetta: 'documentato',
        nomi: ['Fra Diavolo'],
        testo: [
          'Michele Pezza di Itri (1771–1806). Ricercato per due omicidi, divenne capobanda al servizio dei Borbone contro i francesi, e il re lo fece colonnello. Catturato, fu impiccato a Napoli.',
          'Per alcuni un eroe fedele al re, per lo storico Pietro Colletta un capo di assassini.'
        ],
        immagine: {
          src: 'img/schede/fra_diavolo.svg',
          alt: 'Un capobanda in giacca e mantello, con il fucile, su un sentiero tra le rocce.',
          didascalia: 'Disegno d\'invenzione'
        }
      },
      taccone: {
        nome: 'Taccone', tipo: 'persona', etichetta: 'controverso',
        nomi: ['Taccone'],
        testo: [
          'Capobanda in Basilicata al tempo dei francesi. Marco Monnier, nel 1862, racconta che entrò in Potenza con le autorità che gli andavano incontro in processione, e che nella cattedrale fece cantare un Te Deum per le sue vittorie. Poi si portò via a forza una ragazza di buona famiglia.',
          'Che si chiamasse Domenico Rizzo, di Laurenzana, che si dicesse re di Calabria e Basilicata e che finisse impiccato a Potenza nel 1810 si legge in rete, ma non è verificato su fonti d\'epoca.'
        ],
        immagine: {
          src: 'img/schede/taccone.svg',
          alt: 'Un uomo massiccio seduto come su un trono, con i suoi uomini in ombra alle spalle.',
          didascalia: 'Disegno d\'invenzione'
        }
      },
      vardarelli: {
        nome: 'I Vardarelli', tipo: 'persona', etichetta: 'documentato',
        nomi: ['Vardarelli'],
        testo: [
          'Gaetano Meomartino e i suoi fratelli: con una banda tutta a cavallo corsero la zona di Foggia, il Molise e la Puglia. Nel 1817 il re li perdonò e li assoldò contro gli altri briganti; l\'anno dopo furono uccisi a tradimento.',
          'Vardaro voleva dire sellaio, il mestiere del padre. Crocco scrive «Vandarelli».'
        ],
        immagine: {
          src: 'img/schede/vardarelli.svg',
          alt: 'Una banda di uomini a cavallo che attraversa di corsa una pianura.',
          didascalia: 'Disegno d\'invenzione'
        }
      },
      napoleone: {
        nome: 'Napoleone', tipo: 'persona', etichetta: 'documentato',
        nomi: ['Napoleone'],
        testo: [
          'Imperatore dei francesi. Dal 1806 al 1815 Napoli ebbe re messi da lui: prima Giuseppe Bonaparte, poi il cognato Gioacchino Murat. I Borbone si rifugiarono in Sicilia.',
          'Molti meridionali andarono soldati nelle sue guerre; altri si diedero alla macchia per combattere i francesi.'
        ],
        immagine: {
          src: 'img/schede/napoleone.svg',
          alt: 'Una colonna di soldati in marcia sulla neve, visti di spalle, dietro un cavaliere lontano.',
          didascalia: 'Disegno d\'invenzione'
        }
      },
      rionero: {
        nome: 'Rionero in Vulture', tipo: 'luogo', etichetta: 'documentato',
        nomi: ['Rionero in Vulture', 'Rionero'],
        testo: [
          'Il paese dove nacque Crocco, in Basilicata, ai piedi del Vulture. All\'inizio dell\'Ottocento contava più di undicimila abitanti.',
          'La fotografia mostra il monte, non il paese, ed è di un secolo dopo.'
        ],
        immagine: {
          src: 'img/epoca/vulture_1930.jpg',
          alt: 'Fotografia in bianco e nero: colline coltivate e, sullo sfondo, il profilo largo del monte Vulture.',
          didascalia: 'Il Vulture visto da San Fele, in una foto del 1930.',
          credito: 'Foto di Immanuel Friedlaender, 1930. ETH-Bibliothek / Wikimedia Commons, pubblico dominio.'
        }
      },
      la_torre: {
        nome: 'La Torre', tipo: 'luogo', etichetta: 'controverso',
        nomi: ['La Torre', 'Torre'],
        testo: [
          'Una località a circa tre miglia da Rionero, secondo l\'autobiografia. Non abbiamo trovato altre carte che ne parlino a proposito di Crocco.'
        ],
        immagine: {
          src: 'img/schede/la_torre.svg',
          alt: 'Una strada di campagna che sale verso una vecchia torre e qualche casa.',
          didascalia: 'Disegno d\'invenzione'
        }
      },
      ofanto: {
        nome: 'L\'Ofanto', tipo: 'luogo', etichetta: 'documentato',
        nomi: ['Ofanto'],
        testo: [
          'Il fiume che per un lungo tratto divide la Basilicata dalla Puglia.',
          'La stampa è di fine Ottocento, e serve a dare un\'idea del luogo.'
        ],
        immagine: {
          src: 'img/epoca/ofanto_santa_venere_1884.jpg',
          alt: 'Incisione di un vecchio ponte di pietra a più arcate sul fiume Ofanto, sotto un\'altura rocciosa.',
          didascalia: 'Il ponte di Santa Venere sull\'Ofanto, in una stampa del 1884.',
          credito: 'L\'Illustrazione Italiana, 1884. Wikimedia Commons, CC0.'
        }
      },
      puglia: {
        nome: 'La Puglia', tipo: 'luogo', etichetta: 'documentato',
        nomi: ['Puglia'],
        testo: [
          'Appena oltre l\'Ofanto. Nelle sue pianure le greggi passavano l\'inverno, all\'incirca da settembre a maggio, e d\'estate risalivano in montagna.',
          'Crocco dice di averci lavorato per anni, da ragazzo.'
        ],
        immagine: {
          src: 'img/schede/puglia.svg',
          alt: 'Una pianura larga e bassa con un gregge lontano e una masseria all\'orizzonte.',
          didascalia: 'Disegno d\'invenzione'
        }
      },
      portoferraio: {
        nome: 'Portoferraio', tipo: 'luogo', etichetta: 'documentato',
        nomi: ['Portoferraio'],
        testo: [
          'Città dell\'isola d\'Elba, sede di un bagno penale. Crocco vi morì detenuto nel 1905.',
          'In rete si legge che il primo detenuto a destra, nel quadro, è lui: non è verificato.'
        ],
        immagine: {
          src: 'img/epoca/portoferraio_signorini.jpg',
          alt: 'Dipinto di un camerone del carcere con due file di detenuti in divisa a righe e alcuni uomini in abito scuro.',
          didascalia: 'Il bagno penale di Portoferraio, dipinto da Telemaco Signorini tra il 1888 e il 1894.',
          credito: 'Telemaco Signorini, Bagno penale a Portoferraio. Wikimedia Commons, pubblico dominio.'
        }
      },
      lagopesole: {
        nome: 'Lagopesole', tipo: 'luogo', etichetta: 'documentato',
        nomi: ['Lagopesole'],
        testo: [
          'Un castello e un grande bosco non lontano da Rionero. Il bosco era dei principi Doria.'
        ],
        immagine: {
          src: 'img/schede/lagopesole.svg',
          alt: 'Un castello massiccio su un\'altura, circondato da un bosco fitto.',
          didascalia: 'Disegno d\'invenzione'
        }
      },
      saragozza: {
        nome: 'Saragozza', tipo: 'luogo', etichetta: 'documentato',
        nomi: ['Saragozza'],
        testo: [
          'Città della Spagna, assediata durante le guerre di Napoleone.',
          'Che lo zio Martino vi abbia perso una gamba lo racconta soltanto Crocco; lo storico Carmine Pinto dice in Russia. Nelle fonti che abbiamo letto i soldati napoletani, in Spagna, risultano altrove: in Catalogna e a Valencia.'
        ],
        immagine: {
          src: 'img/schede/saragozza.svg',
          alt: 'Le mura di una città spagnola tra il fumo, con un cannone in primo piano.',
          didascalia: 'Disegno d\'invenzione'
        }
      },
      scudo: {
        nome: 'Lo scudo', tipo: 'cosa', etichetta: 'documentato',
        nomi: ['scudi'],
        testo: [
          'Una moneta. Nel Regno delle Due Sicilie i conti si facevano di solito in ducati, ma Crocco scrive scudi.',
          'Le somme che ricorda non concordano sempre tra loro: vanno prese con cautela.'
        ],
        immagine: {
          src: 'img/schede/scudo.svg',
          alt: 'Una pila di monete su un tavolo di legno.',
          didascalia: 'Disegno d\'invenzione'
        }
      },
      quota: {
        nome: 'La quota', tipo: 'cosa', etichetta: 'controverso',
        nomi: ['quota ottantacinque'],
        testo: [
          'Un pezzo di terra numerato, che la masseria dava a un contadino da coltivare. Il fitto, e l\'uso dei buoi, si pagavano al raccolto.',
          'Che a Crocco toccasse la numero 85, con una stalla, un paio di buoi e gli attrezzi, lo dice solo l\'autobiografia.'
        ],
        immagine: {
          src: 'img/schede/quota.svg',
          alt: 'Una striscia di terra arata con un cippo numerato al bordo e una coppia di buoi.',
          didascalia: 'Disegno d\'invenzione'
        }
      },
      tomolo: {
        nome: 'Il tomolo', tipo: 'cosa', etichetta: 'documentato',
        nomi: ['tomoli'],
        testo: [
          'Un\'antica misura del Mezzogiorno, usata per il grano e per la terra. Cambiava da un luogo all\'altro.'
        ],
        immagine: {
          src: 'img/schede/tomolo.svg',
          alt: 'Un piccolo campo arato, con una zappa piantata al bordo.',
          didascalia: 'Disegno d\'invenzione'
        }
      },
      tratturo: {
        nome: 'Il tratturo', tipo: 'cosa', etichetta: 'documentato',
        nomi: ['tratturo', 'tratturi'],
        testo: [
          'Una larga strada d\'erba, fatta per le greggi che scendevano in pianura d\'autunno e tornavano in montagna prima dell\'estate.',
          'Fino al 1806 il passaggio era regolato dalla Dogana delle pecore.'
        ],
        immagine: {
          src: 'img/schede/tratturo.svg',
          alt: 'Una strada d\'erba larghissima che scende tra le colline, segnata dal passaggio delle pecore.',
          didascalia: 'Disegno d\'invenzione'
        }
      },
      rosolio: {
        nome: 'Il rosolio', tipo: 'cosa', etichetta: 'documentato',
        nomi: ['rosolio'],
        testo: [
          'Un liquore dolce, che nelle case signorili si offriva agli ospiti.'
        ],
        immagine: {
          src: 'img/schede/rosolio.svg',
          alt: 'Una bottiglietta di vetro lavorato con due bicchierini e un piatto di biscotti.',
          didascalia: 'Disegno d\'invenzione'
        }
      },
      leva: {
        nome: 'La leva e l\'esonero', tipo: 'cosa', etichetta: 'documentato',
        nomi: ['esonero', 'dalla leva'],
        testo: [
          'I soldati si prendevano a sorte tra i giovani dai diciotto ai venticinque anni. In artiglieria il servizio attivo durava otto anni.',
          'Chi aveva denaro poteva pagare perché partisse un altro al posto suo.'
        ],
        immagine: {
          src: 'img/schede/leva.svg',
          alt: 'Un registro aperto accanto a un\'urna con dei numeri.',
          didascalia: 'Disegno d\'invenzione'
        }
      },
      guardia_urbana: {
        nome: 'La guardia urbana', tipo: 'cosa', etichetta: 'documentato',
        nomi: ['guardia urbana'],
        testo: [
          'Uomini del paese incaricati di mantenere l\'ordine. Nel racconto di Crocco, chi aveva quel posto aveva anche il fucile.',
          'Che il padre ne facesse parte lo dice soltanto Crocco.'
        ],
        immagine: {
          src: 'img/schede/guardia_urbana.svg',
          alt: 'Un fucile appeso al muro di una casa povera, sopra una giacca e un cappello.',
          didascalia: 'Disegno d\'invenzione'
        }
      },
      galantuomo: {
        nome: 'Il galantuomo', tipo: 'cosa', etichetta: 'documentato',
        nomi: ['galantuomo'],
        testo: [
          'Nel Mezzogiorno dell\'Ottocento non voleva dire uomo onesto: era il nome dei signori del paese, chi possedeva terra e non la lavorava con le proprie mani.'
        ],
        immagine: {
          src: 'img/schede/galantuomo.svg',
          alt: 'Un cilindro, un bastone col pomo e un paio di guanti posati su una sedia.',
          didascalia: 'Disegno d\'invenzione'
        }
      },
      massaro: {
        nome: 'Il massaro', tipo: 'cosa', etichetta: 'documentato',
        nomi: ['massaro'],
        testo: [
          'Chi comandava in una masseria di pecore. Sotto di lui venivano il sottomassaro, i pastori, i ragazzi e il casaro.'
        ],
        immagine: {
          src: 'img/schede/massaro.svg',
          alt: 'Un bastone da pastore, una bisaccia e una cinghia appesi accanto a un portone.',
          didascalia: 'Disegno d\'invenzione'
        }
      }
    },

    // ================================================================= nodi
    nodi: {

      // ----------------------------------------------------------- cornice
      apertura: {
        tipo: 'narrazione', luogo: 'Portoferraio, il carcere', anno: 'primi anni del Novecento', titolo: 'Il signore col quaderno',
        immagine: vignetta('portoferraio'),
        testo: [
          'Da qui il mare si vede a strisce, tra un ferro e l\'altro. I primi anni lo guardavo. Adesso lo sento e basta.',
          'Oggi è venuto un signore col quaderno. Si è seduto sullo sgabello, ha provato il pennino sull\'unghia. Vuole sapere com\'è cominciata.',
          'Mi chiamo Carmine Crocco, detto Donatello. Ho comandato uomini, e adesso chiedo permesso per l\'acqua. La mia vita l\'ho già scritta di mia mano; poi c\'è chi ha messo a posto le parole.',
          '«Allora la racconti a voce», dice il signore. «Come viene.»',
          'Viene così.'
        ],
        effetti: [{ archivio: 'arch_cornice' }, { archivio: 'arch_portoferraio' }], prossimo: 'casa'
      },

      casa: {
        tipo: 'narrazione', luogo: 'Rionero in Vulture', anno: 'prima del 1836', titolo: 'Due stanze annerite',
        immagine: vignetta('rionero'),
        testo: [
          'Due casupole nere di fumo, sotto una ripa. In una le bestie e il fieno, nell\'altra noi. Un letto di assi per padre e madre, un lettuccio per tre fratelli, i piccoli in una cesta.',
          'Mio padre Francesco teneva poche pecore e un pezzo di terra in affitto. Era anche guardia urbana, e aveva il fucile. Mia madre cardava la lana: aveva sempre le mani unte d\'olio, e il pane sapeva di pecora.',
          'Eravamo cinque figli. Donato, il più grande. Poi io, e Rosina, Antonio, Marco. Eravamo poveri e contenti.',
          'Il signore scrive *contenti* e ci fa sotto una riga. Fate pure.'
        ],
        effetti: [{ incontra: 'madre' }, { incontra: 'donato' }, { incontra: 'rosina' }, { archivio: 'arch_nascita' }],
        prossimo: 'mappa_c1'
      },

      mappa_c1: {
        tipo: 'mappa', luogo: 'Portoferraio, il carcere', anno: 'primi anni del Novecento', titolo: 'Che cosa gli racconto',
        immagine: vignetta('portoferraio'),
        testo: [
          { se: { non: { uno: [{ episodio: 'ep_carbone' }, { episodio: 'ep_cane' }] } }, testo: '«E poi?», dice il signore. Vorrebbe i fatti in fila, dal primo all\'ultimo. A me in fila non vengono. Me ne viene uno, e quello se ne tira dietro un altro.' },
          { se: { non: { uno: [{ episodio: 'ep_carbone' }, { episodio: 'ep_cane' }] } }, testo: 'E poi qui dentro, la notte, me la sono raccontata tante volte. Il ragazzo che ci trovo adesso è un po\' più coraggioso di com\'ero io. Gli voglio bene, e lo lascio fare.' },
          { se: { tutti: [{ episodio: 'ep_carbone' }, { non: { episodio: 'ep_cane' } }] }, testo: 'Lo zio Martino gli è piaciuto. Adesso però aspetta il cane: nel libro mio comincia tutto da lì, e lui il libro l\'ha letto.' },
          { se: { tutti: [{ episodio: 'ep_cane' }, { non: { episodio: 'ep_pecore' } }] }, testo: 'Il signore soffia sull\'inchiostro e volta pagina. «E dopo il cane?» Dopo il cane, per un pezzo, andò tutto storto. Bisogna vedere da che parte lo prendo.' },
          { se: { tutti: [{ episodio: 'ep_pecore' }, { non: { episodio: 'ep_fiume' } }] }, testo: 'Chiedo l\'acqua. La guardia ci mette il tempo suo, e io intanto penso a che cosa dire adesso.' },
          { se: { tutti: [{ episodio: 'ep_padre' }, { non: { episodio: 'ep_carbone' } }, { non: { episodio: 'ep_fiume' } }] }, testo: 'Dello zio Martino, che faceva il maestro, non gli ho detto niente. Ormai è tardi: gli ho appena detto che da ragazzo non sapevo leggere.' },
          { se: { qualita: ['ombra', '>=', 2] }, testo: 'Da un po\' il signore fa un segno piccolo accanto a certe righe. Non gli chiedo quali.' },
          { se: { tutti: [{ episodio: 'ep_fiume' }, { uno: [{ non: { episodio: 'ep_padre' } }, { non: { episodio: 'ep_madre' } }, { non: { episodio: 'ep_cappello' } }, { non: { episodio: 'ep_rosolio' } }] }] }, testo: 'Il signore ripassa le pagine col dito. Qualcuna, in mezzo, l\'ha lasciata bianca. «Queste le riempiamo?», dice. Se ne ho voglia. Se no gli racconto di come partii soldato, e per oggi basta.' },
          { se: { tutti: [{ episodio: 'ep_padre' }, { episodio: 'ep_madre' }, { episodio: 'ep_cappello' }, { episodio: 'ep_rosolio' }] }, testo: 'Il signore ripassa le pagine col dito. Di bianche non ne ha più. Resta da dire come partii soldato.' }
        ],
        episodi: [
          // Chi racconta prima la lettera dice di non saper leggere: il carbone, dopo, non si può più raccontare.
          { id: 'ep_carbone', titolo: 'Il carbone', nota: 'Lo zio Martino mi mette davanti a un muro.', vai: 'nome', se: { non: { episodio: 'ep_padre' } } },
          { id: 'ep_cane', titolo: 'Il levriero', nota: 'La porta di casa, un cane, e il padrone del cane.', vai: 'porta', obbligato: true },
          { id: 'ep_padre', titolo: 'La fucilata', nota: 'Si portano via mio padre. Poi arriva una lettera.', vai: 'arresto', dopo: ['ep_cane'] },
          { id: 'ep_pecore', titolo: 'Novanta pecore', nota: 'In Puglia, garzone. Una notte di guardia.', vai: 'notte', obbligato: true, dopo: ['ep_cane'] },
          { id: 'ep_madre', titolo: 'Il serpente', nota: 'Torno a casa a trovare mia madre.', vai: 'serpente', dopo: ['ep_pecore'] },
          { id: 'ep_fiume', titolo: 'L\'Ofanto in piena', nota: 'Un uomo nel fiume, e noi tre sulla riva.', vai: 'fiume', obbligato: true, dopo: ['ep_pecore'] },
          { id: 'ep_cappello', titolo: 'Il cappello', nota: 'Una domenica a Rionero, con mio padre.', vai: 'cappello', dopo: ['ep_fiume'] },
          { id: 'ep_rosolio', titolo: 'Don Ferdinando', nota: 'Il figlio di don Vincenzo m\'invita in casa sua.', vai: 'rosolio', dopo: ['ep_fiume'] }
        ],
        esci: 'Gli racconto come partii soldato',
        prossimo: 'leva'
      },

      // ------------------------------------------ ep_carbone, «Il carbone»
      nome: {
        tipo: 'ordine_ricevuto', da: 'martino', luogo: 'Rionero in Vulture', anno: 'prima del 1836', titolo: 'Il carbone',
        immagine: vignetta('zio_martino'),
        testo: [
          'In casa stava lo zio Martino. Sergente maggiore d\'artiglieria, e una gamba sola: la sinistra, a sentire lui, era rimasta a Saragozza. Diceva *Saragozza* come altri dicono il nome di uno che gli deve dei soldi. La faccia l\'ho persa. La voce no.',
          'Faceva il maestro. A me insegnava per niente, cioè gridando.',
          'Un pomeriggio mi mise in mano un pezzo di carbone e mi girò verso il muro della stalla.'
        ],
        ordine: 'Recluta, qua c\'è scritto Crocco. Lo copi dieci volte. A giocare ci vai quando hai finito.',
        esecuzioni: [
          { id: 'dieci', fatto: 'obbedito', etichetta: 'Lo copio dieci volte',
            testo: ['La prima sembrava una siepe. Alla sesta le due c di mezzo stavano dritte. Alla decima faceva buio e gli altri erano già rientrati, sudati, a raccontarsi il gioco.', 'Il nome però stava lì. Quello sul muro ero io.'],
            effetti: [{ tratto: 'leggere' }, { qualita: ['testa', 1] }, { legame: ['martino', 1] }, { memoria: 'Il mio nome col carbone, dieci volte, sul muro della stalla.' }] },
          { id: 'cannone', fatto: 'a_modo_tuo', etichetta: 'Lo copio tre volte e poi disegno un cannone',
            testo: ['Tre volte il nome. Poi le lettere mi vennero a noia e la C grande diventò una ruota. Con la ruota ci voleva il cannone. Col cannone ci voleva Saragozza.', 'Accanto ci scrissi *Martino*. Nessuno me l\'aveva chiesto.'],
            effetti: [{ tratto: 'leggere' }, { qualita: ['testa', 1] }, { memoria: 'Un cannone di carbone, e accanto il nome dello zio.' }] },
          { id: 'fuori', fatto: 'disobbedito', etichetta: 'Lascio il carbone ed esco a giocare',
            testo: ['Aspettai che russasse, con la gamba di legno appoggiata al muro. Uscii dalla parte delle bestie.', 'Giocammo ai briganti e ai gendarmi. Il gendarme non lo voleva fare nessuno.'],
            effetti: [{ memoria: 'Lo zio dormiva e io ero fuori.' }] }
        ],
        rapporto: {
          domanda: 'Allora? Leggimi che hai scritto.',
          risposte: [
            { id: 'letto', detto: 'verita', se: { fatto: ['nome', 'obbedito'] }, etichetta: '«Crocco. Dieci volte.»',
              testo: ['Contò col dito. Dieci. «Adesso nessuno ti può dire che c\'è scritta un\'altra cosa», disse. Non avevo sei anni e non capii. Dopo ho avuto tempo.'],
              effetti: [{ legame: ['martino', 1] }] },
            { id: 'cannone_vero', detto: 'verita', se: { fatto: ['nome', 'a_modo_tuo'] }, etichetta: '«Crocco, tre volte. E Martino.»',
              testo: ['Guardò il cannone a lungo. «Le ruote erano più alte», disse. Non mi fece finire le altre sette.'],
              effetti: [{ legame: ['martino', 2] }] },
            { id: 'fuori_vero', detto: 'verita', se: { fatto: ['nome', 'disobbedito'] }, etichetta: '«Niente. Sono uscito.»',
              testo: ['Non gridò. Si riprese il carbone e se lo mise in tasca. «Chi non sa leggere firma con la croce», disse. «E sopra la croce ci scrivono gli altri.»'] },
            { id: 'fuori_bugia', detto: 'bugia', se: { fatto: ['nome', 'disobbedito'] }, etichetta: '«C\'è scritto Crocco. L\'ho fatto io.»',
              testo: ['Sul muro c\'era solo la scritta sua. «Bella mano», disse. «Uguale alla mia.» E per un pezzo non mi chiamò più recluta.'],
              effetti: [{ qualita: ['cuore', -1] }, { legame: ['martino', -2] }] }
          ]
        },
        prossimo: 'carte_martino'
      },

      carte_martino: {
        tipo: 'carte', titolo: 'Chi gli insegnò a leggere', immagine: vignetta('carte'),
        intro: ['«Di questo zio», dice il signore, «non parlano tutti allo stesso modo.» E tira fuori un foglio.'],
        voci: [
          { chi: 'Carmine Crocco', fonte: 'Autobiografia, 1903', tono: 'indulgente', etichetta: 'controverso',
            testo: ['Racconta che il suo maestro fu lo zio Martino, «un vecchio sergente maggiore d\'artiglieria».'] },
          { chi: 'Pasquale Penta, psichiatra', fonte: 'Citato da B. Del Zio, 1903, fine del cap. V', tono: 'neutro', etichetta: 'controverso',
            testo: ['Lo visitò quando era detenuto. Scrive che a scuola non andò mai, e che imparò da pastore, «un po\' tra sé, un po\' aiutato da qualche compagno».'] },
          { chi: 'Carmine Crocco, davanti ai giudici', fonte: 'Processo di Potenza, 1872, da E. Cinnella, cap. III', tono: 'neutro', etichetta: 'controverso',
            testo: ['Disse che i primi rudimenti glieli aveva dati il padre.'] },
          { chi: 'Questa partita', tono: 'neutro', etichetta: 'inventato',
            testo: [
              { se: { fatto: ['nome', 'obbedito'] }, testo: 'Il nome sul muro c\'è, dieci volte. Nelle altre carte no.' },
              { se: { fatto: ['nome', 'a_modo_tuo'] }, testo: 'Il nome sul muro c\'è, tre volte, con un cannone accanto. Nelle altre carte no.' },
              { se: { fatto: ['nome', 'disobbedito'] }, testo: 'Sul muro c\'è solo la scritta dello zio. Il ragazzo era fuori a giocare, e a leggere imparò più tardi.' }
            ] }
        ],
        sblocca: ['arch_martino'], prossimo: 'mappa_c1'
      },

      // -------------------------------- ep_cane, «Il levriero» (obbligato)
      porta: {
        tipo: 'ordine_ricevuto', da: 'padre', luogo: 'Rionero in Vulture', anno: 'aprile 1836', titolo: 'Il gancio',
        immagine: vignetta('signorotto'),
        testo: [
          'Di quella mattina ho in mente la luce. Il resto l\'ho messo insieme dopo.',
          'Era aprile e mia madre aspettava il sesto. Cinque mesi. Cardava seduta di traverso.',
          'Qualche giorno prima era passato un signore, col cane al guinzaglio. Mia madre si era alzata in piedi, con me attaccato alla gonna. Lui guardò la casa e non salutò.',
          'Mio padre partiva all\'alba. In casa tenevamo i conigli, sciolti, sotto il letto. La carne la mangiavamo solo alle feste, ed era quella.',
          'Sulla soglia si aggiustò la bisaccia e cercò qualcuno con gli occhi. Donato era a far legna. C\'ero io.'
        ],
        ordine: 'Chiudi la mezza porta e metti il gancio. Ai conigli ci pensi tu.',
        esecuzioni: [
          { id: 'gancio', fatto: 'obbedito', etichetta: 'Chiudo e metto il gancio',
            testo: ['Il gancio era alto. Presi lo scranno, ci salii, lo infilai nell\'anello. Provai a tirare. Teneva.'] },
          { id: 'accosto', fatto: 'a_modo_tuo', etichetta: 'La accosto. Il gancio è troppo alto',
            testo: ['Per il gancio ci voleva lo scranno, e sullo scranno c\'era mia madre. La accostai bene. A vederla da fuori era chiusa.'] },
          { id: 'aperta', fatto: 'disobbedito', etichetta: 'La lascio aperta, che entri il sole',
            testo: ['Con la porta chiusa la stanza era una cantina. Lasciai aperto. Entrò una striscia di sole fino al letto, e i conigli ci si misero dentro a orecchie basse.'] }
        ],
        rapporto: {
          domanda: 'Carmine! L\'hai messo, il gancio?',
          risposte: [
            { id: 'si_vero', detto: 'verita', se: { fatto: ['porta', 'obbedito'] }, etichetta: '«Messo, tata!»',
              testo: ['Era già sulla strada. Alzò una mano senza voltarsi e andò.'],
              effetti: [{ legame: ['padre', 1] }] },
            { id: 'no_vero', detto: 'verita', se: { non: { fatto: ['porta', 'obbedito'] } }, etichetta: '«No, tata.»',
              testo: ['Si fermò. Guardò la strada, guardò me. Tornare indietro voleva dire perdere mezz\'ora di luce.', '«Allora stacci davanti tu», disse. E andò. Ci stetti davanti, sì. Un poco.'] },
            { id: 'si_falso', detto: 'bugia', se: { non: { fatto: ['porta', 'obbedito'] } }, etichetta: '«Messo, tata!»',
              testo: ['Alzò una mano senza voltarsi e andò tranquillo. Mi ricordo questo: quanto fu facile.'] }
          ]
        },
        prossimo: 'cane'
      },

      cane: {
        tipo: 'scelta', luogo: 'Rionero in Vulture', anno: 'aprile 1836', titolo: 'Il levriero',
        testo: [
          { se: { fatto: ['porta', 'obbedito'] }, testo: 'Era il cane di quel signore, un levriero magro e lucido, che mangiava meglio di noi. La mezza porta la saltò come niente. Il gancio non se ne accorse nemmeno.' },
          { se: { fatto: ['porta', 'a_modo_tuo'] }, testo: 'Era il cane di quel signore, un levriero magro e lucido, che mangiava meglio di noi. Spinse la mezza porta col muso. Si aprì piano, senza rumore.' },
          { se: { fatto: ['porta', 'disobbedito'] }, testo: 'Era il cane di quel signore, un levriero magro e lucido, che mangiava meglio di noi. Trovò aperto ed entrò, lungo la striscia di sole.' },
          'Prese un coniglio alla nuca e se lo portò fuori. Donato tornava con la legna. Lasciò cadere il fascio e tenne un randello solo. Un colpo bastò.',
          'Il padrone del cane arrivò col frustino. Don Vincenzo. Il cognome lo so, e non lo dico. Guardò il levriero in terra come non gli ho mai visto guardare un cristiano.',
          '«Chi è stato?»',
          'Donato aveva buttato il randello dietro di me. Mia madre stava uscendo, con la mano sulla pancia.'
        ],
        opzioni: [
          { id: 'zitto', etichetta: 'Sto zitto',
            testo: ['Guardai per terra. Donato pure. «Allora tutti e due», disse, e cominciò.'],
            effetti: [{ legame: ['donato', 1] }, { memoria: 'Zitti tutti e due, sotto il frustino.' }] },
          { id: 'io', etichetta: '«Io.»',
            testo: ['Avevo cinque anni e il randello era più lungo di me. Mi rise in faccia, e fu peggio. Poi cominciò, da me e da Donato insieme.', 'Donato di quella parola non mi disse mai niente. Però da allora, quando spezzava il pane, il pezzo grosso toccava a me.'],
            effetti: [{ legame: ['donato', 2] }, { memoria: '«Io», dissi. Avevo cinque anni.' }] },
          { id: 'donato', etichetta: 'Guardo Donato',
            testo: ['Non dissi niente. Lo guardai soltanto. Bastò. Il frustino cominciò da lui, e quando arrivò a me era già stanco.', 'Il signore col quaderno chiede se gliel\'ho mai detto, a mio fratello. Non ce n\'era bisogno. Stava guardando me.'],
            effetti: [{ flag: 'donato_tradito' }, { qualita: ['cuore', -1] }, { legame: ['donato', -3] }, { memoria: 'Ho guardato Donato, e don Vincenzo ha capito.' }] }
        ],
        prossimo: 'calcio'
      },

      calcio: {
        tipo: 'scelta', luogo: 'Rionero in Vulture', anno: '1836', titolo: 'Mia madre',
        testo: [
          'Mia madre si mise in mezzo. Non disse niente di grande. Disse: «Sono creature».',
          'Lui le diede un calcio nel ventre.',
          'Il signore scrive. Poi, senza alzare gli occhi: «E lei, in quel momento?»'
        ],
        opzioni: [
          { id: 'addosso', etichetta: '«Gli saltai addosso.»',
            testo: ['Gli presi coi denti la mano del frustino, e non mollavo. «A cinque anni», dice il signore. A cinque anni. Mi ricordo pure il sapore del guanto. Prima di oggi, il guanto, non me lo ricordavo.'],
            effetti: [{ qualita: ['ombra', 1] }, { memoria: 'La mano del signore tra i denti. Così l\'ho raccontata.' }] },
          { id: 'fermo', etichetta: '«Niente. Stavo contro il muro.»',
            testo: ['Contro il muro, con la bocca aperta. Donato almeno piangeva. Il signore aspetta il resto. Non c\'è.'],
            effetti: [{ qualita: ['cuore', 1] }, { memoria: 'Io contro il muro, con la bocca aperta.' }] }
        ],
        prossimo: 'sera_cane'
      },

      sera_cane: {
        tipo: 'narrazione', luogo: 'Rionero in Vulture', anno: '1836', titolo: 'Il fucile',
        testo: [
          'Nel libro ho scritto che poi don Vincenzo si chiuse in camera a piangere. «E lei come lo sa?», chiede il signore. Si sapeva, gli dico. A noi non ne arrivò niente.',
          'Mia madre restò a letto anni, e il sesto non nacque. A mio padre tolsero il posto di guardia, e col posto il fucile: un uomo offeso è meglio che non sia armato.',
          { se: { fatto: ['porta', 'obbedito'] }, testo: 'Quella sera mio padre provò il gancio con due dita. «Era messo», gli dissi. «Lo vedo», disse lui.' },
          { se: { tutti: [{ non: { fatto: ['porta', 'obbedito'] } }, { detto: ['porta', 'verita'] }] }, testo: 'Quella sera mio padre guardò la porta e poi me. Gliel\'avevo detto, la mattina, e lui era andato lo stesso. Non ne parlammo: ce n\'era per tutti e due.' },
          { se: { detto: ['porta', 'bugia'] }, testo: 'Quella sera mio padre chiese com\'era entrato il cane. «Ha saltato», dissi. Mia madre girò la faccia verso il muro. Lei la porta l\'aveva vista.' }
        ],
        prossimo: 'carte_cane'
      },

      carte_cane: {
        tipo: 'carte', titolo: 'Com\'entrò il cane', anno: '1836', immagine: vignetta('carte'),
        intro: ['Il signore volta indietro due pagine. «Sul cane», dice, «ci sono altre carte.»'],
        voci: [
          { chi: 'Carmine Crocco', fonte: 'Autobiografia, a cura di E. Massa, 1903', tono: 'indulgente', etichetta: 'controverso',
            testo: ['Crocco scrive: «Inaspettatamente un magnifico cane levriero entrò con un salto nella nostra stanza ed afferrato un coniglio se ne fuggì fuori.» Da lì fa cominciare la rovina della famiglia.'] },
          { chi: 'Basilide Del Zio, medico', fonte: 'Il brigante Crocco e la sua autobiografia, 1903, prefazione', tono: 'accusatorio', etichetta: 'controverso',
            testo: ['Di Crocco dice: «Inizia con spudorata menzogna la sua autobiografia». Sostiene che non c\'era nessuna famiglia da vendicare: c\'era il furto. Del cane, di don Vincenzo e del calcio, però, nel suo libro non parla mai.'] },
          { chi: 'Ettore Cinnella, storico', fonte: 'Carmine Crocco. Un brigante nella grande storia, 2010, cap. III', tono: 'neutro', etichetta: 'controverso',
            testo: ['Quanto ci sia di vero «è impossibile dire». Di certo, scrive, c\'è solo che il padre fu in prigione per qualche tempo e che la madre finì in manicomio.'] },
          { chi: 'Carmine Pinto, storico', fonte: 'Il brigante e il generale, 2022, cap. 5', tono: 'accusatorio', etichetta: 'controverso',
            testo: ['Per lui le offese alla famiglia sono una giustificazione trovata dopo. Al processo del 1872 l\'accusa le aveva già smontate, e nel libro Crocco le raccontò di nuovo.'] },
          { chi: 'Indro Montanelli, giornalista', fonte: 'Storia d\'Italia, vol. VI, 1979, «I briganti»', tono: 'popolare', etichetta: 'controverso',
            testo: ['Racconta il cane, il coniglio e la bastonata come cose successe, «un patetico episodio che ben illustra la condizione delle plebi meridionali». Che la fonte sia Crocco, in quel punto, non lo dice.'] },
          { chi: 'Questa partita', tono: 'neutro', etichetta: 'inventato',
            testo: [
              { se: { fatto: ['porta', 'obbedito'] }, testo: 'La porta era chiusa col gancio, e il cane la saltò. La porta è nostra, nell\'autobiografia non c\'è.' },
              { se: { fatto: ['porta', 'a_modo_tuo'] }, testo: 'La porta era accostata, senza gancio, e il cane la spinse. La porta è nostra, nell\'autobiografia non c\'è.' },
              { se: { fatto: ['porta', 'disobbedito'] }, testo: 'La porta era aperta, e il cane non ebbe bisogno di saltare. La porta è nostra, nell\'autobiografia non c\'è.' },
              { se: { scelto: ['calcio', 'addosso'] }, testo: 'Il vecchio dice che saltò addosso a don Vincenzo. Nelle carte quel morso non c\'è.' },
              { se: { scelto: ['calcio', 'fermo'] }, testo: 'Il vecchio dice che restò contro il muro.' }
            ] }
        ],
        sblocca: ['arch_cane', 'arch_porta', 'arch_autobiografia'], prossimo: 'mappa_c1'
      },

      // ------------------------------------------- ep_padre, «La fucilata»
      arresto: {
        tipo: 'narrazione', luogo: 'Rionero in Vulture', anno: 'dopo il 1839', titolo: 'La fucilata',
        immagine: vignetta('carcere_padre'),
        testo: [
          'Erano passati tre anni dal cane, e forse più. Un mattino, vicino a La Torre, qualcuno sparò a don Vincenzo che passava a cavallo. La palla gli portò via una ciocca di capelli.',
          'Mio padre quel giorno era a Venosa, a nove miglia, a lavorare per i Santangelo. Lo dissero i padroni, lo dissero ventotto testimoni. Ma a sparare doveva essere stato uno che aveva ragione di farlo, e in paese sapevano tutti chi aveva ragione.',
          'Con lui ne presero altri cinque. Alla polizia serviva portare via qualcuno, e che lo vedessero.',
          'Lo portarono via legato. Si fermò sulla soglia, e i gendarmi aspettarono.',
          { se: { fatto: ['porta', 'obbedito'] }, testo: 'Con le mani strette toccò il gancio. «Mettilo, la notte», mi disse. Come a uno grande.' },
          { se: { tutti: [{ non: { fatto: ['porta', 'obbedito'] } }, { detto: ['porta', 'verita'] }] }, testo: 'Con le mani strette toccò il gancio. «Stavolta mettilo», disse. Non era cattivo. Era solo stanco.' },
          { se: { detto: ['porta', 'bugia'] }, testo: 'Con le mani strette toccò il gancio. «Me l\'ha detto tua madre», disse. «Della porta.» Lo sapeva da anni. Me lo disse con le mani legate, credo, per non doverle usare.' },
          { se: { flag: 'donato_tradito' }, testo: 'Donato gli andò dietro fino all\'ultima casa. Io feci per seguirlo. «Tu resta», disse. «Tu guarda. Sei bravo a guardare.»' },
          { se: { non: { flag: 'donato_tradito' } }, testo: 'Donato gli andò dietro fino all\'ultima casa, e io dietro a Donato.' }
        ],
        effetti: [{ memoria: 'Mio padre legato, sulla soglia, che tocca il gancio.' }],
        prossimo: 'lettera'
      },

      lettera: {
        tipo: 'ordine_ricevuto', da: 'madre', luogo: 'Rionero in Vulture', anno: 'dopo il 1839', titolo: 'La lettera',
        effetti: [{ archivio: 'arch_arresto' }],
        testo: [
          'Dopo qualche settimana arrivò un foglio dal carcere. L\'aveva dettato lui e scritto un altro: di suo, mio padre ci aveva messo la croce.',
          'Mia madre si era appena rimessa in piedi. Mangiava poco. Si asciugò le mani dall\'olio per prendere la carta, e poi non la prese. Me la indicò col mento.',
          { se: { tratto: 'leggere' }, testo: 'Prima la lessi con gli occhi. La vigna non si vende. I testimoni non sono bastati. *Sarà lunga, Gerarda, non mi aspettate.*' },
          { se: { non: { tratto: 'leggere' } }, testo: 'Guardai il foglio. Righe fitte, come formiche. Riconobbi la croce in fondo e nient\'altro.' }
        ],
        ordine: 'Leggi. Tutto, e come sta scritto.',
        esecuzioni: [
          { id: 'tutto', fatto: 'obbedito', se: { tratto: 'leggere' }, etichetta: 'Leggo tutto, anche l\'ultima riga',
            testo: ['Lessi forte, come voleva lo zio Martino. L\'ultima riga mi uscì con la stessa voce delle altre. Ne fui fiero: non mi ero impuntato nemmeno una volta.'],
            effetti: [{ flag: 'l_tutto' }] },
          { id: 'salto', fatto: 'a_modo_tuo', se: { tratto: 'leggere' }, etichetta: 'Leggo, ma salto l\'ultima riga',
            testo: ['Lessi della vigna e dei testimoni. Poi piegai il foglio lungo la piega che aveva già.'],
            effetti: [{ flag: 'l_salto' }] },
          { id: 'rifiuto', fatto: 'disobbedito', se: { tratto: 'leggere' }, etichetta: 'Dico che è bagnata e non si legge',
            testo: ['Dissi che aveva preso acqua. Mia madre passò un dito sul foglio, asciutto, e aspettò.'],
            effetti: [{ flag: 'l_rifiuto' }] },
          { id: 'calzolaio', fatto: 'a_modo_tuo', se: { non: { tratto: 'leggere' } }, etichetta: 'Corro a farmela leggere dal calzolaio',
            testo: ['Il calzolaio sapeva leggere e aveva la porta sempre aperta. Me la lesse adagio, due volte, tenendo il segno col dito. *Sarà lunga, non mi aspettate.* Poi mi chiese chi veniva a trovarci, la sera.', 'Che portava le parole alla polizia lo sapevano tutti. A me lo dissero dopo.'],
            effetti: [{ flag: 'l_calzolaio' }, { flag: 'calzolaio' }] },
          { id: 'invento', fatto: 'disobbedito', se: { non: { tratto: 'leggere' } }, etichetta: 'Faccio finta di leggere',
            testo: ['Mossi il dito sulle righe e dissi quello che avrei voluto. Che stava bene. Che mangiava. Che ci pensava. Andavo a capo quando andava a capo il foglio.'],
            effetti: [{ flag: 'l_invento' }] }
        ],
        rapporto: {
          domanda: 'E quando torna? Non lo dice?',
          risposte: [
            { id: 'tutto_vero', detto: 'verita', se: { flag: 'l_tutto' }, etichetta: '«L\'ho letto, mà. Dice di non aspettarlo.»',
              testo: ['Fece sì con la testa, come quando al mercato le dicevano il prezzo. Quella sera mise in tavola sei scodelle, e la sua la lasciò vuota.'],
              effetti: [{ legame: ['madre', 1] }] },
            { id: 'tutto_mezza', detto: 'mezza', se: { flag: 'l_tutto' }, etichetta: '«Dice così per non illudervi. Ma torna.»',
              testo: ['Guardò il foglio, poi guardò me. Scelse me. Da quella notte lasciò il gancio tolto.'],
              effetti: [{ flag: 'madre_ingannata' }, { qualita: ['cuore', -1] }] },
            { id: 'tardi_vero', detto: 'verita', se: { uno: [{ flag: 'l_salto' }, { flag: 'l_rifiuto' }] }, etichetta: '«Dice che sarà lunga. Non ve lo volevo leggere.»',
              testo: ['«Te lo leggevo in faccia», disse. Si fece dare il foglio e se lo mise nel petto. Per giorni frusciò quando cardava.'],
              effetti: [{ legame: ['madre', 1] }] },
            { id: 'non_so', detto: 'verita', se: { flag: 'l_invento' }, etichetta: '«Non lo so, mà. Non so leggere.»',
              testo: ['Non mi picchiò. Riprese il foglio e lo guardò a lungo, tenendolo al contrario. Non sapeva leggere nemmeno lei.'],
              effetti: [{ legame: ['madre', 1] }] },
            { id: 'calz_vero', detto: 'verita', se: { flag: 'l_calzolaio' }, etichetta: '«Sarà lunga. L\'ha letto il calzolaio.»',
              testo: ['Alla prima cosa non disse niente. Alla seconda chiuse gli occhi. «Il calzolaio», disse.'],
              effetti: [{ qualita: ['testa', -1] }] },
            { id: 'presto', detto: 'bugia', se: { uno: [{ flag: 'l_salto' }, { flag: 'l_rifiuto' }, { flag: 'l_invento' }] }, etichetta: '«Presto, mà. Dice presto.»',
              testo: ['Quella sera mangiò. La notte tolse il gancio e si sedette accanto alla porta. E la notte dopo.', 'Una bugia buona, pensai. Avevo imparato come si fa: poche parole, e gli occhi fermi.'],
              effetti: [{ flag: 'madre_ingannata' }, { tratto: 'mentire' }, { qualita: ['cuore', -1] }] },
            { id: 'calz_bugia', detto: 'bugia', se: { flag: 'l_calzolaio' }, etichetta: '«Presto. Me l\'ha letto il calzolaio.»',
              testo: ['Al calzolaio non credeva, ma a me sì. Quella sera mangiò. La notte tolse il gancio e si sedette accanto alla porta. E la notte dopo.'],
              effetti: [{ flag: 'madre_ingannata' }, { tratto: 'mentire' }, { qualita: ['cuore', -1] }] }
          ]
        },
        prossimo: 'mappa_c1'
      },

      // --------------------------- ep_pecore, «Novanta pecore» (obbligato)
      notte: {
        tipo: 'ordine_ricevuto', da: 'massaro', luogo: 'Puglia, le terre basse', anno: 'primi anni Quaranta', titolo: 'Novanta',
        immagine: vignetta('tratturo'),
        effetti: [{ archivio: 'arch_pastori' }, { archivio: 'arch_carta' }, { incontra: 'rocco' }, { incontra: 'nunzio' }],
        testo: [
          'Mio padre l\'avevano messo in carcere per una cosa che non aveva fatto. Mia madre smise di mangiare, e poi di capire. I parenti si riunirono e ci spartirono come la roba di un morto. Rosina a una zia. Antonio a uno zio: morì bruciato, piccolo, poco dopo. Marco a un\'altra zia, quella che chiamavamo la ladra. Donato pastore sotto un padrone; io in Puglia, sotto un altro.',
          { se: { flag: 'donato_tradito' }, testo: 'Donato se ne andò di notte. A me lo disse Rosina, la mattina.' },
          { se: { scelto: ['cane', 'io'] }, testo: 'Donato, prima di partire, mi lasciò il suo coltello da pane. A lui, disse, gliene davano un altro. Non era vero.' },
          { se: { scelto: ['cane', 'zitto'] }, testo: 'Donato, prima di partire, mi diede metà del pane che si portava.' },
          'Il massaro si chiamava Saverio e contava tutto. Con me c\'erano due garzoni. Rocco, grosso, lento, che quando prendeva una cosa in mano bisognava pregarlo per fargliela posare. E Nunzio, il piccolo, che partiva prima della fine della frase.',
          'Una sera di freddo toccò a me e a Rocco. Nella bisaccia, pane e sale. Nel ricordo c\'è sempre la luna. Può darsi che ce l\'abbia messa io.'
        ],
        ordine: 'Stanotte guardate voi due. Non si dorme e non ci si allontana. Sono novanta, e domattina ne voglio novanta.',
        esecuzioni: [
          { id: 'sveglio', fatto: 'obbedito', etichetta: 'Resto sveglio tutta la notte',
            testo: ['Rocco si addormentò seduto, appena fu buio. Io no. Imparai che i cani abbaiano in un modo all\'uomo e in un altro al lupo, e che le pecore si zittiscono prima di loro.', 'All\'alba le contai tre volte. Novanta.'],
            effetti: [{ tratto: 'tratturi' }, { qualita: ['testa', 1] }] },
          { id: 'turno', fatto: 'a_modo_tuo', etichetta: 'Facciamo a turno: mezza notte io, mezza Rocco',
            testo: ['La mia mezza notte andò liscia: camminai lungo il tratturo e mi segnai in testa ogni pozzo. Poi svegliai Rocco. «Sono sveglio», disse, e lo disse dormendo.', 'All\'alba erano ottantanove. Mancava un agnello.'],
            effetti: [{ tratto: 'tratturi' }] },
          { id: 'agnello', fatto: 'disobbedito', etichetta: 'Abbiamo fame. Ci mangiamo un agnello',
            testo: ['Lo tenne Rocco, il coltello era mio. Facemmo un fuoco piccolo in un fosso. Mangiammo con le mani, senza parlare, e poi sotterrammo la pelle.', 'Era la prima carne dopo mesi. Se aspettate che vi dica che mi andò di traverso, posate la penna.'],
            effetti: [{ memoria: 'Un agnello, un fosso, un fuoco piccolo.' }] }
        ],
        rapporto: {
          domanda: 'Quante sono? E chi era sveglio?',
          risposte: [
            { id: 'novanta_vero', detto: 'verita', se: { fatto: ['notte', 'obbedito'] }, etichetta: '«Novanta. Io ero sveglio, Rocco dormiva.»',
              testo: ['Era la verità, tutta. A Rocco costò dieci cinghiate e la minestra. A me il massaro diede una cipolla in più. La mangiai, e Rocco mi guardava mangiarla.'],
              effetti: [{ flag: 'rocco_punito' }, { qualita: ['paura', 1] }, { qualita: ['banda', -1] }, { legame: ['rocco', -3] }, { legame: ['massaro', 2] }, { memoria: 'La cipolla che mi diedero per aver detto la verità.' }] },
            { id: 'novanta_mezza', detto: 'mezza', se: { fatto: ['notte', 'obbedito'] }, etichetta: '«Novanta. Eravamo svegli.»',
              testo: ['Il massaro guardò Rocco, che aveva ancora la paglia stampata in faccia. Ma le pecore c\'erano tutte e novanta. Se ne andò.', 'Rocco non mi ringraziò. Quella sera mi portò la sua coperta.'],
              effetti: [{ flag: 'rocco_amico' }, { qualita: ['banda', 1] }, { legame: ['rocco', 3] }] },
            { id: 'turno_vero', detto: 'verita', se: { fatto: ['notte', 'a_modo_tuo'] }, etichetta: '«Ottantanove. Abbiamo fatto a turno, l\'ho deciso io.»',
              testo: ['Mi prese a cinghiate, e l\'agnello me lo levò dalla paga. A Rocco niente. Rocco contava i colpi, gli si muovevano le labbra.'],
              effetti: [{ flag: 'rocco_amico' }, { qualita: ['banda', 1] }, { legame: ['rocco', 3] }, { memoria: 'Ho detto «l\'ho deciso io», e l\'ho pagato.' }] },
            { id: 'turno_rocco', detto: 'mezza', se: { fatto: ['notte', 'a_modo_tuo'] }, etichetta: '«Ottantanove. Toccava a Rocco, s\'è addormentato.»',
              testo: ['Era vero, a metà. L\'altra metà, che il turno l\'avevo voluto io, me la tenni. Rocco la sapeva. Prese le cinghiate e non disse una parola.'],
              effetti: [{ flag: 'rocco_punito' }, { qualita: ['paura', 1] }, { qualita: ['banda', -1] }, { legame: ['rocco', -3] }] },
            { id: 'agnello_vero', detto: 'verita', se: { fatto: ['notte', 'disobbedito'] }, etichetta: '«Ottantanove. Uno l\'abbiamo mangiato.»',
              testo: ['Non se l\'aspettava. Ci mise un momento a sfilarsi la cinghia. Ne prendemmo tante uguali, io e Rocco, e l\'agnello lo pagammo per mesi.', '«Potevi dire il lupo», mi disse Rocco la notte. Non era arrabbiato. Voleva capire.'],
              effetti: [{ qualita: ['banda', 1] }, { legame: ['rocco', 1] }] },
            { id: 'lupo', detto: 'bugia', se: { non: { fatto: ['notte', 'obbedito'] } }, etichetta: '«Ottantanove. È stato il lupo. Eravamo svegli, ma ha fatto in un momento.»',
              testo: ['Gli mostrai dove. Gli dissi da che parte era venuto, e come si erano zittiti i cani. Il massaro guardò la terra a lungo. «Il lupo», disse. E se ne andò.', 'Rocco tremava. Io no. Mi piacque, devo dirlo.'],
              effetti: [{ flag: 'lupo' }, { qualita: ['testa', 1] }, { tratto: 'mentire' }, { memoria: '«Il lupo», dissi. Il massaro guardava la terra.' }] },
            { id: 'agnello_rocco', detto: 'bugia', se: { fatto: ['notte', 'disobbedito'] }, etichetta: '«Ottantanove. Uno se l\'è mangiato Rocco.»',
              testo: ['Rocco aveva ancora il grasso sulle dita. Le mie le avevo pulite con la terra. Guardò me, non il massaro. Era così grosso che per picchiarlo ci misero un po\'.'],
              effetti: [{ flag: 'rocco_punito' }, { qualita: ['paura', 1] }, { qualita: ['banda', -1] }, { qualita: ['cuore', -1] }, { legame: ['rocco', -4] }, { tratto: 'mentire' }, { memoria: 'Le mani pulite con la terra.' }] }
          ]
        },
        prossimo: 'carte_ragazzo'
      },

      carte_ragazzo: {
        tipo: 'carte', titolo: 'Che ragazzo era', anno: 'primi anni Quaranta', immagine: vignetta('carte'),
        intro: ['Il signore ha tre fogli, e li mette in fila sul tavolo.'],
        voci: [
          { chi: 'Carmine Crocco', fonte: 'Autobiografia, 1903', tono: 'indulgente', etichetta: 'controverso',
            testo: ['Di quegli anni scrive: «io crebbi conducendo al pascolo armenti, crebbi col veleno nel cuore, colla rabbia nell\'animo, col vivo desiderio di offendere.»'] },
          { chi: 'Carmine Crocco, un altro manoscritto', fonte: 'In F. Cascella, Il brigantaggio, 1907, pp. 316–317', tono: 'popolare', etichetta: 'controverso',
            testo: ['Qui il ragazzo ruba due galline, va a confessarsi alla festa di Pierno e se la cava con venticinque soldi.'] },
          { chi: 'Basilide Del Zio, medico', fonte: 'Il brigante Crocco e la sua autobiografia, 1903', tono: 'accusatorio', etichetta: 'controverso',
            testo: ['Per lui in quella vita, dal principio, c\'è «sempre il furto», e mai l\'onore. Però gli riconosce una cosa: «non si nasce tale», e un\'altra educazione l\'avrebbe cambiato.'] },
          { chi: 'Questa partita', tono: 'neutro', etichetta: 'inventato',
            testo: [
              { se: { fatto: ['notte', 'obbedito'] }, testo: 'Novanta pecore affidate, novanta riconsegnate.' },
              { se: { fatto: ['notte', 'a_modo_tuo'] }, testo: 'Un agnello perso. Il lupo, un ladro, il sonno: non si saprà.' },
              { se: { fatto: ['notte', 'disobbedito'] }, testo: 'Un agnello rubato e mangiato, per fame. Di don Vincenzo, quella notte, non parlò nessuno.' }
            ] }
        ],
        sblocca: ['arch_galline'], prossimo: 'mappa_c1'
      },

      // ------------------------------------------- ep_madre, «Il serpente»
      serpente: {
        tipo: 'scelta', luogo: 'Rionero in Vulture', anno: 'primi anni Quaranta', titolo: 'Il serpente',
        testo: [
          'Questa, la notte, di solito la salto. Stavo in Puglia, quando mi richiamarono a Rionero. Pensavano che a vedere un figlio la testa di mia madre tornasse a posto.',
          'Feci la strada a piedi, contento, con un formaggio nella bisaccia.',
          { se: { flag: 'calzolaio' }, testo: 'Della lettera di mio padre, in paese, sapevano ormai anche le virgole.' },
          'Lei era seduta sul letto di assi. Mi guardò entrare. Poi si coprì la faccia: «toglietemi quel serpente dinanzi agli occhi».',
          { se: { flag: 'madre_ingannata' }, testo: 'Dissero che era la malattia. Accanto alla porta c\'era ancora lo scranno dove aveva passato le notti ad aspettare mio padre, perché io le avevo detto che tornava. Chiesero chi l\'avesse messo lì. Non risposi.' },
          { se: { non: { flag: 'madre_ingannata' } }, testo: 'Dissero che era la malattia, che non mi aveva riconosciuto. Può essere. A me parve che guardasse bene.' },
          'Il signore ha letto il mio libro. Lì scrivo che mia madre quel giorno vide lontano, vide tutto quello che avrei fatto. Poche righe dopo, che l\'ho fatto per lei. «Le due cose non stanno insieme», dice. «Quale scrivo?»'
        ],
        opzioni: [
          { id: 'lontano', etichetta: '«Scrivete che vide lontano.»',
            testo: ['Scrive svelto. Una madre che vede il futuro gli piace, piace a tutti. E a me toglie un pensiero: se era già scritto, che ci potevo fare.'],
            effetti: [{ qualita: ['ombra', 1] }] },
          { id: 'malata', etichetta: '«Scrivete che era malata.»',
            testo: ['Scrive *malata* e aspetta il resto. Il resto non glielo do. Una malata dice quello che le viene, e non ce l\'ha con nessuno.'],
            effetti: [{ qualita: ['cuore', -1] }] },
          { id: 'formaggio', etichetta: 'Gli dico del formaggio',
            testo: ['Gli dico che il formaggio lo lasciai sul cassone, e che quando ripartii stava ancora là. Lui tiene la penna alzata. Poi scrive anche questo.'],
            effetti: [{ qualita: ['cuore', 1] }] }
        ],
        prossimo: 'cecco'
      },

      cecco: {
        tipo: 'narrazione', luogo: 'Rionero in Vulture', anno: 'prima del 1845', titolo: 'Un santo',
        effetti: [{ archivio: 'arch_madre' }, { togli_flag: 'madre_ingannata' }, { togli_flag: 'calzolaio' }, { memoria: 'Lo zio Cecco: tutto il paese dietro la bara.' }],
        testo: [
          { se: { non: { episodio: 'ep_padre' } }, testo: 'Mio padre l\'avevano preso per una fucilata. Qualcuno, vicino a La Torre, aveva sparato a don Vincenzo e gli aveva portato via una ciocca di capelli. Mio padre quel giorno lavorava a Venosa, e lo dissero ventotto testimoni.' },
          'Mio padre era ancora in carcere quando morì lo zio Cecco. Era zio di tutti: buono, vecchio, rispettato. Dietro alla bara c\'era il paese intero.',
          'In chiesa il parroco, don Leonardo Cecero, tirò fuori un foglio. Era la confessione del morto, e la lesse a tutti. Aveva ammazzato: più di una volta, fin da giovane. E a don Vincenzo aveva sparato lui. Per Margherita, una trovatella che si era cresciuto in casa. Don Vincenzo l\'aveva sedotta, e lei era finita in un postribolo.',
          'La gente aveva ancora i fazzoletti in mano, e non sapeva più per che cosa. Per i morti suoi, anni prima, avevano fucilato degli altri.',
          '«Nel libro, qualche pagina prima, a sparare è un altro», dice il signore. È lo stesso colpo, gli dico. «E i due racconti?» Quelli sono due.',
          'Il parroco andò a Napoli, fino dal re. Mio padre uscì. Trentuno mesi dentro, per una fucilata non sua. Lo salvò un assassino, da morto.',
          'Quando lo rividi, per prima cosa mi chiese se avevo mangiato.'
        ],
        prossimo: 'carte_padre'
      },

      carte_padre: {
        tipo: 'carte', titolo: 'Chi sparò, e dov\'era mio padre', immagine: vignetta('carte'),
        intro: ['«Suo padre», dice il signore, «a seconda delle carte sta in un posto diverso.»'],
        voci: [
          { chi: 'Carmine Crocco, qualche pagina prima', fonte: 'Autobiografia, 1903', tono: 'popolare', etichetta: 'controverso',
            testo: ['Raccontando la fucilata non nomina lo zio Cecco. Chi spara è un «vile», che prepara una «falsa denunzia» contro il padre, e «una druda di Don Vincenzo era stata la mandante».'] },
          { chi: 'Carmine Crocco', fonte: 'Autobiografia, 1903', tono: 'indulgente', etichetta: 'controverso',
            testo: ['Scrive che il padre era in carcere, innocente. A sparare era stato lo zio Cecco, per vendicare Margherita, e il padre uscì grazie alla sua confessione e al parroco che andò dal re.'] },
          { chi: 'Carmine Crocco, un altro manoscritto', fonte: 'In F. Cascella, Il brigantaggio, 1907, p. 315', tono: 'popolare', etichetta: 'controverso',
            testo: ['Verso il 1842 il ragazzo dice di non vedere il padre da quasi quattro anni: «dacche gli accadde quella disgrazia, s\'è rintanato nei boschi». Non detenuto, dunque: nascosto.'] }
        ],
        sblocca: ['arch_cecco'], prossimo: 'mappa_c1'
      },

      // ------------------------- ep_fiume, «L'Ofanto in piena» (obbligato)
      fiume: {
        tipo: 'ordine_dato', luogo: 'In riva all\'Ofanto', anno: '1845', titolo: 'Tu, tu e io',
        immagine: vignetta('ofanto'),
        testo: [
          'Avevo quindici anni e la voce già grossa. Eravamo in tre con le pecore, io, Rocco e Nunzio, e l\'Ofanto era gonfio e color del fango. Ogni volta che ci ripenso è un po\' più largo.',
          'Prima vedemmo un cavallo senza nessuno sopra. Poi un cappello. Poi, in mezzo alla corrente, un uomo attaccato a un tronco, vestito da signore. Il tronco girava.',
          'Avevamo la corda delle bestie. La masseria era a un quarto d\'ora, correndo. Io nuotavo. Nunzio nuotava meglio di me, ma si buttava nelle cose prima di pensarle. Rocco era forte come un bue, e dall\'acqua si teneva lontano.',
          { se: { flag: 'rocco_punito' }, testo: 'Rocco, dalla notte delle novanta, mi parlava solo se lo chiamavo.' },
          { se: { flag: 'rocco_amico' }, testo: 'Rocco, dalla notte delle novanta, mi stava accanto senza che lo chiamassi.' },
          'Mi accorsi che non guardavano il fiume. Guardavano me.'
        ],
        persone: ['rocco', 'nunzio', 'io'],
        compiti: [
          { id: 'acqua', etichetta: 'entrare in acqua', frase: 'entri in acqua', frase_io: 'entro in acqua', unico: true },
          { id: 'corda', etichetta: 'tenere la corda', frase: 'tieni la corda', frase_io: 'tengo la corda' },
          { id: 'gente', etichetta: 'correre a chiamare aiuto', frase: 'corri alla masseria a chiamare aiuto', frase_io: 'corro alla masseria a chiamare aiuto', unico: true },
          { id: 'pecore', etichetta: 'restare con le pecore', frase: 'resti con le pecore', frase_io: 'resto con le pecore', unico: true }
        ],
        modi: [
          { id: 'svelto', etichetta: 'in fretta', frase: 'e fai in fretta' },
          { id: 'giudizio', etichetta: 'con giudizio', frase: 'ma con giudizio' }
        ],
        obbligatori: ['acqua'],
        repliche: {
          rocco: {
            acqua: '«Io non so nuotare.» Però si leva le scarpe.',
            corda: '«Questa la tengo.» E se la gira due volte intorno al polso.',
            gente: '«Io? Quando arrivo è domani.» Ma va.',
            pecore: '«Con le pecore? Adesso?»'
          },
          nunzio: {
            acqua: '«Vado!» La camicia è già per terra.',
            corda: '«Io peso quanto un agnello. Se quello tira, volo.»',
            gente: 'Non risponde. È già in cima all\'argine.',
            pecore: '«E sto a guardare?» Gli trema la voce, di rabbia o di sollievo.'
          }
        },
        esiti: [
          // Rocco in acqua, Carmine non è alla corda
          { se: { tutti: [{ assegna: { rocco: 'acqua' } }, { non: { assegna: { io: 'corda' } } }] },
            testo: [
              'Rocco entrò camminando, come si entra in un campo. L\'acqua alla cintola, al petto, al collo. Non sapeva nuotare e non nuotò: piantò i piedi, arrivò dove il tronco girava e prese l\'uomo per il bavero. Poi non poté più andare né avanti né indietro.',
              { se: { assegna: { io: 'pecore' } }, testo: 'Io stavo in mezzo alle pecore, all\'asciutto, e gli gridavo di tenere duro.' },
              { se: { assegna: { nunzio: 'corda' } }, testo: 'Nunzio gli lanciò la corda tre volte. Alla quarta Rocco la prese coi denti, e un passo alla volta riportò a riva l\'uomo e se stesso.' },
              { se: { tutti: [{ assegna: { io: 'pecore' } }, { assegna: { nunzio: 'gente' } }] }, testo: 'Tenne finché Nunzio non tornò con gli uomini della masseria. Li tirarono fuori insieme.' },
              { se: { tutti: [{ assegna: { io: 'gente' } }, { assegna: { nunzio: 'pecore' } }] }, testo: 'Io correvo. Quando tornai con gli uomini della masseria era ancora lì, con l\'acqua in bocca, e teneva. Li tirarono fuori insieme.' },
              { se: { tutti: [{ assegna: { io: 'gente' } }, { assegna: { nunzio: 'corda' } }] }, testo: 'Io correvo. Quando tornai con gli uomini della masseria era già tutto finito.' },
              'Gli avevo dato l\'unica cosa che non sapeva fare, e l\'aveva fatta. Da allora, quando gli davo un ordine, prima mi guardava le scarpe, per vedere se erano bagnate.'
            ],
            effetti: [{ flag: 'salvo_rocco' }, { qualita: ['paura', 1] }, { qualita: ['banda', -1] }, { legame: ['rocco', -3] }, { memoria: 'Rocco con l\'acqua alla bocca, e io all\'asciutto.' }] },
          // Rocco in acqua, Carmine alla corda
          { se: { assegna: { rocco: 'acqua' } },
            testo: [
              'Fece quattro passi e sparì. Almeno la corda gliel\'avevo legata in vita. Tirai. Uscì come un sacco, blu, vomitando fiume.',
              'Allora la corda la legai a un salice e in acqua ci andai io, che ci dovevo andare dal principio. L\'uomo aveva una mano sola sul tronco. Lo presi per i capelli.',
              { se: { assegna: { nunzio: 'gente' } }, testo: 'Quando Nunzio tornò con gli uomini, sulla riva eravamo stesi in tre, e non si capiva chi avesse salvato chi.' },
              { se: { assegna: { nunzio: 'pecore' } }, testo: 'Nunzio, dalle pecore, gridava: «Te l\'aveva detto! Te l\'aveva detto!»' },
              'Rocco me l\'aveva detto. L\'avevo sentito.'
            ],
            effetti: [{ flag: 'salvo_io' }, { qualita: ['banda', -1] }, { legame: ['rocco', -2] }, { memoria: '«Io non so nuotare.» L\'avevo sentito.' }] },
          // Nunzio in acqua con giudizio, qualcuno alla corda: ascolta solo se i due già si fidano
          { se: { tutti: [{ assegna: { nunzio: 'acqua' } }, { modo: { nunzio: 'giudizio' } }, { non: { qualita: ['banda', '<=', 0] } }, { uno: [{ assegna: { rocco: 'corda' } }, { assegna: { io: 'corda' } }] }] },
            testo: [
              'A sentire *giudizio* si fermò, con un piede già in acqua. Tornò indietro e si fece legare. Bastò quella parola.',
              'Entrò a monte e si lasciò portare. Arrivò al tronco di fianco, come una biscia, passò il braccio sotto l\'uomo e alzò la mano.',
              { se: { assegna: { rocco: 'corda', io: 'corda' } }, testo: 'Tirammo in due, Rocco e io. Rocco avrebbe potuto da solo.' },
              { se: { tutti: [{ assegna: { rocco: 'corda' } }, { non: { assegna: { io: 'corda' } } }] }, testo: 'Rocco tirò. Tirava come se dall\'altra parte non ci fosse nessuno. A me non era rimasto niente da fare: quello che c\'era da fare l\'avevo detto.' },
              { se: { tutti: [{ assegna: { io: 'corda' } }, { non: { assegna: { rocco: 'corda' } } }] }, testo: 'Tirai io, e ci lasciai la pelle delle mani.' },
              'Nessuno affogò, e io non mi ero bagnato nemmeno le scarpe. Mi sentii padrone di qualcosa, e non sapevo di che.'
            ],
            effetti: [{ flag: 'salvo_nunzio' }, { tratto: 'comandare' }, { qualita: ['banda', 1] }, { legame: ['nunzio', 2] }, { legame: ['rocco', 1] }, { memoria: 'A ognuno la cosa sua, e un uomo è uscito vivo dal fiume.' }] },
          // Nunzio in acqua, la corda c'è ma lui parte senza: non gliel'ho detto, o non mi dà retta
          { se: { tutti: [{ assegna: { nunzio: 'acqua' } }, { uno: [{ assegna: { rocco: 'corda' } }, { assegna: { io: 'corda' } }] }] },
            testo: [
              'La corda era ancora in terra che Nunzio era già in mezzo al fiume. Arrivò al tronco in un momento, e l\'uomo, come fanno quelli che affogano, gli salì sopra.',
              { se: { assegna: { io: 'corda' } }, testo: 'Mi legai la corda e mi buttai. Li trovai a tentoni, una giacca buona e una schiena nuda, e li tenni tutti e due finché non toccai il fondo.' },
              { se: { non: { assegna: { io: 'corda' } } }, testo: 'Lo vidi voltandomi. Tornai di corsa, presi un capo della corda che Rocco teneva in mano senza sapere a chi darla, e mi buttai. Li trovai a tentoni, una giacca buona e una schiena nuda.' },
              'Nunzio tossì per una settimana. «L\'avevo preso», diceva. Era vero.',
              { se: { modo: { nunzio: 'giudizio' } }, testo: 'Gliel\'avevo detto, con giudizio. Ma dalla notte delle novanta aveva visto che cosa succedeva a starmi vicino, e mi ascoltava a metà.' },
              { se: { non: { modo: { nunzio: 'giudizio' } } }, testo: 'Gli avevo detto di andare, e non gli avevo detto come.' }
            ],
            effetti: [{ flag: 'salvo_due' }, { qualita: ['testa', -1] }, { legame: ['nunzio', 1] }, { memoria: 'Nunzio in mezzo al fiume, e la corda ancora per terra.' }] },
          // Nunzio in acqua, nessuno alla corda
          { se: { assegna: { nunzio: 'acqua' } },
            testo: [
              'Nessuno teneva la corda. Me ne accorsi quando Nunzio era già dentro: Rocco era andato per la sua strada, io per la mia, e il fiume se li portava via, lui e l\'uomo, uno attaccato all\'altro.',
              'Uscirono alla svolta, un pezzo più giù, perché lì l\'acqua rallenta, e per nessun\'altra ragione. Nunzio aveva tenuto fuori la testa dell\'uomo, e la sua quando poteva. Aveva tredici anni.',
              'Mi guardò e non disse niente. Lui, che parlava sempre.'
            ],
            effetti: [{ flag: 'salvo_nunzio' }, { qualita: ['banda', -1] }, { legame: ['nunzio', -3] }, { memoria: 'Nessuno teneva la corda. Toccava a me accorgermene.' }] },
          // Carmine in acqua, Rocco alla corda, ma con un conto aperto
          { se: { tutti: [{ assegna: { io: 'acqua', rocco: 'corda' } }, { flag: 'rocco_punito' }] },
            testo: [
              'Entrai legato. Arrivai al tronco, presi l\'uomo sotto le braccia, alzai la mano per farmi tirare. La corda restò molle.',
              'Rocco la teneva. Mi guardava. Contai: uno, due, tre. L\'acqua mi entrava nel naso. A sette tirò.',
              { se: { assegna: { nunzio: 'corda' } }, testo: 'Nunzio gli stava appeso al braccio e gridava. Ma era Rocco che doveva decidere.' },
              { se: { assegna: { nunzio: 'gente' } }, testo: 'Nunzio era lontano, a chiamare aiuto. C\'eravamo solo io e lui.' },
              { se: { assegna: { nunzio: 'pecore' } }, testo: 'Nunzio, dalle pecore, chiamava il suo nome.' },
              'A riva si slegò la corda dal polso. «S\'era impigliata», disse. Non gli chiesi altro. Avevamo contato tutti e due.'
            ],
            effetti: [{ flag: 'salvo_io' }, { qualita: ['paura', -1] }, { legame: ['rocco', 1] }, { memoria: 'Rocco che tiene la corda, e io che conto fino a sette.' }] },
          // Carmine in acqua, Rocco alla corda
          { se: { assegna: { io: 'acqua', rocco: 'corda' } },
            testo: [
              'Entrai legato. Il freddo mi levò il fiato, poi me lo rese. Presi l\'uomo sotto le braccia, alzai una mano, e la corda si tese subito. Rocco non dava strappi: camminava all\'indietro, come un bue al solco, e noi venivamo.',
              { se: { assegna: { nunzio: 'gente' } }, testo: 'Nunzio era già di ritorno, con tre uomini e una coperta. La misero addosso al signore, che tremava.' },
              { se: { assegna: { nunzio: 'pecore' } }, testo: 'Le pecore non si erano mosse. Nunzio le aveva strette contro l\'argine, e saltava dalla rabbia di non essere stato in acqua.' },
              { se: { assegna: { nunzio: 'corda' } }, testo: 'Nunzio tirava anche lui, appeso dietro a Rocco. Le pecore intanto erano andate per i fatti loro, e ci volle fino a sera per ritrovarle.' },
              'Avevo parlato una volta sola, e ognuno era andato al posto suo. Una cosa così uno la prova, e poi la cerca.'
            ],
            effetti: [{ flag: 'salvo_io' }, { tratto: 'comandare' }, { qualita: ['banda', 1] }, { legame: ['rocco', 2] }, { legame: ['nunzio', 1] }, { memoria: 'La corda che si tende appena alzo la mano.' }] },
          // Carmine in acqua, solo Nunzio alla corda
          { se: { assegna: { io: 'acqua', nunzio: 'corda' } },
            testo: [
              'Entrai legato, e all\'altro capo c\'era il più leggero dei tre.',
              { se: { modo: { nunzio: 'giudizio' } }, testo: 'Nunzio però, a sentire *giudizio*, aveva girato la corda intorno a un salice. Non doveva tirare, doveva solo non mollare. Non mollò. Un braccio alla volta tornai a riva, con l\'uomo addosso.' },
              { se: { non: { modo: { nunzio: 'giudizio' } } }, testo: 'Quando la corda si tese lo trascinò lungo tutta la riva. Finì in acqua fino alla cintola, coi piedi contro una pietra e le mani aperte. Fu la pietra a tenerci, più di lui.' },
              { se: { assegna: { rocco: 'gente' } }, testo: 'Rocco arrivò alla masseria che noi eravamo già asciutti. Il più forte l\'avevo mandato a correre.' },
              { se: { assegna: { rocco: 'pecore' } }, testo: 'Rocco stava tra le pecore, con quelle braccia, e guardava. Il più forte l\'avevo messo dove bastava un cane.' }
            ],
            effetti: [{ flag: 'salvo_io' }, { qualita: ['testa', -1] }, { legame: ['nunzio', 1] }, { memoria: 'Il più leggero alla corda, e il più forte lontano.' }] },
          // Carmine in acqua, nessuno alla corda
          { testo: [
              'Mi buttai. Solo quando fui in mezzo mi voltai a cercare la corda. Era sulla riva, arrotolata, e sulla riva non c\'era nessuno. Li avevo mandati via io.',
              'Presi l\'uomo, e il fiume prese noi. Bevemmo tutti e due. A una svolta c\'era un salice caduto, e mi restò in mano una radice.',
              'Quando gli altri ci trovarono, il signore pregava. Io pensavo a quanto ero stato stupido, e ridevo.'
            ],
            effetti: [{ flag: 'salvo_io' }, { qualita: ['testa', -1] }, { memoria: 'La corda arrotolata sulla riva, e nessuno.' }] }
        ],
        prossimo: 'scudi'
      },

      scudi: {
        tipo: 'scelta', luogo: 'La masseria, in Puglia', anno: '1845', titolo: 'Cinquanta scudi',
        immagine: vignetta('ricompensa'),
        testo: [
          'Si chiamava Giovanni Aquilecchia, di Atella, ed era ricco. Si fece asciugare, si fece dare del vino, e quando fu di nuovo un signore volle vedere chi doveva ringraziare.',
          { se: { flag: 'salvo_io' }, testo: 'Mi contò davanti cinquanta scudi.' },
          { se: { flag: 'salvo_due' }, testo: 'Nunzio era ancora steso sulla paglia. I cinquanta scudi li contò davanti a me.' },
          { se: { flag: 'salvo_nunzio' }, testo: 'Nunzio stava lì, con i capelli bagnati. «Chi comandava?», chiese il signore. Indicarono me, e i cinquanta scudi li contò davanti a me.' },
          { se: { flag: 'salvo_rocco' }, testo: 'Rocco stava lì, viola di freddo. «Chi comandava?», chiese il signore. Indicarono me, e i cinquanta scudi li contò davanti a me.' },
          'Io guadagnavo due lire al mese.',
          { se: { flag: 'lupo' }, testo: 'Poi si fece avanti il massaro, e aprì la mano anche lui. «Un agnello», disse. «Il lupo lascia il sangue, Carmine. Quella mattina sangue non ce n\'era.» Lo sapeva dal primo giorno. Aveva aspettato che avessi di che pagare. Pagai.' },
          'Rocco e Nunzio non chiedevano niente. Stavano sulla porta e non se ne andavano.'
        ],
        opzioni: [
          { id: 'divido', etichetta: 'Divido con loro',
            testo: ['Feci tre mucchi. Il mio più alto, e lo dissi: «Questo è il mio, perché ho parlato io». Non protestarono. Nunzio contò il suo quattro volte. Rocco lo legò in un fazzoletto e se lo mise sotto la camicia.'],
            effetti: [{ flag: 'diviso' }, { qualita: ['banda', 1] }, { legame: ['rocco', 2] }, { legame: ['nunzio', 2] }, { memoria: 'Tre mucchi di scudi. Il mio più alto.' }] },
          { id: 'tengo', etichetta: 'Li tengo, e glielo dico',
            testo: ['«Servono a casa mia», dissi. Nunzio sputò per terra. Rocco fece sì con la testa, piano: anche lui aveva una casa. Ma quella sera mangiarono da un\'altra parte.'],
            effetti: [{ qualita: ['banda', -1] }, { legame: ['rocco', -1] }, { legame: ['nunzio', -1] }] },
          { id: 'nascondo', etichetta: '«Me ne ha dati dieci»',
            testo: [
              'Ne tirai fuori dieci e li spartii. Nunzio era contento.',
              'Rocco mi guardò la tasca, che pendeva. Non chiese quanti erano. Disse «statti bene».'
            ],
            effetti: [{ qualita: ['cuore', -1] }, { legame: ['rocco', -2] }, { memoria: 'Dissi dieci. Erano cinquanta.' }] }
        ],
        prossimo: 'chi_entro'
      },

      chi_entro: {
        tipo: 'scelta', luogo: 'Portoferraio, il carcere', anno: 'primi anni del Novecento', titolo: 'Chi entrò in acqua',
        immagine: vignetta('portoferraio'),
        effetti: [{ togli_flag: 'lupo' }, { togli_flag: 'rocco_punito' }, { togli_flag: 'rocco_amico' }, { archivio: 'arch_ritratto' }],
        testo: [
          'Il signore vuole la frase giusta, si vede che questa la terrà.',
          '«E in acqua, precisamente, chi ci andò?»',
          'Sono passati quasi sessant\'anni. Di Rocco e di Nunzio, in tutto quello che ho scritto, non c\'è una riga.'
        ],
        opzioni: [
          { id: 'io_vero', se: { flag: 'salvo_io' }, etichetta: '«Io. Scrivete: io.»',
            testo: ['Scrive. Chi c\'era sulla riva non lo chiede, e io non glielo dico.'],
            effetti: [{ flag: 'dice_io' }, { qualita: ['banda', -1] }] },
          { id: 'corda_vero', se: { flag: 'salvo_io' }, etichetta: '«Io. Ma sulla riva non ero solo.»',
            testo: ['«Come si chiamavano?» Glielo dico. Li scrive in piccolo, al margine, dove si mettono le cose che poi si tolgono.'],
            effetti: [{ flag: 'dice_nomi' }] },
          { id: 'io_falso', se: { non: { flag: 'salvo_io' } }, etichetta: '«Io. Scrivete: io.»',
            testo: [
              { se: { flag: 'salvo_due' }, testo: 'Scrive. E in acqua, poi, ci sono entrato davvero. Per secondo; ma l\'acqua era la stessa.' },
              { se: { non: { flag: 'salvo_due' } }, testo: 'Scrive. L\'ho raccontata così tante volte che mi ricordo pure il freddo.' }
            ],
            effetti: [{ flag: 'dice_io' }, { flag: 'racconto_falso' }, { qualita: ['ombra', 1] }] },
          { id: 'altro_vero', se: { non: { flag: 'salvo_io' } }, etichetta: '«Per primo ci andò un altro.»',
            testo: ['Alza la testa. «Un altro chi?» Gli dico il nome. In questa stanza non l\'avevo mai detto.'],
            effetti: [{ flag: 'dice_nomi' }] },
          { id: 'caso', etichetta: '«Scrivete che il caso volle che lo salvassi.»',
            testo: ['«Il caso volle», ripete, e gli piace. Piace a tutti. È una frase dove non si vede nessuno, né in acqua né sulla riva.'],
            effetti: [{ flag: 'dice_caso' }, { qualita: ['ombra', 1] }] }
        ],
        prossimo: 'carte_fiume'
      },

      carte_fiume: {
        tipo: 'carte', titolo: 'L\'uomo nel fiume', anno: '1845', immagine: vignetta('carte'),
        voci: [
          { chi: 'Carmine Crocco', fonte: 'Autobiografia, 1903', tono: 'indulgente', etichetta: 'controverso',
            testo: ['Scrive: «Nell\'anno 1845 il caso volle che io salvassi dalle acque dell\'Ofanto certo Giovanni Aquilecchia di Atella». È l\'unico a raccontare il fatto.'] },
          { chi: 'Il vecchio, al signore col quaderno', tono: 'indulgente', etichetta: 'inventato',
            testo: [
              { se: { flag: 'dice_io' }, testo: 'Dice che in acqua ci andò lui. Altri non ne nomina.' },
              { se: { flag: 'dice_nomi' }, testo: 'Dice che non era solo, e fa i nomi.' },
              { se: { flag: 'dice_caso' }, testo: 'Dice che fu il caso.' }
            ] },
          { chi: 'Quel giorno, in questa partita', tono: 'neutro', etichetta: 'inventato',
            testo: [
              { se: { flag: 'salvo_io' }, testo: 'A prendere l\'uomo andò Carmine.' },
              { se: { flag: 'salvo_due' }, testo: 'Per primo andò Nunzio, tredici anni. Carmine andò a prenderli tutti e due.' },
              { se: { flag: 'salvo_nunzio' }, testo: 'In acqua andò Nunzio, tredici anni. Carmine aveva dato gli ordini.' },
              { se: { flag: 'salvo_rocco' }, testo: 'In acqua andò Rocco, che non sapeva nuotare. Carmine aveva dato gli ordini.' },
              { se: { flag: 'diviso' }, testo: 'I cinquanta scudi furono spartiti in tre.' },
              { se: { non: { flag: 'diviso' } }, testo: 'I cinquanta scudi rimasero, tutti o quasi, a Carmine.' }
            ] }
        ],
        sblocca: ['arch_ofanto', 'arch_compagni'], prossimo: 'mappa_c1'
      },

      // ---------------------------------------- ep_cappello, «Il cappello»
      cappello: {
        tipo: 'ordine_ricevuto', da: 'padre', luogo: 'Rionero in Vulture', anno: 'dopo il salvataggio', titolo: 'Il cappello',
        testo: [
          'Lasciai la Puglia dopo più di cinque anni. Misi i soldi sul tavolo e dissi a mio padre che adesso si poteva alzare la testa.',
          'Li guardò senza toccarli. In carcere c\'era stato da innocente, e la polizia lo teneva ancora d\'occhio. Era tornato mite. A me sembrava una malattia presa là dentro.',
          'Era domenica. Tutti andavano verso la chiesa.'
        ],
        ordine: 'Quando passa un galantuomo ti levi il cappello. Uno qualunque. E non lo guardi.',
        esecuzioni: [
          { id: 'levo', fatto: 'obbedito', etichetta: 'Mi levo il cappello',
            testo: ['Ne passarono quattro. Quattro volte giù, quattro volte su. Il quarto mi fece un cenno, contento, come a un cavallo che ha imparato. Mi bruciavano le orecchie.'],
            effetti: [{ qualita: ['paura', -1] }, { legame: ['padre', 1] }] },
          { id: 'senza', fatto: 'a_modo_tuo', etichetta: 'Esco senza cappello',
            testo: ['Il cappello lo lasciai sul cassone. Passarono, aspettarono, e io allargai le mani: niente da levare. Uno rise. Un altro no, e si fece dire come mi chiamavo.'] },
          { id: 'tengo', fatto: 'disobbedito', etichetta: 'Lo tengo in testa, e li guardo',
            testo: ['Me lo calcai fino alle orecchie. Il primo che passò rallentò. Lo guardai finché non si mosse. La gente intorno trovò tutta qualcosa da guardare per terra.'],
            effetti: [{ qualita: ['paura', 1] }] }
        ],
        rapporto: {
          domanda: 'Te lo sei levato?',
          risposte: [
            { id: 'levato', detto: 'verita', se: { fatto: ['cappello', 'obbedito'] }, etichetta: '«Quattro volte, tata.»',
              testo: ['«Non costa niente», disse. «Costa», dissi io. Ci pensò. «Sì», disse. «Lo so quanto costa.» E mi versò il vino.'],
              effetti: [{ legame: ['padre', 1] }] },
            { id: 'senza_vero', detto: 'verita', se: { fatto: ['cappello', 'a_modo_tuo'] }, etichetta: '«L\'ho lasciato a casa apposta.»',
              testo: ['Si passò una mano sulla bocca. Credo che ridesse. Poi smise. «Loro lo capiscono», disse. «Non credere che non lo capiscano.»'],
              effetti: [{ legame: ['padre', 1] }] },
            { id: 'tengo_vero', detto: 'verita', se: { fatto: ['cappello', 'disobbedito'] }, etichetta: '«No.»',
              testo: ['Chinò la fronte. Non gridò, e avrei preferito. «Io ho fatto trentun mesi e non avevo fatto niente», disse. «Tu fai qualcosa, e vedrai.»'],
              effetti: [{ legame: ['padre', -1] }] },
            { id: 'tengo_bugia', detto: 'bugia', se: { fatto: ['cappello', 'disobbedito'] }, etichetta: '«Sì, tata.»',
              testo: ['«È già passato il calzolaio», disse. Il calzolaio riportava tutto a tutti, e aveva fatto prima di me. «Una volta le cose me le dicevi», disse, e uscì nella stalla.'],
              effetti: [{ legame: ['padre', -3] }] }
          ]
        },
        prossimo: 'masseria'
      },

      masseria: {
        tipo: 'narrazione', luogo: 'Masseria di don Biagio Lo Vaglio, Rionero', anno: '1845–1847', titolo: 'La quota ottantacinque',
        immagine: vignetta('masseria'),
        effetti: [{ archivio: 'arch_cappello' }, { archivio: 'arch_contadini' }, { memoria: 'La stalla, la sera, e il vecchio che parlava dei briganti.' }],
        testo: [
          'Presi terra alla masseria di don Biagio Lo Vaglio. Mi assegnarono un pezzo di terra da coltivare, la quota ottantacinque, e un paio di buoi. Pagavo il fitto, pagavo i buoi, e il primo raccolto fu ricco. Rosina era venuta a stare con me: la casa me la teneva lei.',
          'Ci misi il grano, il granturco, i ceci, le patate. La sera contavo i solchi fatti, come prima contavo le pecore. Sono stato un bravo contadino. Scrivete anche questo, che non ci crede nessuno.',
          'La sera ci si metteva tutti in una stalla, al caldo delle bestie. C\'era un vecchio che diceva di aver fatto tutte le guerre di Napoleone, e nominava Vienna, Berlino e Mosca come noi nominiamo Melfi. Poi passava ai briganti, i grandi capibanda di prima che io nascessi: Fra Diavolo, Taccone, i Vardarelli. Le donne smettevano di filare.',
          'Poi, ogni volta, la predica: «val più un carlino stentato col sudore della propria fronte, che centomila ducati rubati».',
          'Io stavo attento. Alla prima parte.'
        ],
        prossimo: 'mappa_c1'
      },

      // -------------------------------------- ep_rosolio, «Don Ferdinando»
      rosolio: {
        tipo: 'scelta', luogo: 'La Torre, vicino a Rionero', anno: 'maggio 1847', titolo: 'Il figlio',
        effetti: [{ incontra: 'ferdinando' }],
        testo: [
          'Don Vincenzo, quello del cane, aveva un figlio, don Ferdinando. Nel maggio del quarantasette lo incontrai in campagna. Avevo il fucile, e gli parlai in modo da farmi dare una frustata. Poi avrei saputo che fare.',
          'Lui si fermò. Mi chiese chi ero. Glielo dissi, e non cambiò strada. M\'invitò alla Torre: rosolio, biscotti di Francia, un sigaro. Mi fece sedere su una sedia con la stoffa. Non sapevo dove mettere le mani.',
          'Aspettava che parlassi io.'
        ],
        opzioni: [
          { id: 'fogli', etichetta: 'Gli do i fogli dove ho scritto tutto',
            testo: [
              'Li portavo addosso da mesi: il cane, mia madre, mio padre in carcere. Scritti da me.',
              'A scrivere così avevo imparato tardi, dietro alle pecore, un po\' da solo e un po\' con un compagno che sapeva le lettere.',
              'Li lesse in piedi, vicino alla finestra, fino all\'ultima riga. Quando me li rese gli tremava la mano.'
            ],
            effetti: [{ qualita: ['testa', 1] }, { legame: ['ferdinando', 2] }, { memoria: 'Un signore che legge una cosa scritta da me.' }] },
          { id: 'voce', etichetta: 'Glielo dico in faccia: il calcio, mia madre, mio padre in carcere',
            testo: ['Lo dissi male, a pezzi, partendo dalla fine. Non m\'interruppe. Alla parola *calcio* posò il bicchiere. Mi accorsi che non era sorpreso: qualcosa, in quella casa, si sapeva.'],
            effetti: [{ qualita: ['cuore', 1] }, { legame: ['ferdinando', 1] }, { memoria: 'Gliel\'ho detto in casa sua, seduto sulla sua sedia.' }] },
          { id: 'aspetto', etichetta: 'Bevo, e aspetto che sbagli una parola',
            testo: ['Era dolce. Aspettai il *tu* del padrone, una risata, qualunque cosa. Non venne niente. Poi fu lui a dire: «So chi è vostra madre». *Vostra*. Restai lì col bicchiere in mano, senza più la scusa.'],
            effetti: [{ qualita: ['paura', -1] }, { memoria: 'Il rosolio era dolce, e lui non sbagliò una parola.' }] },
          { id: 'fucile', se: { qualita: ['paura', '>=', 2] }, etichetta: 'Poso il fucile sul tavolo, in mezzo ai biscotti',
            testo: ['Lo posai con la canna dalla parte sua. Aveva sentito parlare di me, si vedeva. Versò il rosolio lo stesso, e un poco gli andò sulla tovaglia. «Se per parlare vi serve quello», disse, «lasciatelo lì.» Mi dava ancora del voi. La scusa per sparargli non me la volle dare.'],
            effetti: [{ qualita: ['cuore', -1] }, { legame: ['ferdinando', -1] }, { memoria: 'Il fucile tra i biscotti di Francia.' }] }
        ],
        prossimo: 'tre_tomoli'
      },

      tre_tomoli: {
        tipo: 'narrazione', luogo: 'La Torre, vicino a Rionero', anno: 'maggio 1847', titolo: 'Tre tomoli',
        testo: [
          'Disse che le colpe dei padri non devono ricadere sui figli. Parlava di sé. Io pensai a mio padre, che di colpe non ne aveva.',
          'Mi offrì un posto di fattore. Fattore in casa di quello che aveva preso a calci mia madre. Dissi di no. Per non fare il soldato mi servivano duecento scudi, e lui me li voleva regalare. Dissi di no pure a quelli. Gli chiesi tre tomoli di terra, in affitto, pagati. Se poi alla leva me ne mancava qualcuno, quello ce lo metteva lui.',
          'Ci stringemmo la mano.',
          'Il signore col quaderno mi chiede se lo odiavo. Odiavo suo padre, odiavo la casa, odiavo la sedia con la stoffa. A lui, qualche giorno dopo, riportai al cancello un cane che si era azzoppato. Questo non scrivetelo.'
        ],
        prossimo: 'carte_signori'
      },

      carte_signori: {
        tipo: 'carte', titolo: 'Il padre e il figlio', anno: '1836–1847', immagine: vignetta('carte'),
        voci: [
          { chi: 'Carmine Crocco', fonte: 'Autobiografia, 1903', tono: 'indulgente', etichetta: 'controverso',
            testo: ['Racconta che un signore rovinò la sua famiglia, che un altro gli diede cinquanta scudi, e che il figlio del primo gli offrì un lavoro e un modo per non partire soldato.'] },
          { chi: 'Basilide Del Zio, medico', fonte: 'Il brigante Crocco e la sua autobiografia, 1903, prefazione', tono: 'accusatorio', etichetta: 'controverso',
            testo: ['Scrive per combattere il bandito. Eppure, parlando degli anni intorno all\'Unità, riconosce che la prepotenza di certi signori fu spesso causa di violenze e di brigantaggio. Di don Vincenzo e di suo figlio, lì, non parla.'] },
          { chi: 'Francesco Saverio Nitti, economista lucano', fonte: 'Eroi e briganti, 1899', tono: 'popolare', etichetta: 'controverso',
            testo: ['Per lui, a quei tempi, «l\'unica professione possibile per chi non volea rassegnarsi a una vita bestiale era il brigantaggio». Parla dei contadini del Sud in generale. Crocco non lo nomina.'] }
        ],
        sblocca: ['arch_ferdinando'], prossimo: 'quarantotto'
      },

      quarantotto: {
        tipo: 'scelta', luogo: 'Rionero in Vulture', anno: 'aprile 1848', titolo: 'Il bosco',
        testo: [
          'Nell\'aprile del quarantotto il paese si mosse. I contadini fecero abolire al sindaco il dazio sul macinato ed entrarono nel bosco di Lagopesole a chiedere la terra.',
          '«E lei dov\'era?», dice il signore.',
          { se: { qualita: ['ombra', '>=', 2] }, testo: 'Ha già un foglio in mano. Oggi, da un certo punto in poi, prima di scrivere controlla.' }
        ],
        opzioni: [
          { id: 'zappavo', etichetta: '«A zappare.»',
            testo: ['Chiedevano la terra, e io la mia l\'avevo presa in affitto da un signore. Glielo dico così, e lo guardo scrivere.'],
            effetti: [{ qualita: ['paura', -1] }] },
          { id: 'davanti', se: { non: { qualita: ['ombra', '>=', 2] } }, etichetta: '«Nel bosco. Davanti a tutti.»',
            testo: ['Il bosco lo conosco bene, ma dopo. Ci metto dentro il paese, le scuri, le donne con le bisacce, e davanti un ragazzo di diciassette anni. Ci sta bene. Pare fatto per lui.'],
            effetti: [{ qualita: ['ombra', 1] }, { memoria: 'Il bosco di Lagopesole, e io davanti. Così l\'ho raccontata.' }] },
          { id: 'ditelo_voi', se: { qualita: ['ombra', '>=', 2] }, etichetta: '«Ditemelo voi, dov\'ero.»',
            testo: ['«Non risulta», dice. Mi è venuta voglia di stare davanti a tutti, con la scure. Ma lui il foglio non lo posa, e la scure me la tengo.'],
            effetti: [{ qualita: ['paura', -1] }] }
        ],
        prossimo: 'quindici_maggio'
      },

      quindici_maggio: {
        tipo: 'narrazione', luogo: 'Rionero in Vulture', anno: '1848', titolo: 'Quindici maggio',
        effetti: [{ archivio: 'arch_quarantotto' }],
        testo: [
          { se: { scelto: ['quarantotto', 'davanti'] }, testo: 'Il signore cerca tra le carte. «Di quell\'aprile ho poco», dice, «e lei non c\'è.» Si vede che non mi hanno visto, gli rispondo.' },
          'Il quindici maggio, a Napoli, si sparò per le strade. Don Ferdinando era là, e stava con quelli che ce l\'avevano col re. Lo ammazzarono gli Svizzeri sotto il palazzo del duca di Gravina: soldati forestieri, pagati dal re.',
          'Me lo vennero a dire nel campo. Era l\'unico di loro che mi avesse dato del voi, ed era morto; e con lui se n\'erano andati i soldi che mi mancavano. Le due cose le pensai insieme. Non so quale per prima.'
        ],
        prossimo: 'mappa_c1'
      },

      // ---------------------------------------------------------- chiusura
      leva: {
        tipo: 'scelta', luogo: 'La strada di Potenza', anno: 'marzo 1849', titolo: 'La chiamata',
        immagine: vignetta('leva'),
        // Qui si cancellano i flag che servivano solo dentro un episodio.
        effetti: [{ togli_flag: 'l_tutto' }, { togli_flag: 'l_salto' }, { togli_flag: 'l_rifiuto' }, { togli_flag: 'l_calzolaio' }, { togli_flag: 'l_invento' },
                  { togli_flag: 'madre_ingannata' }, { togli_flag: 'calzolaio' },
                  { togli_flag: 'salvo_io' }, { togli_flag: 'salvo_due' }, { togli_flag: 'salvo_nunzio' }, { togli_flag: 'salvo_rocco' },
                  { togli_flag: 'dice_io' }, { togli_flag: 'dice_nomi' }, { togli_flag: 'dice_caso' }, { archivio: 'arch_leva' }],
        testo: [
          'A diciotto anni si tirava a sorte per fare il soldato. Chi aveva i soldi pagava un altro e restava. Io partii. Ferdinando II, il re, mi mise in artiglieria.',
          { se: { episodio: 'ep_carbone' }, testo: 'Come lo zio Martino.' },
          { se: { episodio: 'ep_rosolio' }, testo: 'Gli Svizzeri che avevano ammazzato don Ferdinando li pagava lo stesso re. «E lei ci pensò?», chiede il signore. Ci penso adesso che me lo dite, gli rispondo.' },
          { se: { non: { uno: [{ episodio: 'ep_madre' }, { episodio: 'ep_cappello' }] } }, testo: 'Mio padre era uscito dal carcere da un pezzo. Trentun mesi l\'avevano tenuto dentro, e poi si seppe che era stato un altro.' },
          { se: { non: { episodio: 'ep_cappello' } }, testo: 'Mio padre mi accompagnò fino all\'ultima casa. Mi disse di non rispondere ai superiori. Poi me lo disse un\'altra volta.' },
          { se: { fatto: ['cappello', 'obbedito'] }, testo: 'Mio padre mi accompagnò fino all\'ultima casa. Mi aggiustò il cappello in testa. Lui a me.' },
          { se: { fatto: ['cappello', 'a_modo_tuo'] }, testo: 'Mio padre mi accompagnò fino all\'ultima casa. In mano aveva il mio cappello. «Tieni», disse. «Là senza non ci puoi stare.»' },
          { se: { fatto: ['cappello', 'disobbedito'] }, testo: 'Mio padre mi salutò dalla soglia, con una mano sul gancio. «Là non rispondere», disse. «Fallo per me.» Gli dissi che non promettevo.' },
          { se: { flag: 'donato_tradito' }, testo: 'Donato mandò a dire che aveva le pecore.' },
          { se: { non: { flag: 'donato_tradito' } }, testo: 'Donato si era fatto una notte di cammino. Arrivò, mi mise in mano un pezzo di pane e ripartì: aveva le pecore.' },
          { se: { flag: 'diviso' }, testo: 'E al bivio, seduto su un sasso, c\'era Rocco. Veniva dalla Puglia. «Passavo», disse. Mi portò la bisaccia per tre miglia.' },
          'Mia madre non c\'era. L\'avevano portata ad Aversa, vicino a Napoli, nel manicomio. La fidanzata l\'avevo salutata la sera prima, e aveva detto che aspettava.',
          'Rosina venne avanti per ultima. Da quando ero tornato dalla Puglia mi teneva la casa lei. Aveva la mano ferma e il mento no.'
        ],
        opzioni: [
          { id: 'scrivi', se: { non: { qualita: ['cuore', '<=', 0] } }, etichetta: '«Tu, se qualcuno ti manca di rispetto, mi scrivi. E io vengo.»',
            testo: ['«Vieni da dove?», disse lei. «Da dove sto.» Rise. Era un ordine per lei, e uno per me.'],
            effetti: [{ flag: 'promessa' }, { legame: ['rosina', 1] }, { memoria: '«Mi scrivi, e io vengo.»' }] },
          { id: 'bada', etichetta: '«Tu bada a tata. Al resto ci penso io quando torno.»',
            testo: ['Fece sì con la testa. A tata ci badava già da un pezzo, e nessuno gliel\'aveva mai ordinato.'],
            effetti: [{ flag: 'badaci' }, { memoria: 'Rosina che fa sì con la testa, sulla strada di Potenza.' }] },
          { id: 'niente', se: { qualita: ['cuore', '<=', 0] }, etichetta: 'Non trovo niente da dire',
            testo: ['Dissi: «Fa freddo, rientra». Faceva quasi caldo. Sul fiume le parole mi erano venute; a mia sorella no.'],
            effetti: [{ memoria: '«Fa freddo, rientra.» Era quasi primavera.' }] }
        ],
        prossimo: 'carte_congedo'
      },

      carte_congedo: {
        tipo: 'carte', titolo: 'Perché smise di essere soldato', luogo: 'Portoferraio, il carcere', immagine: vignetta('carte'),
        intro: [
          'Partii da Potenza il 19 marzo 1849. Il 26 ero a Napoli, primo reggimento d\'artiglieria. Fui un buon soldato. Pochi anni dopo ero un disertore.',
          { se: { non: { episodio: 'ep_padre' } }, testo: 'Il signore torna indietro. Al posto dell\'arresto di mio padre ha lasciato una pagina bianca. La guarda, mi guarda, e la salta.' },
          { se: { tutti: [{ episodio: 'ep_padre' }, { non: { episodio: 'ep_madre' } }] }, testo: 'Il signore torna indietro. Dopo la lettera ha lasciato una pagina bianca. «Qui ci andrebbe sua madre», dice. Gli rispondo che è tardi.' },
          { se: { tutti: [{ episodio: 'ep_padre' }, { episodio: 'ep_madre' }, { non: { episodio: 'ep_cappello' } }, { non: { episodio: 'ep_rosolio' } }] }, testo: 'Il signore torna indietro. Tra il fiume e la partenza ha lasciato una pagina bianca. «Quattro anni», dice. Gli rispondo che zappavo.' },
          'Poi apre l\'ultima cartella. È la più grossa.'
        ],
        voci: [
          { chi: 'Carmine Crocco', fonte: 'Autobiografia, 1903', tono: 'indulgente', etichetta: 'controverso',
            testo: ['Racconta di una lettera da Rionero, dell\'onore della sorella, e di «un buon colpo di pugnale».'] },
          { chi: 'Carmine Crocco, intervistato in carcere', fonte: 'In R. Ribolla, Voci dall\'ergastolo, 1903', tono: 'popolare', etichetta: 'controverso',
            testo: ['Racconta della madre morta, dei fratelli piccoli, di una richiesta al re, e di due gendarmi uccisi. Dell\'uomo che insidiò la sorella, nemmeno una parola.'] },
          { chi: 'Basilide Del Zio, medico', fonte: 'Il brigante Crocco e la sua autobiografia, 1903, cap. I', tono: 'accusatorio', etichetta: 'controverso',
            testo: ['Sostiene che Crocco «inventa una storia di onore, la crea con tutte le forme della fantasia», per non passare da ladro.'] },
          { chi: 'Gran Corte criminale', fonte: 'Registro citato da Del Zio, cap. I; condanna anche nel Dizionario Biografico', tono: 'neutro', etichetta: 'documentato',
            testo: ['Furti e un tentato furto, tra il maggio 1852 e il giugno 1853. Il 13 ottobre 1855, condanna a diciannove anni di ferri.'] }
        ],
        prossimo: [
          { se: { qualita: ['banda', '>=', 2] }, vai: 'fine_voce' },
          { se: { qualita: ['ombra', '>=', 2] }, vai: 'fine_riga' },
          { vai: 'fine_ruolo' }
        ]
      },

      fine_riga: {
        tipo: 'fine', luogo: 'Portoferraio, il carcere', anno: 'primi anni del Novecento', titolo: 'Una riga da correggere',
        capitolo_successivo: 'c2',
        immagine: vignetta('portoferraio'),
        testo: [
          'Si è fatto scuro. Il signore asciuga la pagina e chiude il quaderno. È già alla porta quando gli dico di aspettare.',
          '«Quella riga», dico.',
          '«Quale?»',
          'La guardia tiene il battente. Più d\'una, a pensarci. Dovrei ricordarmi com\'erano prima che le raccontassi.',
          '«Niente. Va bene com\'è.»',
          'Lui esce, e il ragazzo che gli ho raccontato resta qui con me. Ha la mia faccia, ma non ha paura di niente. A sentire lui, al signore ho detto ancora poco.',
          { se: { flag: 'promessa' }, testo: 'Domani vuole sapere della lettera di Rosina. Le avevo detto: mi scrivi, e io vengo.' },
          { se: { non: { flag: 'promessa' } }, testo: 'Domani vuole sapere della lettera che arrivò da casa.' },
          'Nella cartella ci sono già quattro versioni. Io gli darò la mia. Devo solo ricordarmi quale.'
        ]
      },

      fine_voce: {
        tipo: 'fine', luogo: 'Portoferraio, il carcere', anno: 'primi anni del Novecento', titolo: 'Tu fai questo',
        capitolo_successivo: 'c2',
        immagine: vignetta('portoferraio'),
        testo: [
          'Il signore mi chiede che cosa avevo imparato, prima di partire. Si aspetta la zappa, o il catechismo.',
          'Avevo imparato com\'è quando dici a uno *tu fai questo*, e quello lo fa. Al fiume era servito a tirare fuori un uomo. Quando ci ripenso siamo in tre sulla riva, e il più alto sono io. Il più alto era Rocco.',
          'In caserma gli ordini li davano altri, e io li eseguivo bene. Intanto guardavo i sergenti. Guardavo chi si muoveva per paura e chi no.',
          { se: { flag: 'diviso' }, testo: 'Rocco non l\'ho più visto. Ma dopo, ogni volta che ho avuto qualcosa da spartire, ho fatto i mucchi come quella volta. Il mio più alto, e detto davanti a tutti.' },
          { se: { non: { flag: 'diviso' } }, testo: 'E ogni tanto pensavo a due ragazzi fermi su una porta. Mi avevano ubbidito una volta. Una seconda non l\'avrebbero fatto, e la colpa era di cinquanta scudi.' },
          { se: { flag: 'promessa' }, testo: 'Poi arrivò una lettera. *Mi scrivi, e io vengo*, avevo detto a Rosina. O almeno, è così che l\'ho scritta.' },
          { se: { non: { flag: 'promessa' } }, testo: 'Poi arrivò una lettera da casa. O almeno, è così che l\'ho scritta.' },
          'La guardia batte sul ferro. «A domani», dice il signore. Come se potessi avere altri impegni.'
        ]
      },

      fine_ruolo: {
        tipo: 'fine', luogo: 'Portoferraio, il carcere', anno: 'primi anni del Novecento', titolo: 'Come risulta dai ruoli',
        capitolo_successivo: 'c2',
        immagine: vignetta('portoferraio'),
        testo: [
          '«Buon soldato», rilegge il signore. «Risulta da qualche parte?»',
          'Dai ruoli, gli dico. Andate a vedere. Mi guarda come il massaro la mattina, quando ricontava le pecore.',
          'Mi piaceva, fare il soldato. Mi piaceva meno veder bastonare i compagni; ma questo l\'ho pensato dopo, o l\'ho scritto dopo, non ricordo più.',
          'La notte, in camerata, mi alzavo a controllare la porta. I compagni ridevano. Il perché non l\'ho mai detto a nessuno.',
          { se: { flag: 'promessa' }, testo: 'Poi arrivò una lettera. *Mi scrivi, e io vengo*, avevo detto a Rosina.' },
          { se: { flag: 'badaci' }, testo: 'Poi arrivò una lettera da casa. A Rosina avevo detto di badare a tata. A lei, chi ci badava, non l\'avevo detto.' },
          { se: { non: { uno: [{ flag: 'promessa' }, { flag: 'badaci' }] } }, testo: 'Poi arrivò una lettera da casa. A Rosina, sulla strada, avevo saputo dire solo di rientrare.' },
          { se: { qualita: ['ombra', '<=', 0] }, testo: 'Il signore sfoglia quello che ha scritto oggi. Non ha messo nemmeno un segno. Mi pare quasi deluso.' },
          '«E allora?», dice il signore.',
          'Allora nella cartella ci sono quattro versioni, e due sono mie. Tornate domani, col quaderno grosso.'
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
