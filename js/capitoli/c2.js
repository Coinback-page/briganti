// Capitolo 2, «Il soldato» (1849–1852). Formato: docs/SPEC.md. Base storica: docs/fonti_c2_c3.md.
(function (root) {
  var B = root.BRIGANTI;

  // Vignette di scena, con alt e didascalia da docs/immagini.md e docs/immagini_c2.md.
  var VIGNETTE = {
    portoferraio: ['Un vecchio detenuto dalla barba bianca scrive a un tavolo in una cella; dalla finestra con le sbarre si vede il mare con una vela.', 'Portoferraio, il bagno penale.'],
    rionero: ['Un paese di case basse con il campanile, ai piedi di un monte scuro a due cime; una donna e un bambino sulla strada.', 'Rionero, sotto il Vulture.'],
    carte: ['Su un tavolo scuro un manoscritto, un fascicolo legato con lo spago e chiuso da un sigillo, un foglio stracciato, un calamaio con la penna.', 'Le carte.'],
    c2_scarpe: ['In un cortile, reclute in camicia si chinano su un mucchio di scarpe legate a due a due; un ragazzo magro ne stringe un paio al petto, un altro lo guarda.', 'Le scarpe, Napoli 1849.'],
    c2_pozzo: ['Un giovane soldato di guardia a un cancello; fuori, nel vicolo assolato, una vecchia aspetta con una brocca vuota. Dietro di lui un pozzo.', 'Il pozzo, Palermo.'],
    c2_gaeta: ['Una fortezza sul mare, mura sopra mura, sotto un cielo d\'inverno; in basso una fila di soldati sale dal molo.', 'Gaeta, dicembre 1851.'],
    c2_cannone: ['Soldati sotto la pioggia tirano con le corde un cannone dalle ruote alte su per una rampa; un uomo è chino dietro la ruota.', 'Il cannone sulla rampa.'],
    c2_bastone: ['In mezzo a un cortile un soldato in camicia, di spalle; davanti a lui un caporale giovane con un bastone in mano. Intorno, i compagni in fila.', 'Il cortile, la mattina.'],
    c2_muro: ['Di notte, un uomo a cavalcioni su un muro di fortezza; sotto, una sentinella magra, voltata a metà.', 'Il muro.'],
    c2_gendarmi: ['Una strada di campagna all\'alba: due gendarmi fermi alla svolta e, di spalle, un soldato con le scarpe infangate.', 'La svolta.'],
    c2_strada: ['Una strada di notte tra i campi, con le orme di scarpe chiodate nel fango; più in là, uno spaventapasseri.', 'Una strada, di notte.']
  };
  function vignetta(nome) {
    return { src: 'img/vignette/' + nome + '.svg', alt: VIGNETTE[nome][0], didascalia: VIGNETTE[nome][1] };
  }
  function disegno(id, alt) {
    return { src: 'img/schede/' + id + '.svg', alt: alt, didascalia: 'Disegno d\'invenzione' };
  }

  var AUTOBIOGRAFIA = 'Carmine Crocco, autobiografia, in Eugenio Massa (a cura di), Gli ultimi briganti della Basilicata, Melfi 1903; ristampata come Come divenni brigante';
  var DBI = 'Luigi Agnello, «Crocco Donatelli, Carmine», Dizionario Biografico degli Italiani, vol. 31, 1985';
  var DEL_ZIO = 'Basilide Del Zio, Il brigante Crocco e la sua autobiografia, Melfi 1903';
  var BORJES = 'José Borjes, diario del 1861, in traduzione italiana';
  var NITTI = 'Francesco Saverio Nitti, Eroi e briganti, 1899';
  var RICORDANZE = 'Luigi Settembrini, Ricordanze della mia vita, parte prima';
  var LEVA = 'Decreto organico pel reclutamento dell\'esercito, 19 marzo 1834, nella raccolta commentata di I. Mastantuoni, 1851';
  var MONTANELLI = 'Indro Montanelli, Storia d\'Italia, vol. VI, Rizzoli, 1979, «I briganti» (letto in una trascrizione in rete)';
  var STATUTO = 'Statuto penale militare per lo Regno delle Due Sicilie, 1819';
  var SENTENZA = 'Sentenza della Corte d\'assise di Potenza, 11 settembre 1872, nella trascrizione in rete aggiunta a una ristampa di Del Zio (il libro del 1903 non la contiene)';
  var RIBOLLA = 'Intervista a Crocco in R. Ribolla, Voci dall\'ergastolo, 1903';
  var CINNELLA = 'Ettore Cinnella, Carmine Crocco. Un brigante nella grande storia, Della Porta, 2010, capp. I–III';
  var PINTO = 'Carmine Pinto, Il brigante e il generale, Laterza, 2022, capp. 1 e 5';
  var PEDIO = 'Versione attribuita in rete a Tommaso Pedio, 1994, p. 265 (non verificata: il libro non l\'abbiamo letto)';
  var ANGELETTI = 'F. Angeletti, «I Battaglioni provvisori dell\'esercito borbonico», Nuova Antologia Militare, 2023';
  var SETTEMBRINI = 'Luigi Settembrini, Protesta del popolo delle Due Sicilie, 1847, cap. XI';

  // Soglie delle qualità nel capitolo 2: alta >= 3, bassa <= 0.
  var OMBRA_ALTA = { qualita: ['ombra', '>=', 3] };
  var OMBRA_BASSA = { qualita: ['ombra', '<=', 0] };
  var PAURA_ALTA = { qualita: ['paura', '>=', 3] };
  var PAURA_BASSA = { qualita: ['paura', '<=', 0] };
  var BANDA_BASSA = { qualita: ['banda', '<=', 0] };
  // La notte della fuga non è ancora stata raccontata, qualunque sia la versione.
  var NON_ANCORA_VIA = { non: { uno: [{ episodio: 'c2_ep_sorella' }, { episodio: 'c2_ep_svolta' }, { episodio: 'c2_ep_tata' }] } };
  var VERSO_LA_FINE = [
    { se: { flag: 'c2_versione_gendarmi' }, vai: 'c2_fine_gendarmi' },
    { se: { flag: 'c2_versione_furti' }, vai: 'c2_fine_furti' },
    { vai: 'c2_fine_onore' }
  ];

  B.registra({
    capitolo: {
      id: 'c2',
      numero: 2,
      titolo: 'Il soldato',
      periodo: '1849–1852',
      inizio: 'c2_apertura',
      orme: 'scarpa'
    },

    // ============================================================== persone
    persone: {
      c2_sergente: {
        nome: 'Il sergente Amitrano', chiamata: 'Sergente', ruolo: 'sergente d\'artiglieria', legame_iniziale: 0,
        impressioni: {
          bassa: 'Quando manca qualcosa, il primo che guarda sono io.',
          media: 'Grida con me come grida con tutti.',
          alta: 'Con me grida un po\' meno. In caserma è una promozione.'
        }
      },
      c2_tobia: {
        nome: 'Tobia, artigliere', chiamata: 'Tobì', ruolo: 'soldato, mio compagno di camerata', legame_iniziale: 0,
        impressioni: {
          bassa: 'Mi risponde «sì, caporale» e guarda il muro.',
          media: 'Si siede sempre dove può vedere la porta e me.',
          alta: 'Mi tiene il posto accanto al fuoco. Se arriva un altro, dice che è occupato.'
        }
      },
      c2_tale: {
        nome: 'Quel tale', chiamata: 'Ehi', ruolo: 'un compagno di camerata. Il nome non lo dico', legame_iniziale: -1,
        impressioni: {
          bassa: 'Ride prima che io abbia parlato.',
          media: 'Mi lascia stare, per ora.',
          alta: 'Mi offre il tabacco. Lo offre quando gli serve qualcosa.'
        }
      }
    },

    // =============================================================== tratti
    tratti: {
      soldato: { nome: 'So fare il soldato', descrizione: 'Sto dove mi mettono, faccio quello che dicono, e intanto guardo come si comanda.' }
    },

    // ============================================================= archivio
    archivio: {
      c2_arch_caserma: {
        titolo: 'Primo reggimento d\'artiglieria', etichetta: 'documentato',
        testo: [
          'Che Crocco sia stato soldato, e poi caporale, è documentato. Per lo storico Carmine Pinto fu arruolato il 15 marzo 1849 e servì nel reggimento d\'artiglieria «Re». Lui scrive primo reggimento, seconda compagnia, e dà i giorni del viaggio: partito da Potenza il 19 marzo, a Napoli il 26.',
          'In artiglieria il servizio attivo durava otto anni. Crocco avrebbe dovuto restare fino al 1857 circa. È un calcolo nostro.',
          'Lui scrive di essere stato «ottimo soldato di rara condotta, come risulta dai ruoli matricolari». Non abbiamo trovato nessuno che quei registri li abbia controllati.'
        ],
        fonti: [AUTOBIOGRAFIA, DBI, SENTENZA, PINTO, LEVA + ', art. VII']
      },
      c2_arch_palermo: {
        titolo: 'Arrivato a guerra finita', etichetta: 'documentato',
        testo: [
          'La Sicilia si era ribellata ai Borbone nel 1848. «Ultima Palermo si rese il 15 maggio 1849», scrive Luigi Settembrini. Crocco scrive di avere raggiunto la compagnia a Palermo il 24 giugno, cioè sei settimane dopo.',
          'Il Dizionario Biografico dice che il reggimento andò in Sicilia per reprimere la rivolta. Nell\'autobiografia Crocco di combattimenti non ne racconta. Pinto scrive però che si vantò di aver partecipato alla repressione, e che al processo fu smentito.',
          'La guardia al magazzino, il pozzo e la vecchia con la brocca sono inventati dal gioco.'
        ],
        fonti: [AUTOBIOGRAFIA, DBI, PINTO, RICORDANZE + ', cap. XXIII', '«Filangieri, Carlo», Dizionario Biografico degli Italiani']
      },
      c2_arch_fidanzata: {
        titolo: 'La fidanzata', etichetta: 'controverso',
        testo: [
          'Nell\'autobiografia ha mezza riga e nessun nome: «(che si scordò subito di me sposando un altro, che poi io le tolsi per farlo brigante)». Altre notizie non ce ne sono.',
          'La lettera letta ad alta voce in camerata è una scena del gioco.'
        ],
        fonti: [AUTOBIOGRAFIA]
      },
      c2_arch_gaeta: {
        titolo: 'Gaeta', etichetta: 'documentato',
        testo: [
          'Crocco scrive di essere partito da Palermo il 16 dicembre 1851 e di essere arrivato a Gaeta il 18. Il Dizionario Biografico conferma il mese. Dice anche che là si trovò meglio, perché era meno lontano dai suoi.',
          'Il grado di caporale risulta da una sentenza del 1872 e da un interrogatorio dello stesso anno. Quando e perché l\'abbiano promosso, lui non lo dice.',
          'Nell\'autobiografia, anzi, che fu caporale non lo scrive proprio: qui Crocco tace. Eppure nel 1861, da capo di una banda, se ne sarebbe fatto quasi una scusa: «io non sono stato che caporale, lo che vuol dire che di cose militari non me ne intendo!». Lo annota nel suo diario José Borjes, l\'ufficiale spagnolo che combatté con lui, e l\'aveva saputo da un altro ufficiale, che giudicava intrigante.'
        ],
        fonti: [AUTOBIOGRAFIA, DBI, SENTENZA, BORJES + ', 28 ottobre']
      },
      c2_arch_bacchette: {
        titolo: 'Le punizioni', etichetta: 'documentato',
        testo: [
          'Lo Statuto penale militare del 1819 distingueva le pene dai castighi disciplinari. Le bacchette, per soldati e sottufficiali, potevano essere l\'una o l\'altra cosa, secondo il numero dei giri: come castigo non più di cinque, tra cento uomini; come pena fino a quindici, tra duecento. L\'avvocato di Crocco, al processo, le spiegò così: il soldato passava «in mezzo alle file dei suoi compagni d\'arme, nude le spalle», e l\'amico doveva colpire l\'amico.',
          'Un caso vicino a Crocco c\'è. Nel 1852 l\'artigliere Pasquale Crimoli ebbe cinque giri di bacchette. Al processo del 1872 la difesa disse che la diserzione era nata da lì. Delle bastonate di quasi ogni giorno, invece, il testimone è Crocco. Se da caporale ne abbia mai date, o ne abbia ricevute, non lo sappiamo.',
          { se: { episodio: 'c2_ep_bastone' }, testo: 'La mattina di Tobia l\'ha inventata il gioco.' },
          { se: { episodio: 'c2_ep_palermo' }, testo: 'Le due file nel cortile di Palermo le ha inventate il gioco.' }
        ],
        fonti: [STATUTO, ANGELETTI, AUTOBIOGRAFIA, CINNELLA, PINTO]
      },
      c2_arch_pieghe: {
        titolo: 'Quello che ci ha messo il vecchio', etichetta: 'inventato',
        testo: [
          'Nel gioco il vecchio può raccontare le cose come vorrebbe che fossero andate. Qui c\'è che cosa ha aggiunto oggi, e che cosa risulta.',
          { se: { scelto: ['c2_palermo', 'sparai'] }, testo: 'Le cannonate sul molo di Palermo. Nell\'autobiografia non ci sono. Secondo Pinto, Crocco si vantò davvero di aver combattuto in Sicilia, e al processo fu smentito. Con le sue stesse date sbarcò sei settimane dopo che la città era tornata al re.' },
          { se: { scelto: ['c2_madre', 'andai'] }, testo: 'La visita ad Aversa. Crocco scrive che la madre morì là, in manicomio, ma non dice di esserci andato. Il corridoio e il nome chiamato sono nostri.' },
          { se: { scelto: ['c2_chi_teneva', 'altro'] }, testo: 'Il bastone in mano a un altro. Nel libro Crocco scrive soltanto che non sopportava di veder bastonare i compagni. Se da caporale abbia dovuto farlo lui non si sa, e la mattina di Tobia è una scena del gioco: qui a smentirlo è il suo stesso racconto.' }
        ],
        fonti: [AUTOBIOGRAFIA, PINTO, RICORDANZE + ', cap. XXIII']
      },
      c2_arch_compagni: {
        titolo: 'Tobia e il sergente Amitrano', etichetta: 'inventato',
        testo: [
          'Non sono mai esistiti. Dei compagni veri di Crocco qualche nome è rimasto nelle carte del processo del 1872: Pasquale Crimoli e Francesco Crocetta, che scapparono con lui, e Nicola Marrastino di San Fele, con cui pare avesse un conto aperto. Nel gioco non compaiono. Il nome di un suo sergente non l\'abbiamo trovato.',
          'Sono inventati anche le scarpe divise a Napoli, il nome scritto col carbone, il cannone sulla rampa, la zeppa perduta, le lettere di Tobia, quella che annuncia la morte della madre, la guardia al muro la notte della fuga e lo spaventapasseri.',
          'Le prediche ai soldati, a Napoli, le racconta Luigi Settembrini, che ai Borbone era ostile. Lui però scrive nel 1847 e parla di un gesuita: l\'anno dopo i gesuiti furono cacciati da Napoli. Lo racconta lui stesso, e aggiunge che qualcuno tornò subito, travestito; se nella primavera del 1849 predicassero di nuovo ai soldati non l\'abbiamo trovato. Per questo nel gioco predica un prete qualunque. Che Crocco abbia sentito una predica del genere non lo dice nessuno, e le parole sono nostre.',
          'Quel tale viene invece da una riga dell\'autobiografia, dove Crocco lo chiama proprio così. Le risate, i dispetti e il resto del carattere glieli abbiamo dati noi.'
        ],
        fonti: [AUTOBIOGRAFIA, PINTO, SETTEMBRINI, RICORDANZE + ', cap. XX']
      },
      c2_arch_diserzione: {
        titolo: 'Perché disertò', etichetta: 'controverso',
        testo: [
          'Che Crocco abbia disertato lo accettano tutti. Cinnella dice nell\'agosto del 1852. Pinto, dalle carte del processo, dà il giorno: il 27 agosto, da Gaeta, insieme ad altri quattro soldati. La notte dopo si riunirono fuori dalla fortezza, e passarono il Garigliano.',
          'Una data non torna. Un registro trascritto da Del Zio attribuisce a Crocco un furto vicino a Bella, in Basilicata, l\'8 maggio 1852, quando per gli altri documenti era ancora soldato. Anche i «42 mesi» di servizio di cui parla il capitano Massa, contati dal marzo 1849, portano a settembre 1852. Pinto fa cominciare i furti proprio a settembre. Del Zio stampa la data senza commentarla. Se sia sbagliato il registro, o chi l\'ha copiato, non lo sappiamo.',
          'Sul motivo Crocco ha raccontato cose diverse. Nell\'autobiografia, dove di sé non scrive mai che disertò, uccide un compagno per una questione d\'onore, e poi un signore che insidiava la sorella. In un\'intervista minaccia il re, va in prigione e uccide due gendarmi. In un interrogatorio del 1861 dice di essere stato condannato per la morte di un forestiero, un certo Nicola Maria di Michele, di Monteverde, «se mal non ricordo».',
          'Al processo del 1872 ne uscì un\'altra ancora, senza morti. La raccontarono i soldati fuggiti con lui, e la riprese il difensore, Gerardo Santanello: scapparono per protesta, dopo che a uno di loro, Pasquale Crimoli, erano toccati cinque giri di bacchette.',
          'I due storici qui non vanno d\'accordo. Pinto si fida delle carte del processo, aggiunge una vendetta in sospeso per «questioni di donne» e chiama leggenda il duello con un commilitone. A Cinnella la fuga per protesta pare poco credibile: pensa che un duello ci sia stato, forse per una donna. Per Del Zio le storie d\'onore servivano a coprire dei furti, ed è inventato anche il forestiero di Monteverde. Un atto che confermi una delle uccisioni non l\'abbiamo trovato.',
          'Che cosa rischiavano lo dice lo Statuto penale militare. Disertare in tre o più, d\'accordo, era un complotto: i ferri per il capo, dieci giri di bacchette tra duecento uomini per gli altri. E il più alto in grado era sempre punito come un capo. Crocco era caporale.',
          'Nei libri di grande diffusione il motivo è un altro ancora. Per Indro Montanelli, nel 1979, Crocco disertò perché «nella sua mente di analfabeta» lo Stato si confondeva col signore. Nella sentenza del 1872, però, si legge che sapeva scrivere.',
          'La scena che hai giocato segue la versione che hai scelto. In tutte e tre Crocco scappa da solo, come nell\'autobiografia; per il processo erano in cinque. Il muro, la strada e la porta di casa sono scene del gioco.'
        ],
        fonti: [AUTOBIOGRAFIA, RIBOLLA, DEL_ZIO + ', cap. I', DBI, CINNELLA, PINTO, STATUTO + ', artt. 479–496', SENTENZA, MONTANELLI]
      },
      c2_arch_commilitone: {
        titolo: 'Il compagno ucciso', etichetta: 'controverso',
        testo: [
          'Crocco se la sbriga in una riga: «Avevo da tempo in sospeso una quistione di onore: mi liberai di quel tale che da tanti giorni mi era d\'impaccio». Non dice il nome, né come andò.',
          'Il capitano Massa, che curò il libro, in una lettera del 1902 fa dire a Crocco che la risolse «con una sfida al coltello»: le abbiamo cercate in tutto il libro stampato, e non ci sono. Del duello, lì, Crocco tace. Il medico Pasquale Penta, che conobbe Crocco in carcere, scrive di un duello con un compagno che l\'aveva accusato a torto di furto. Lo storico Ettore Cinnella crede al duello, forse per una rivalità in amore. Per Carmine Pinto è una leggenda.',
          'C\'è anche una versione di paese. Gennaro Fortunato, possidente di Rionero, raccontava di una lite con un graduato, sempre per una donna.',
          'Un atto, o il nome di un morto, non l\'abbiamo trovato. Le risposte che il vecchio dà nel gioco vengono da queste versioni; le parole sono nostre.'
        ],
        fonti: [AUTOBIOGRAFIA, DEL_ZIO + ', cap. I', CINNELLA, PINTO]
      },
      c2_arch_peppino: {
        titolo: 'Rosina e don Peppino', etichetta: 'controverso',
        testo: [
          'È il racconto più famoso della giovinezza di Crocco, e viene solo dall\'autobiografia: la mezzana mandata a comprare Rosina, il rasoio, la fuga da Gaeta, il signore pugnalato sulla porta di casa. Crocco non dice mai che la sorella subì violenza.',
          'In rete si legge anche un altro racconto, attribuito allo storico Tommaso Pedio: Crocco affrontò don Peppino, ne ebbe un colpo di frustino in viso e solo allora tirò fuori il coltello. Non è verificato su fonti d\'epoca.',
          'Di don Peppino non si è trovato né il cognome, né la morte, né un processo. Del Zio scrive di aver cercato nel processo, in Municipio e tra chi c\'era, e conclude che è tutto falso. Il capitano Massa, nella lettera che Del Zio cita, parla di «un punto oscuro»; poi andò a chiedere sul posto, e a Rionero un delitto così non lo ricordava nessuno. Lo riferiscono sia Cinnella sia Pinto, e tutti e due considerano la storia inventata.',
          'Perché allora la conoscono tutti? Secondo Cinnella, perché nel 1964 Tommaso Pedio ristampò il libro senza dire che Massa quella storia l\'aveva smentita.',
          'La frase di Rosina sul compagno ucciso è nel libro. Il resto di quello che si dicono, il Circolo sulla piazza e il signore che rientra vivo sono del gioco. Anche il padre in casa: nel libro Rosina vive sola, «senza padre e senza madre, lontani».'
        ],
        fonti: [AUTOBIOGRAFIA, PEDIO, DEL_ZIO + ', cap. I', CINNELLA, PINTO]
      },
      c2_arch_gendarmi: {
        titolo: 'Due lettere al re', etichetta: 'controverso',
        testo: [
          'Viene tutto da un\'intervista data in carcere verso il 1902. Morta la madre, Crocco dice di avere scritto due volte a Ferdinando II perché provvedesse ai fratelli; senza risposta, «un giorno dissi al Re, che avevo spesso occasione di avvicinare essendo soldato: o provvedi per quelle creature o ti darà da fa’». A voce, dunque, e in persona. Un mese di prigione, poi la fuga e i due gendarmi.',
          'Qui i fratelli sono quattro e le sorelle sei, «tutti più piccoli di me». Nell\'autobiografia i figli in tutto sono cinque: la sorella è una, e Donato è più grande di lui.',
          'Nella stessa intervista dice che lo accusano di molti omicidi, «ma io non ne ho commessi che due». Se sono i due gendarmi, restano fuori il compagno di caserma e don Peppino, che nel libro ha ucciso lui.',
          'Delle lettere, dell\'incontro col re, della prigione e dei due morti non si è trovato riscontro. La terza lettera, che nel gioco si può scrivere, è nostra: nell\'intervista le lettere sono due. Il sergente che vuole le scuse scritte, e tutto l\'incontro sulla strada, sono inventati.'
        ],
        fonti: [RIBOLLA, AUTOBIOGRAFIA]
      },
      c2_arch_registro: {
        titolo: 'La versione senza morti', etichetta: 'inventato',
        testo: [
          'Una fuga senza morti la raccontarono, al processo del 1872, i soldati che erano scappati con lui: se ne andarono in cinque, per protesta contro le bacchette. Pinto la segue, Cinnella ci crede poco. Il gioco ne prende solo il fatto che non muore nessuno.',
          'Il fazzoletto, lo zaino e la notte in casa del padre sono scene del gioco, e le parole del padre sono nostre. L\'accusa di furto viene da Pasquale Penta, il medico che studiò Crocco in carcere. Nel racconto di Penta, però, l\'accusatore muore in duello.'
        ],
        fonti: [CINNELLA, PINTO, DEL_ZIO + ', cap. I']
      }
    },

    // =============================================================== schede
    schede: {
      c2_ferdinando_ii: {
        nome: 'Ferdinando II', tipo: 'persona', etichetta: 'documentato',
        nomi: ['Ferdinando II'],
        testo: [
          'Il re delle Due Sicilie quando Crocco era ragazzo, e poi soldato. Il suo regno teneva insieme Napoli, tutto il Mezzogiorno e la Sicilia.',
          'Nell\'autobiografia è lui che fa uscire dal carcere il padre di Crocco.'
        ],
        immagine: disegno('c2_ferdinando_ii', 'Un re corpulento in uniforme, visto da lontano su un balcone, sopra una fila di soldati.')
      },
      c2_napoli: {
        nome: 'Napoli', tipo: 'luogo', etichetta: 'documentato',
        nomi: ['Napoli'],
        testo: [
          'La capitale del Regno delle Due Sicilie. Crocco scrive di esserci arrivato soldato il 26 marzo 1849, e tre mesi dopo era già a Palermo.'
        ],
        immagine: disegno('c2_napoli', 'Una grande città sul mare vista da una strada in salita, con il Vesuvio sullo sfondo.')
      },
      c2_palermo: {
        nome: 'Palermo', tipo: 'luogo', etichetta: 'documentato',
        nomi: ['Palermo'],
        testo: [
          'La città più grande della Sicilia. Nel 1848 si ribellò ai Borbone; il re la riprese il 15 maggio 1849.',
          'Crocco dice di averci fatto il soldato dal giugno 1849 al dicembre 1851.'
        ],
        immagine: disegno('c2_palermo', 'Un porto del sud con cupole e un monte tozzo alle spalle.')
      },
      c2_gaeta: {
        nome: 'Gaeta', tipo: 'luogo', etichetta: 'documentato',
        nomi: ['Gaeta'],
        testo: [
          'Una piazzaforte sul mare, cioè una città chiusa dentro le sue fortificazioni, con una guarnigione di soldati. Crocco ci arrivò nel dicembre 1851.'
        ],
        immagine: disegno('c2_gaeta', 'Una rocca con bastioni a picco sul mare, senza figure.')
      },
      c2_aversa: {
        nome: 'Aversa', tipo: 'luogo', etichetta: 'documentato',
        nomi: ['Aversa'],
        testo: [
          'Un paese vicino a Napoli. C\'era il manicomio dove, secondo Crocco, fu portata sua madre.'
        ],
        immagine: disegno('c2_aversa', 'Un lungo edificio con le finestre alte, in fondo a un viale vuoto.')
      },
      c2_ducato: {
        nome: 'Il ducato', tipo: 'cosa', etichetta: 'documentato',
        nomi: ['ducati', 'ducato'],
        testo: [
          'La moneta con cui si facevano i conti nel Regno delle Due Sicilie.',
          'Un economista del 1839 stimava che un contadino ne guadagnasse al massimo cinque al mese.'
        ],
        immagine: disegno('c2_ducato', 'Poche monete dentro un fazzoletto aperto.')
      },
      c2_caporale: {
        nome: 'Il caporale', tipo: 'cosa', etichetta: 'documentato',
        nomi: ['caporale'],
        testo: [
          'Il primo gradino sopra il soldato semplice: comandava pochi uomini, e prendeva ordini dal sergente.',
          'Che Crocco lo sia stato risulta da una sentenza, non soltanto dal suo racconto.'
        ],
        immagine: disegno('c2_caporale', 'Una giacca da soldato appesa a un chiodo, con i galloni cuciti sulla manica.')
      },
      c2_bacchette: {
        nome: 'Le bacchette', tipo: 'cosa', etichetta: 'documentato',
        nomi: ['bacchette'],
        testo: [
          'Una punizione militare. Il condannato passava in mezzo alle file dei compagni, a spalle nude, e loro dovevano colpirlo.'
        ],
        immagine: disegno('c2_bacchette', 'Un fascio di verghe appoggiato a un muro di caserma.')
      },
      c2_amitrano: {
        nome: 'Il sergente Amitrano', tipo: 'persona', etichetta: 'inventato',
        nomi: ['Amitrano'],
        testo: [
          'Personaggio inventato dal gioco. Come si chiamassero i sergenti di Crocco non l\'abbiamo trovato.'
        ],
        immagine: disegno('c2_amitrano', 'Un sergente dai baffi folti, a gambe larghe, con la bocca aperta a gridare.')
      },
      c2_tobia: {
        nome: 'Tobia', tipo: 'persona', etichetta: 'inventato',
        nomi: ['Tobia'],
        testo: [
          'Personaggio inventato dal gioco: una recluta del Cilento, la zona di montagne a sud di Salerno.',
          'Crocco scrive che vedeva bastonare i compagni, senza dire i nomi. Uno, Pasquale Crimoli, si conosce dal processo.'
        ],
        immagine: disegno('c2_tobia', 'Un soldato giovane e magro, con le orecchie larghe e la divisa troppo grande.')
      },
      c2_don_peppino: {
        nome: 'Don Peppino C.', tipo: 'persona', etichetta: 'controverso',
        nomi: ['don Peppino', 'Don Peppino'],
        testo: [
          'Un signorotto di Rionero, secondo l\'autobiografia. Il cognome Crocco lo tace.',
          'In altre carte non se n\'è trovata traccia, e c\'è chi lo considera un personaggio inventato.'
        ],
        immagine: disegno('c2_don_peppino', 'Un signore ben vestito, visto di spalle, seduto a un tavolo da gioco.')
      },
      c2_rosa: {
        nome: 'Rosa, la mezzana', tipo: 'persona', etichetta: 'controverso',
        nomi: ['certa Rosa'],
        testo: [
          'La mezzana procurava donne ai signori, per denaro. Questa la nomina solo Crocco, nell\'autobiografia, e senza cognome.'
        ],
        immagine: disegno('c2_rosa', 'Una donna avvolta in uno scialle, ferma davanti a una porta socchiusa.')
      }
    },

    // ================================================================= nodi
    // Albero: c2_apertura → c2_mappa → c2_divisa* → c2_fine_*. La versione della diserzione si sceglie in
    // c2_ep_quale, e apre due episodi suoi (uno obbligato, uno no); quelli delle altre due non esistono più.
    // `c2_colto`: il vecchio ha già aggiunto una cosa piccola (Palermo, Aversa, il bastone) e il signore
    // l'ha segnata in rosso. In un giorno gliene passa una sola.
    nodi: {

      // ------------------------------------------------------------ cornice
      c2_apertura: {
        tipo: 'narrazione', luogo: 'Portoferraio, il carcere', anno: 'primi anni del Novecento', titolo: 'Quattro fogli',
        immagine: vignetta('portoferraio'),
        effetti: [{ archivio: 'arch_cornice' }, { archivio: 'arch_autobiografia' }, { archivio: 'arch_leva' }],
        testo: [
          'Il signore è tornato presto, col quaderno grosso. Prima di sedersi ha messo in fila sul tavolo i quattro fogli di ieri.',
          'Dicono tutti perché smisi di fare il soldato, e non ce ne sono due uguali. In uno c\'è mia sorella. In uno ci sono due gendarmi ammazzati. Nel terzo un medico scrive che m\'invento tutto. Il quarto viene da un registro del tribunale, e parla di furti.',
          '«Cominciamo da qui?», dice.',
          '«E come faccio? Prima mi dovete far fare il soldato. Se no da dove scappo?»',
          'Sposta i fogli di lato, dove li può vedere. Accanto al quaderno posa una matita rossa. «Per i punti che non tornano», dice. Una non vi basta, gli dico.',
          'La sera, quando accendono il lume in corridoio, sul muro mi viene un\'ombra grande il doppio di me. Quella il berretto da artigliere ce l\'ha ancora.'
        ],
        prossimo: 'c2_mappa'
      },

      c2_mappa: {
        tipo: 'mappa', luogo: 'Portoferraio, il carcere', anno: 'primi anni del Novecento', titolo: 'Tre anni da soldato',
        immagine: vignetta('portoferraio'),
        testo: [
          { se: { non: { episodio: 'c2_ep_scarpe' } }, testo: 'Di tre anni mi sono rimasti pezzi staccati. Un cancello, un foglio, un mucchio di scarpe. Quello che manca in mezzo, la notte, ce lo metto io.' },
          { se: { tutti: [{ episodio: 'c2_ep_scarpe' }, { non: { episodio: 'c2_ep_bastone' } }] }, testo: 'Il signore ha già voltato pagina. A me le facce tornano più grandi di com\'erano, e la mia più delle altre.' },
          { se: { tutti: [{ flag: 'c2_colto' }, { non: { episodio: 'c2_ep_quale' } }] }, testo: 'Sul quaderno c\'è un segno rosso. Da allora le date me le controlla una per una: un\'altra così, per oggi, non me la passa.' },
          { se: { tutti: [{ episodio: 'c2_ep_bastone' }, { non: { episodio: 'c2_ep_quale' } }] }, testo: 'I quattro fogli stanno sempre lì, di lato. Li guarda lui e li guardo io.' },
          { se: { tutti: [{ episodio: 'c2_ep_quale' }, NON_ANCORA_VIA] }, testo: 'Adesso che gli ho detto il perché, il signore vuole la notte in cui me ne andai. Tre fogli li ha girati a faccia in giù.' },
          { se: { non: NON_ANCORA_VIA }, testo: 'Ha scritto tanto che gli fa male la mano. La apre e la chiude sotto il tavolo. Manca la strada, e poi per oggi abbiamo finito.' }
        ],
        episodi: [
          { id: 'c2_ep_scarpe', titolo: 'Le scarpe', nota: 'Napoli, il primo giorno. Un mucchio di scarpe e un sergente.', vai: 'c2_scarpe', obbligato: true },
          { id: 'c2_ep_palermo', titolo: 'Il pozzo', nota: 'Palermo, a guerra finita. Di guardia a un cancello.', vai: 'c2_palermo' },
          { id: 'c2_ep_madre', titolo: 'Quattro righe', nota: 'Un foglio da Rionero.', vai: 'c2_madre' },
          { id: 'c2_ep_lettere', titolo: 'Lettere', nota: 'In camerata a saper scrivere ero io.', vai: 'c2_lettere', dopo: ['c2_ep_scarpe', 'c2_ep_palermo'] },
          { id: 'c2_ep_cannone', titolo: 'Il cannone', nota: 'Gaeta, da caporale. Una rampa, la pioggia, e tocca a me comandare.', vai: 'c2_gaeta', dopo: ['c2_ep_scarpe'] },
          { id: 'c2_ep_bastone', titolo: 'Venti', nota: 'Manca una zeppa di legno. Il sergente ha deciso chi è stato.', vai: 'c2_bastone', obbligato: true, dopo: ['c2_ep_scarpe'] },
          { id: 'c2_ep_quale', titolo: 'Quale dico', nota: 'Quattro fogli in fila. Perché smisi di fare il soldato.', vai: 'c2_quale', obbligato: true, dopo: ['c2_ep_bastone'] },
          { id: 'c2_ep_lite', titolo: 'Quel tale', nota: 'Il signore vuole sapere del compagno.', vai: 'c2_quistione', dopo: ['c2_ep_quale'], se: { flag: 'c2_versione_onore' } },
          { id: 'c2_ep_sorella', titolo: 'La porta di don Peppino', nota: 'Scavalco il muro e vado a Rionero.', vai: 'c2_muro', obbligato: true, dopo: ['c2_ep_quale'], se: { flag: 'c2_versione_onore' } },
          { id: 'c2_ep_mese', titolo: 'Un mese', nota: 'In prigione, con la finestra a filo del cortile.', vai: 'c2_prigione', dopo: ['c2_ep_quale'], se: { flag: 'c2_versione_gendarmi' } },
          { id: 'c2_ep_svolta', titolo: 'La svolta', nota: 'Scavalco il muro. Per strada incontro due che mangiano.', vai: 'c2_muro', obbligato: true, dopo: ['c2_ep_quale'], se: { flag: 'c2_versione_gendarmi' } },
          { id: 'c2_ep_zaino', titolo: 'Lo zaino', nota: 'Tutti in piedi davanti ai letti.', vai: 'c2_zaino', dopo: ['c2_ep_quale'], se: { flag: 'c2_versione_furti' } },
          { id: 'c2_ep_tata', titolo: 'La porta di tata', nota: 'Scavalco il muro e busso a casa di mio padre.', vai: 'c2_muro', obbligato: true, dopo: ['c2_ep_quale'], se: { flag: 'c2_versione_furti' } }
        ],
        esci: 'Gli racconto la strada, di notte',
        prossimo: [
          { se: OMBRA_ALTA, vai: 'c2_divisa_ombra' },
          { se: OMBRA_BASSA, vai: 'c2_divisa_fosso' },
          { vai: 'c2_divisa' }
        ]
      },

      // ------------------------------------------ c2_ep_scarpe, «Le scarpe»
      c2_scarpe: {
        tipo: 'scelta', luogo: 'Napoli, la caserma', anno: 'marzo 1849', titolo: 'Un paio di scarpe',
        immagine: vignetta('c2_scarpe'),
        effetti: [{ incontra: 'c2_sergente' }, { incontra: 'c2_tobia' }, { incontra: 'c2_tale' }],
        testo: [
          'Arrivai a Napoli il 26 marzo del 1849, dopo una settimana di strada. Primo reggimento d\'artiglieria, seconda compagnia. Avevo diciotto anni.',
          'Ci diedero la divisa e ci portarono davanti a un mucchio di scarpe, di cuoio grosso, con i chiodi sotto. Erano legate a due a due. Il sergente Amitrano, un napoletano, gridava pure per dire buongiorno: «Svelti! Chi resta scalzo, la guerra se la fa scalzo!»',
          'A me rimase un paio con la suola che già si apriva. Davanti avevo una recluta del Cilento, Tobia, secco secco, con due orecchie così. Aveva pescato le più belle, cucite doppie. Le teneva strette al petto e non se le infilava, per non sporcarle.',
          'Dietro di me uno rideva già. Il signore mi chiede come si chiamava. Scrivete *quel tale*, gli dico. Nel libro ho messo così.'
        ],
        opzioni: [
          { id: 'prendo', etichetta: 'Gliele prendo di mano',
            testo: ['Gli misi in mano le mie e mi presi le sue. Non disse niente. S\'infilò quelle rotte, fece due passi, e il sergente gridò a lui perché strascicava. Quel tale smise di ridere e mi fece largo.'],
            effetti: [{ flag: 'c2_scarpe_tobia' }, { legame: ['c2_tobia', -2] }, { qualita: ['paura', 1] }, { memoria: 'Le scarpe buone le aveva prese Tobia. Gliele levai.' }] },
          { id: 'cambio', etichetta: '«Se me le dai, ti scrivo io le lettere a casa.»',
            testo: ['«Sai scrivere?», disse. Mi guardò come se gli avessi detto che sapevo volare. Le scarpe me le diede subito. Quelle rotte le riempì di paglia, e la sera stessa mi si sedette vicino con un foglio bianco.'],
            effetti: [{ flag: 'c2_scarpe_tobia' }, { legame: ['c2_tobia', 1] }, { qualita: ['testa', 1] }, { memoria: 'Le scarpe di Tobia, in cambio delle lettere.' }] },
          { id: 'lascio', etichetta: 'Mi tengo quelle rotte',
            testo: ['Le cucii la sera con lo spago. Tobia mi reggeva il lume e inciampava nelle sue. Le mie durarono fino in Sicilia, poi me ne diedero un paio nuovo, buono.'],
            effetti: [{ legame: ['c2_tobia', 1] }, { qualita: ['cuore', 1] }, { memoria: 'Le scarpe rotte, cucite con lo spago.' }] }
        ],
        prossimo: 'c2_giuramento'
      },

      c2_giuramento: {
        tipo: 'narrazione', luogo: 'Napoli, una chiesa', anno: 'primavera 1849', titolo: 'Il giuramento',
        testo: [
          'Prima d\'imbarcarci ci portarono in chiesa a sentire le prediche. Il prete diceva che avevamo giurato al re, e che chi scappa da soldato scappa da Dio. Lo girò in dieci maniere.',
          'Uscendo, Tobia mi tirò per la manica. «E se uno scappa, e poi ci ripensa e torna?» Gli dissi di domandarlo al prete.',
          '«E lei ci credeva?», chiede il signore. «Al giuramento.» Quel giorno sì. Ero in ginocchio da due ore.'
        ],
        prossimo: 'c2_mappa'
      },

      // ------------------------------------------- c2_ep_palermo, «Il pozzo»
      c2_palermo: {
        tipo: 'scelta', luogo: 'Palermo', anno: 'giugno 1849', titolo: 'La guerra degli altri',
        testo: [
          'A Palermo ci arrivai il 24 giugno del 1849. La Sicilia si era ribellata al re l\'anno prima, ma da metà maggio la città era di nuovo sua. La guerra l\'avevano finita altri.',
          'Qua dentro me la sono immaginata tante volte che certe notti c\'ero.',
          '«Quindi lei non ha combattuto», dice il signore.',
          { se: { flag: 'c2_colto' }, testo: 'Due cannonate ce le metterei volentieri. Ma la matita rossa ce l\'ha già in mano.' }
        ],
        opzioni: [
          { id: 'no', etichetta: '«No.»',
            testo: ['Se avessi sparato ve l\'avrei già raccontato tre volte, gli dico. Scrive *no*. A vederlo scritto mi pare poco, per tre anni di divisa.'],
            effetti: [{ memoria: 'A Palermo la guerra l\'avevano finita altri.' }] },
          { id: 'sparai', se: { non: { flag: 'c2_colto' } }, etichetta: '«Come no. Sul molo, appena sbarcati.»',
            testo: ['Col fumo negli occhi, gli dico, e il pezzo che scottava. Ne vidi cadere uno. Mi viene bene, il fumo quasi lo sento.', 'Il signore mi lascia finire. Poi prende la matita rossa. «Palermo tornò al re il 15 maggio», dice. «Lei è sbarcato il 24 giugno. L\'ha detto adesso.»'],
            effetti: [{ flag: 'c2_colto' }, { qualita: ['ombra', 1] }, { archivio: 'c2_arch_pieghe' }, { memoria: 'La battaglia di Palermo. Mancavo solo io.' }] }
        ],
        prossimo: 'c2_pozzo'
      },

      c2_pozzo: {
        tipo: 'ordine_ricevuto', da: 'c2_sergente', luogo: 'Palermo', anno: 'estate 1849', titolo: 'Il pozzo',
        immagine: vignetta('c2_pozzo'),
        testo: [
          'La gente vedeva la divisa. Quando passavamo noi, per strada smettevano di parlare.',
          'Mi misero di guardia a un magazzino. Nel cortile c\'era un pozzo. Fuori dal cancello una vecchia aspettava con la brocca che il sergente Amitrano se ne andasse: l\'acqua l\'aveva sempre presa lì.'
        ],
        ordine: 'Di qua non passa nessuno. E nessuno vuol dire nessuno, manco la Madonna.',
        esecuzioni: [
          { id: 'fermo', fatto: 'obbedito', etichetta: 'Non la faccio passare',
            testo: ['Mi misi in mezzo al cancello. Lei guardò me, guardò il pozzo, che stava a dieci passi, e se ne andò con la brocca vuota. Tornò il giorno dopo, e quello dopo ancora. Io le guardavo sopra la testa, come ci avevano insegnato.'],
            effetti: [{ tratto: 'soldato' }, { memoria: 'La vecchia con la brocca vuota, e io in mezzo al cancello.' }] },
          { id: 'brocca', fatto: 'a_modo_tuo', etichetta: 'Le riempio io la brocca',
            testo: ['Nessuno doveva passare, e nessuno passò. La brocca me la feci dare dal cancello, la riempii e gliela ridiedi piena. Non mi ringraziò. Il giorno dopo di brocche ne trovai tre.'],
            effetti: [{ qualita: ['testa', 1] }, { memoria: 'Al cancello di Palermo passavano solo le brocche.' }] },
          { id: 'passa', fatto: 'disobbedito', etichetta: 'La lascio entrare',
            testo: ['Entrò, si tirò su l\'acqua da sola e ci mise tutto il tempo che le serviva. Uscendo mi guardò i piedi. «Belle scarpe», disse. Paura di me non ne aveva.'],
            effetti: [{ qualita: ['paura', -1] }, { memoria: '«Belle scarpe», disse la vecchia del pozzo.' }] }
        ],
        rapporto: {
          domanda: 'Allora? Chi è passato?',
          risposte: [
            { id: 'nessuno_vero', detto: 'verita', se: { fatto: ['c2_pozzo', 'obbedito'] }, etichetta: '«Nessuno, sergente.»',
              testo: ['Andò a toccare la corda del secchio. Era asciutta. «Bravo», disse. Mi fece piacere, e mi diede fastidio che mi facesse piacere.'],
              effetti: [{ legame: ['c2_sergente', 2] }] },
            { id: 'vecchia_vero', detto: 'verita', se: { fatto: ['c2_pozzo', 'obbedito'] }, etichetta: '«Nessuno. Ma c\'è una vecchia che vuole l\'acqua.»',
              testo: ['«E quante volte è venuta?» Tre, dissi. Si grattò la testa sotto il berretto. «Se il capitano non c\'è, gliela riempi», disse, e poi mi gridò di stare dritto. La vecchia però non tornò più.'],
              effetti: [{ legame: ['c2_sergente', 1] }] },
            { id: 'brocca_vero', detto: 'verita', se: { fatto: ['c2_pozzo', 'a_modo_tuo'] }, etichetta: '«Nessuno. Solo una brocca.»',
              testo: ['«Una brocca da sola?» «L\'ho riempita io.» Mi diede due giorni senza uscire, e poi andò a raccontarla agli altri sergenti. Li sentivo ridere dal cortile.'],
              effetti: [{ legame: ['c2_sergente', 1] }] },
            { id: 'brocca_mezza', detto: 'mezza', se: { fatto: ['c2_pozzo', 'a_modo_tuo'] }, etichetta: '«Nessuno, sergente.»',
              testo: ['Andò a toccare la corda del secchio. Era bagnata. «Hai bevuto?» «Faceva caldo.» Mi guardò un pezzo. Se la fece bastare.'],
              effetti: [{ legame: ['c2_sergente', -1] }] },
            { id: 'passa_vero', detto: 'verita', se: { fatto: ['c2_pozzo', 'disobbedito'] }, etichetta: '«Una vecchia. Per l\'acqua.»',
              testo: ['«E tu che ci stai a fare, il portinaio?» Feci tre notti di guardia di fila. Da allora, quando diceva *nessuno*, si girava verso di me.'],
              effetti: [{ legame: ['c2_sergente', -1] }] },
            { id: 'passa_bugia', detto: 'bugia', se: { fatto: ['c2_pozzo', 'disobbedito'] }, etichetta: '«Nessuno, sergente.»',
              testo: [
                { se: { tratto: 'mentire' }, testo: 'Lo dissi corto, con gli occhi fermi, come avevo imparato da ragazzo. Se ne andò contento.' },
                { se: { non: { tratto: 'mentire' } }, testo: 'Dal pozzo al cancello c\'era una striscia d\'acqua per terra. La guardammo tutti e due. «Nessuno», ripeté lui. Quella notte la guardia la feci io, e pure la notte dopo.' }
              ],
              effetti: [{ memoria: '«Nessuno», dissi, con l\'acqua per terra.' }] }
          ]
        },
        prossimo: 'c2_due_file'
      },

      c2_due_file: {
        tipo: 'narrazione', luogo: 'Palermo, il cortile della caserma', anno: 'inverno 1849–1850', titolo: 'Due file',
        effetti: [{ memoria: 'Le due file nel cortile, con una verga per uno.' }],
        testo: [
          'Quell\'inverno vidi per la prima volta le bacchette. Uno della terza compagnia aveva venduto la coperta per comprarsi da mangiare.',
          'Ci misero su due file, una di fronte all\'altra, con una verga per uno. Quello doveva passare in mezzo, piano, e noi dovevamo colpirlo sulla schiena. Quando arrivò da me gliela diedi. Né forte né piano, come quello che stava prima di me.',
          'Il signore tiene la penna per aria. «E quello prima come faceva?» Non lo so. Forse guardava quello prima di lui.'
        ],
        prossimo: 'c2_carte_soldato'
      },

      c2_carte_soldato: {
        tipo: 'carte', titolo: 'Che soldato era', immagine: vignetta('carte'),
        intro: ['«Ottimo soldato», legge il signore. «Questo lo dice lei.» E chi lo deve dire, gli rispondo.'],
        voci: [
          { chi: 'Carmine Crocco', fonte: 'Autobiografia, a cura di E. Massa, 1903', tono: 'indulgente', etichetta: 'controverso',
            testo: ['Scrive: «Il servizio militare mi era simpatico, e non mi pareva pesante». Si dice «ottimo soldato di rara condotta, come risulta dai ruoli matricolari», cioè dai registri dell\'esercito.'] },
          { chi: 'Carmine Crocco, due capitoli dopo', fonte: 'Autobiografia, 1903, cap. IV', tono: 'accusatorio', etichetta: 'controverso',
            testo: ['Delle caserme dei Borbone, qui, scrive: «Ho visto quante infamie si commettevano, e la frusta, il bastone e le fucilazioni sommarie». E che i soldati, del re, pensavano: «Questo regno è tuo e de\' tuoi sbirri, difendili da te».'] },
          { chi: 'Chi ha preparato questo gioco', fonte: 'Ricerca sulle fonti disponibili in rete, 2026', tono: 'neutro', etichetta: 'controverso',
            testo: ['Non ha trovato nessuno che quei registri li abbia aperti. Che sia diventato caporale, però, lo dice anche una sentenza.'] },
          { chi: 'Carmine Pinto, storico', fonte: 'Il brigante e il generale, 2022, cap. 1', tono: 'accusatorio', etichetta: 'documentato',
            testo: ['Crocco si vantò di aver partecipato alla repressione della rivolta in Sicilia. Al processo fu smentito.'] },
          { chi: 'Luigi Settembrini, nemico dei Borbone', fonte: 'Protesta del popolo delle Due Sicilie, 1847, cap. XI', tono: 'accusatorio', etichetta: 'controverso',
            testo: ['Racconta che a Napoli, ogni anno, portavano i soldati in chiesa a fare gli esercizi spirituali. Il gesuita predicava una cosa sola: essere fedeli al re, e che il giuramento è santo.'] },
          { chi: 'Questa partita', tono: 'neutro', etichetta: 'inventato',
            testo: [
              { se: { scelto: ['c2_palermo', 'no'] }, testo: 'Crocco a Palermo non sparò, e lo disse.' },
              { se: { scelto: ['c2_palermo', 'sparai'] }, testo: 'A Palermo Crocco sparò a una guerra finita da sei settimane.' },
              { se: { fatto: ['c2_pozzo', 'obbedito'] }, testo: 'Al cancello fece quello che gli avevano detto, e una vecchia se ne andò con la brocca vuota.' },
              { se: { fatto: ['c2_pozzo', 'a_modo_tuo'] }, testo: 'Al cancello non fece passare nessuno. Le brocche sì.' },
              { se: { fatto: ['c2_pozzo', 'disobbedito'] }, testo: 'Era di guardia a un cancello, e lo aprì.' }
            ] }
        ],
        sblocca: ['c2_arch_caserma', 'c2_arch_palermo', 'c2_arch_bacchette'], prossimo: 'c2_mappa'
      },

      // ---------------------------------------- c2_ep_madre, «Quattro righe»
      c2_madre: {
        tipo: 'scelta', luogo: 'Palermo, la caserma', anno: '1851', titolo: 'Quattro righe',
        effetti: [{ archivio: 'arch_madre' }],
        testo: [
          'Nel 1851, che stavo ancora a Palermo, morì mia madre. Era ad Aversa, nel manicomio, ormai da un pezzo. Me lo fece scrivere mio padre: quattro righe, e in fondo la croce, perché lui non sapeva firmare.',
          { se: { detto: ['lettera', 'bugia'] }, testo: 'Da ragazzo, di una lettera, le avevo detto quello che voleva sentire. Questa non c\'era nessuno a cui leggerla.' },
          'Il signore cerca una data nelle sue carte e non la trova. «E lei che cosa fece?», chiede.'
        ],
        opzioni: [
          { id: 'cannoni', etichetta: '«Pulii i cannoni.»',
            testo: ['Quel giorno toccava quello. Li pulii, uno per uno, e ci misi più del solito. A chi mi chiese del foglio dissi che erano saluti da casa.', '«Vuole fermarsi un momento?», dice il signore. No. Però per un poco non scrive.'],
            effetti: [{ qualita: ['cuore', 1] }, { memoria: 'Quattro righe da Rionero, e i cannoni da pulire.' }] },
          { id: 'andai', se: { non: { flag: 'c2_colto' } }, etichetta: '«Andai da lei. Arrivai in tempo.»',
            testo: ['C\'era un corridoio lungo, con le finestre alte. Stava seduta in fondo. Mi riconobbe da lontano, dal passo, e mi chiamò per nome.', '«Da Palermo?», dice il signore. «C\'è il mare in mezzo. Chi gliela diede, la licenza?» Non me lo ricordo. Nel libro non c\'è, dice. Il segno rosso lo fa piccolo.'],
            effetti: [{ flag: 'c2_colto' }, { qualita: ['ombra', 1] }, { archivio: 'c2_arch_pieghe' }, { memoria: 'Aversa, un corridoio. Mi chiamò per nome. Così l\'ho raccontato.' }] },
          { id: 'avanti', etichetta: '«Scrivete che a dicembre ci imbarcarono.»',
            testo: ['Lo scrive. Sopra ci lascia mezza pagina bianca, e la numera lo stesso.'],
            effetti: [{ qualita: ['cuore', -1] }, { memoria: 'Mezza pagina bianca, numerata.' }] }
        ],
        prossimo: 'c2_mappa'
      },

      // ------------------------------------------- c2_ep_lettere, «Lettere»
      c2_lettere: {
        tipo: 'scelta', luogo: 'Palermo, la camerata', anno: '1849', titolo: 'La fidanzata',
        testo: [
          'I primi mesi la sera piangevo, con la faccia al muro, piano per non farmi sentire. Poi mi abituai. Ero cresciuto sotto i fattori di Puglia, e il sergente non era peggio.',
          'Avevo imparato a scrivere da ragazzo, e a chi non sapeva scrivevo le lettere. Aspettavo posta anch\'io: a Rionero avevo la fidanzata. Arrivò una lettera da casa, e diceva che si era sposata con un altro.',
          'La stavo ancora leggendo quando quel tale me la sfilò da dietro. Salì su uno sgabello e la lesse a tutta la camerata, con la voce da donna. «Povero Crocco! Manco il tempo di levarsi il cappello!»'
        ],
        opzioni: [
          { id: 'sgabello', etichetta: 'Gli tiro via lo sgabello',
            testo: ['Venne giù lungo lungo. Ci volle mezza camerata per dividerci. A me diedero una settimana senza uscire. A lui rimase il naso storto, e ogni volta che si guardava in uno specchio si ricordava di me.'],
            effetti: [{ legame: ['c2_tale', -3] }, { qualita: ['paura', 1] }, { memoria: 'Lo sgabello, e il naso di quel tale.' }] },
          { id: 'rido', etichetta: 'Rido con gli altri',
            testo: ['Risi più forte di loro. Quando scese gli chiesi indietro il foglio, per favore, e lui me lo ridiede con un inchino. Da quella sera la posta mia la leggeva prima lui. Tobia non aveva riso. «Io non l\'ho capita», mi disse dopo.'],
            effetti: [{ qualita: ['paura', -1] }, { memoria: 'Quel tale leggeva la mia lettera, e io ridevo con gli altri.' }] },
          { id: 'finisci', etichetta: '«Leggila tutta. C\'è un\'altra riga.»',
            testo: ['Restai seduto, e lo guardai. L\'altra riga diceva che mio padre aveva venduto due pecore per farmi avere dei soldi, e che stessi attento al freddo. La lesse con la voce sua. In camerata non fiatava più nessuno. Scese, e il foglio me lo portò in mano.'],
            effetti: [{ legame: ['c2_tale', 1] }, { qualita: ['paura', 1] }, { memoria: 'L\'ultima riga la lesse con la voce sua.' }] }
        ],
        prossimo: 'c2_firma'
      },

      c2_firma: {
        tipo: 'scelta', luogo: 'Palermo, la camerata', anno: '1850', titolo: 'Il nome di Tobia',
        effetti: [{ archivio: 'c2_arch_fidanzata' }],
        testo: [
          'Tobia la sera mi dettava per la madre. Le raccontava che cosa aveva mangiato, e siccome mangiavamo sempre la stessa cosa le lettere erano tutte uguali. In fondo ci metteva la croce.',
          'Una volta mi chiese quanto ci voleva a imparare. Gli bastava il nome. Voleva che la madre lo vedesse scritto da lui, anche se non lo sapeva leggere.',
          'Vicino alla stufa c\'era del carbone, e il muro della camerata era bianco.',
          { se: { tratto: 'leggere' }, testo: 'Lo zio Martino con me aveva cominciato così, sul muro della stalla.' }
        ],
        opzioni: [
          { id: 'tutto', etichetta: 'Gli insegno a leggere',
            testo: ['Ci volle un inverno. Dopo il nome andai avanti con le parole che mi dettava sempre: *madre*, *pane*, *bene*. Le cercava dappertutto, pure sui sacchi della farina. Si misero a guardare anche due reclute, da dietro, facendo finta di niente.'],
            effetti: [{ flag: 'c2_tobia_legge' }, { qualita: ['banda', 1] }, { memoria: 'Tobia che cercava le parole sui sacchi della farina.' }] },
          { id: 'no', etichetta: '«E a che ti serve? Ci sono io.»',
            testo: [
              'Ci pensò. «È vero», disse, e mise la croce.',
              'A me in cambio delle lettere toccava un pezzo del pane suo, ogni sera. Gli altri lo vedevano. Questo al signore non lo dico. Poi glielo dico, e lui lo scrive.'
            ],
            effetti: [{ qualita: ['banda', -1] }, { memoria: 'Le lettere di Tobia, per un pezzo di pane.' }] }
        ],
        prossimo: [{ se: { episodio: 'c2_ep_bastone' }, vai: 'c2_dettatura' }, { vai: 'c2_mappa' }]
      },

      // Si apre solo se sono stati raccontati sia le lettere sia il bastone, in qualunque ordine.
      c2_dettatura: {
        tipo: 'ordine_ricevuto', da: 'c2_tobia', luogo: 'Gaeta, la camerata', anno: 'inverno 1852', titolo: 'Cara madre',
        testo: [
          'A Gaeta, due sere dopo il bastone, Tobia si venne a sedere sul mio letto col foglio in mano, come sempre.',
          { se: { flag: 'c2_ha_bastonato' }, testo: 'Si sedette di lato, perché dritto non ci riusciva. In camerata a saper scrivere c\'ero solo io. Se ce n\'era un altro andava da quello.' },
          { se: { tutti: [{ fatto: ['c2_bastone', 'a_modo_tuo'] }, { detto: ['c2_bastone', 'bugia'] }] }, testo: 'Aveva ancora la voce rauca, da quanto aveva gridato.' },
          { se: { uno: [{ fatto: ['c2_bastone', 'disobbedito'] }, { tutti: [{ fatto: ['c2_bastone', 'a_modo_tuo'] }, { detto: ['c2_bastone', 'verita'] }] }] }, testo: 'Ci sedemmo di lato tutti e due, perché dritti non ci riuscivamo.' }
        ],
        ordine: 'Scrivi che sto bene. Che il caporale mi tratta bene. Basta, non ci mettere altro.',
        esecuzioni: [
          { id: 'dettato', fatto: 'obbedito', etichetta: 'Scrivo quello che dice',
            testo: ['*Cara madre, io sto bene. Il caporale mi tratta bene.* L\'ultima riga la scrissi più piccola delle altre. Non lo feci apposta.'] },
          { id: 'soldi', fatto: 'a_modo_tuo', etichetta: 'Lo scrivo, e ci aggiungo dei soldi miei',
            testo: ['Scrissi quello che voleva lui. Sotto ci misi: *qua dentro trovate qualche cosa per voi*. Era poco, quello che avevo da parte.'],
            effetti: [{ legame: ['c2_tobia', 1] }] },
          { id: 'vero', fatto: 'disobbedito', etichetta: 'Scrivo un\'altra cosa',
            testo: [
              'Lui diceva *sto bene*, e io scrivevo: *Cara madre, qua bastonano la gente per un pezzo di legno.* La madre sua nemmeno la conoscevo.',
              { se: { flag: 'c2_ha_bastonato' }, testo: 'Chi lo teneva in mano, il bastone, non ce lo misi.' }
            ] }
        ],
        rapporto: {
          domanda: 'E adesso rileggimela.',
          risposte: [
            { id: 'letta', detto: 'verita', se: { fatto: ['c2_dettatura', 'obbedito'] }, etichetta: '«Cara madre, io sto bene…»',
              testo: ['Muoveva le labbra insieme a me. Alla riga del caporale disse «ecco», e si riprese il foglio per firmarlo.'],
              effetti: [{ memoria: '«Il caporale mi tratta bene.» «Ecco», disse Tobia.' }] },
            { id: 'letta_mezza', detto: 'mezza', se: { fatto: ['c2_dettatura', 'obbedito'] }, etichetta: '«Cara madre, io sto bene. E basta.»',
              testo: ['La riga del caporale non gliela lessi. «E il caporale?», disse lui. C\'è, c\'è, gli dissi. «Ah», fece. «Perché ci tengo.» Se lo diceva per me o per la madre non l\'ho capito.'],
              effetti: [{ legame: ['c2_tobia', -1] }] },
            { id: 'soldi_vero', detto: 'verita', se: { fatto: ['c2_dettatura', 'a_modo_tuo'] }, etichetta: '«…e qua dentro trovate qualche cosa per voi.»',
              testo: ['Non li voleva. Me li rimise in mano, e io a lui, tre o quattro volte. Alla fine li prese. «Però lo scrivi, che sono tuoi», disse. Lo scrissi.'],
              effetti: [{ memoria: 'Qualche soldo mio nella lettera di Tobia.' }] },
            { id: 'soldi_bugia', detto: 'bugia', se: { fatto: ['c2_dettatura', 'a_modo_tuo'] }, etichetta: '«…mi tratta bene. E basta.»',
              testo: ['L\'ultima riga la saltai. Un mese dopo la madre fece rispondere dal parroco, e ringraziava dei soldi. Tobia non mi chiese niente. Mi guardò tutta la sera.'],
              effetti: [{ memoria: 'Ho messo dei soldi nella lettera di Tobia, e non gliel\'ho detto.' }] },
            { id: 'vero_vero', detto: 'verita', se: { fatto: ['c2_dettatura', 'disobbedito'] }, etichetta: '«Cara madre, qua bastonano la gente…»',
              testo: ['Si spaventò. «Levala», disse. «Quella poi non dorme.» La strappai e ne feci un\'altra, come la voleva lui: sto bene, mi trattano bene.'],
              effetti: [{ legame: ['c2_tobia', 1] }] },
            { id: 'vero_bugia', detto: 'bugia', se: { tutti: [{ fatto: ['c2_dettatura', 'disobbedito'] }, { non: { flag: 'c2_tobia_legge' } }] }, etichetta: '«Cara madre, io sto bene…»',
              testo: [
                'Gli lessi una lettera che non c\'era. Lui ascoltò contento e firmò sotto quell\'altra.',
                { se: { detto: ['lettera', 'bugia'] }, testo: 'Mi ricordai di mia madre, di quando le avevo detto che nella lettera c\'era scritto *presto*. Avevo usato la stessa voce.' }
              ],
              effetti: [{ flag: 'c2_lettera_falsa' }, { memoria: 'Tobia firmò una lettera che non aveva dettato.' }] },
            { id: 'vero_scoperto', detto: 'bugia', se: { tutti: [{ fatto: ['c2_dettatura', 'disobbedito'] }, { flag: 'c2_tobia_legge' }] }, etichetta: '«Cara madre, io sto bene…»',
              testo: ['Mi venne dietro col dito, riga per riga. *Bene* gliel\'avevo insegnato io, e lo cercava, e là sopra *bene* non c\'era. Non disse niente. Piegò il foglio e se lo mise in tasca senza firmarlo.'],
              effetti: [{ legame: ['c2_tobia', -2] }, { memoria: 'Tobia cercava la parola «bene», e nella lettera non c\'era.' }] }
          ]
        },
        prossimo: 'c2_mappa'
      },

      // ---------------------------------------- c2_ep_cannone, «Il cannone»
      c2_gaeta: {
        tipo: 'narrazione', luogo: 'Gaeta', anno: 'dicembre 1851', titolo: 'Caporale',
        immagine: vignetta('c2_gaeta'),
        effetti: [{ archivio: 'c2_arch_gaeta' }],
        testo: [
          'Partimmo da Palermo il 16 dicembre del 1851 e il 18 eravamo a Gaeta. È una fortezza sul mare, mura sopra mura. Mi ci trovai meglio. Da lì a casa mia, volendo, ci si arrivava a piedi.',
          'Ormai ero caporale. Io guardavo chi si alzava per ultimo, chi vendeva il pane, chi la notte non dormiva. Così quando mi serviva qualcosa sapevo a chi chiederla.',
          '«Quando l\'hanno promossa?», chiede il signore. Non me lo ricordo. «Delle scarpe si ricorda anche i chiodi.» Le scarpe le avevo ai piedi, gli dico.',
          { se: { fatto: ['cappello', 'obbedito'] }, testo: 'Una cosa me la ricordo. Con la divisa addosso la gente mi faceva passare. A Rionero, una domenica, mi ero levato il cappello quattro volte.' },
          { se: { uno: [{ fatto: ['cappello', 'a_modo_tuo'] }, { fatto: ['cappello', 'disobbedito'] }] }, testo: 'Una cosa me la ricordo. Con la divisa addosso la gente mi faceva passare. A Rionero per un cappello avevo rischiato i guai.' }
        ],
        prossimo: 'c2_cannone'
      },

      c2_cannone: {
        tipo: 'ordine_dato', luogo: 'Gaeta, la rampa', anno: 'inverno 1852', titolo: 'Il cannone',
        immagine: vignetta('c2_cannone'),
        testo: [
          'Il primo ordine serio lo diedi sotto la pioggia. C\'era da portare un cannone in cima a una rampa, e i muli non c\'erano.',
          'Lo tiri su un pezzo, ti fermi a prendere fiato, e in quel momento uno deve infilare una zeppa di legno dietro la ruota, sennò torna giù. Alla corda c\'erano già quattro reclute. Il resto toccava a noi tre.',
          'Tobia era leggero, spingere non spingeva niente. Però quello che gli dicevi lo faceva, preciso, né una cosa di più né una di meno. Quel tale aveva la forza di due uomini, e appena mi voltavo si metteva a chiacchierare.',
          { se: PAURA_ALTA, testo: 'Con me, però, da un pezzo chiacchierava meno. Mi guardava le mani.' },
          { se: BANDA_BASSA, testo: 'Le reclute tenevano la corda molle. Guardavano il sergente, non me.' },
          'Il sergente Amitrano stava sotto la tettoia, all\'asciutto. «È roba tua, caporale», disse.'
        ],
        persone: ['c2_tobia', 'c2_tale', 'io'],
        compiti: [
          { id: 'zeppa', etichetta: 'mettere la zeppa', frase: 'metti la zeppa dietro la ruota', frase_io: 'metto la zeppa dietro la ruota', unico: true },
          { id: 'ruota', etichetta: 'spingere la ruota', frase: 'spingi la ruota', frase_io: 'spingo la ruota' },
          { id: 'corda', etichetta: 'tirare la corda', frase: 'tiri la corda', frase_io: 'tiro la corda' },
          { id: 'voce', etichetta: 'dare il tempo', frase: 'dai il tempo', frase_io: 'sto davanti e do il tempo', solo: ['io'], unico: true }
        ],
        modi: [
          { id: 'segnale', etichetta: 'solo al mio segnale', frase: 'e ti muovi solo quando lo dico io' }
        ],
        obbligatori: ['zeppa'],
        repliche: {
          c2_tobia: {
            zeppa: '«Tutte le volte che si ferma?» Tutte le volte. Prende la zeppa con due mani.',
            ruota: '«Sì, caporale.» Ci si appoggia con la spalla. La ruota nemmeno se ne accorge.',
            corda: 'Si mette in fondo, dietro alle reclute, e prende la corda come se fosse calda.'
          },
          c2_tale: {
            zeppa: 'Soppesa la zeppa con una mano. «Comodo», dice.',
            ruota: '«E chi se no?», dice, e si sputa sulle mani.',
            corda: '«Come un mulo.» Come un mulo, gli dico.'
          }
        },
        esiti: [
          // quel tale alla zeppa, ma ha paura di Carmine
          { se: { tutti: [{ assegna: { c2_tale: 'zeppa' } }, PAURA_ALTA] },
            testo: [
              'Lui la zeppa non la perse mai di vista. A ogni fermata la metteva, e poi guardava me, per vedere se andava bene. Non aprì bocca per tutta la rampa.',
              'Io in tutta la vita uno così non l\'avevo ancora visto: grande e grosso, con la paura di sbagliare un pezzo di legno. Mi piacque. Al signore lo dico, e lui sottolinea.',
              'Il cannone arrivò su. Bravo non glielo dissi. La sera, vicino al fuoco, si spostò per farmi posto e poi andò a sedersi lontano.'
            ],
            effetti: [{ tratto: 'comandare' }, { legame: ['c2_tale', -2] }, { memoria: 'Quel tale con la zeppa in mano, che guardava se ero contento.' }] },
          // quel tale alla zeppa, Tobia alla ruota
          { se: { assegna: { c2_tale: 'zeppa', c2_tobia: 'ruota' } },
            testo: [
              'A metà rampa ci fermammo a prendere fiato. Quel tale stava raccontando una cosa a quelli della corda, e la zeppa ce l\'aveva in mano.',
              'Il cannone tornò indietro di due palmi. Tobia era attaccato alla ruota, e il piede non lo levò in tempo.',
              'Il piede non si ruppe, ma da quella volta Tobia zoppicò. Il sergente chiese chi li aveva messi così, a quei due. Li avevo messi io.'
            ],
            effetti: [{ flag: 'c2_piede' }, { legame: ['c2_tobia', -2] }, { legame: ['c2_sergente', -1] }, { qualita: ['banda', -1] }, { memoria: 'Il piede di Tobia sotto la ruota. Ce l\'avevo messo io, alla ruota.' }] },
          // quel tale alla zeppa, Tobia alla corda
          { se: { assegna: { c2_tale: 'zeppa' } },
            testo: [
              'Alla prima fermata la mise. Alla seconda la mise tardi. Alla terza si era girato a dire una cosa a Tobia, e il cannone se ne andò.',
              { se: { assegna: { io: 'voce' } }, testo: 'Io gridavo «ferma!», davanti a tutti, con le braccia aperte. Lo gridavo al cannone.' },
              { se: { non: { assegna: { io: 'voce' } } }, testo: 'Sentii la corda che mi scappava e gridai di mollare. Per fortuna mollarono.' },
              'Scese tutta la rampa da solo e finì contro il muro del cortile. Sotto non c\'era nessuno, e la bravura non c\'entrava. Quella notte la passai in piedi vicino al cannone, per ordine del sergente. Dovevo controllare che non scappasse un\'altra volta.'
            ],
            effetti: [{ legame: ['c2_sergente', -2] }, { qualita: ['banda', -1] }, { memoria: 'Il cannone che scende da solo, e io che gli grido di fermarsi.' }] },
          // Tobia alla zeppa, che aspetta una voce che non arriva
          { se: { tutti: [{ assegna: { c2_tobia: 'zeppa' } }, { modo: { c2_tobia: 'segnale' } }, { non: { assegna: { io: 'voce' } } }] },
            testo: [
              'Io stavo in mezzo agli altri, con la faccia contro il ferro, e di fiato per parlare non ne avevo.',
              'Alla seconda fermata sentii il cannone che tornava giù. Mi voltai. Tobia era al posto suo, con la zeppa pronta in mano, e mi guardava. Aspettava.',
              '«Metti!», gridai. La ruota si fermò a un dito dai piedi di quel tale. «Avevi detto solo quando lo dici tu», mi spiegò Tobia la sera. Ci aveva pensato tutto il giorno.'
            ],
            effetti: [{ qualita: ['testa', -1] }, { memoria: 'Tobia con la zeppa in mano, che aspettava che parlassi.' }] },
          // Tobia alla zeppa, Carmine dà il tempo
          { se: { assegna: { c2_tobia: 'zeppa', io: 'voce' } },
            testo: [
              'Mi misi davanti, dove mi vedevano tutti, e non toccai niente. «Forza», e tiravano. «Ferma», e Tobia era già giù con la zeppa.',
              { se: BANDA_BASSA, testo: 'Le prime due volte tirarono per finta. Alla terza guardarono Tobia, che si fidava, e tirarono davvero.' },
              { se: { non: BANDA_BASSA }, testo: 'Le reclute al «forza» partivano tutte insieme, senza guardarsi. Il sergente uscì dalla tettoia per vedere meglio, e si bagnò.' },
              'Venne un capitano che di solito non ci guardava nemmeno, e chiese chi aveva comandato il pezzo. «Il caporale Crocco», disse il sergente Amitrano. Era la prima volta che lo diceva senza gridare.'
            ],
            effetti: [{ tratto: 'soldato' }, { tratto: 'comandare' }, { legame: ['c2_sergente', 2] }, { qualita: ['banda', 1] }, { memoria: '«Forza», e tiravano. «Ferma», e stavano fermi.' }] },
          // Tobia alla zeppa, Carmine in mezzo agli altri
          { se: { assegna: { c2_tobia: 'zeppa' } },
            testo: [
              'Io stavo in mezzo agli altri, col fango alle ginocchia, e si andava quando ce la facevamo tutti.',
              'Tobia la zeppa la mise ogni volta in tempo. Contava le fermate ad alta voce, e a ogni numero sembrava più contento.',
              'Arrivammo su che era buio. Il sergente se n\'era andato da un\'ora, e bravi non ce lo disse nessuno.',
              { se: BANDA_BASSA, testo: 'Quella sera il posto vicino al fuoco me lo tenne Tobia. Le reclute salutarono e basta. Ma prima non salutavano.' },
              { se: { non: BANDA_BASSA }, testo: 'Quella sera, vicino al fuoco, le reclute mi fecero posto senza che lo chiedessi.' }
            ],
            effetti: [{ tratto: 'soldato' }, { legame: ['c2_tale', 1] }, { qualita: ['banda', 1] }, { memoria: 'In cima alla rampa col buio, e il posto vicino al fuoco.' }] },
          // Carmine alla zeppa
          { testo: [
              'La zeppa la tenni io, perché non mi fidavo. Stavo in ginocchio dietro la ruota e vedevo solo fango e piedi. Per sapere chi tirava e chi no dovevo chiederlo.',
              'Alla quarta fermata il cannone si mosse prima di me, e la zeppa mi si chiuse sulla mano. Due dita. Queste, dico al signore, e gliele faccio vedere. Tobia me le fasciò con la pezza che si metteva al collo.',
              'Il cannone arrivò su. «E chi comandava?», chiese il sergente. Non glielo seppe dire nessuno.'
            ],
            effetti: [{ qualita: ['testa', -1] }, { memoria: 'Due dita sotto la zeppa.' }] }
        ],
        prossimo: 'c2_mappa'
      },

      // --------------------------------------------- c2_ep_bastone, «Venti»
      c2_bastone: {
        tipo: 'ordine_ricevuto', da: 'c2_sergente', luogo: 'Gaeta, il cortile', anno: 'inverno 1852', titolo: 'Venti',
        immagine: vignetta('c2_bastone'),
        testo: [
          'A Gaeta, dove ci mandarono nel dicembre del 1851, ero già caporale. La vita militare mi piaceva. Una cosa non la sopportavo: vedere bastonare i compagni, quasi tutti i giorni, per un bottone o per una risposta.',
          'Una mattina mancava una zeppa di legno, di quelle che si mettono sotto il cannone. Qualcuno l\'aveva persa, o l\'aveva bruciata per scaldarsi, e il sergente Amitrano decise che era stato Tobia.',
          { se: { flag: 'c2_piede' }, testo: 'Tobia si fece avanti zoppicando.' },
          'Lo misero in mezzo al cortile, in camicia, e la compagnia intorno. Poi il sergente venne da me e mi diede il bastone.',
          { se: { non: BANDA_BASSA }, testo: 'I compagni guardavano me, non lui. Capii che qualunque cosa facessi, da quelle file non usciva una parola. C\'era una coperta da cavallo stesa ad asciugare.' },
          { se: BANDA_BASSA, testo: 'Guardai i compagni. Ognuno guardava per terra, per conto suo. Se provavo a fare il furbo, prima di sera lo sapeva il sergente.' }
        ],
        ordine: 'Venti. Glieli dai tu, che sei il suo caporale. E forti, che li devo sentire dalla stanza mia.',
        esecuzioni: [
          { id: 'venti', fatto: 'obbedito', etichetta: 'Gliene do venti',
            testo: [
              'Ai primi cinque stette zitto. Poi no. Io contavo a voce alta. Al dodicesimo gli si piegarono le gambe, e due compagni lo tennero su per le braccia.',
              'Si arrivò a venti. Il bastone lo rimisi dov\'era.'
            ],
            effetti: [{ flag: 'c2_ha_bastonato' }, { legame: ['c2_tobia', -5] }, { qualita: ['paura', 1] }, { qualita: ['cuore', -1] }, { memoria: 'Contavo a voce alta. Si arrivò a venti.' }] },
          { id: 'coperta', fatto: 'a_modo_tuo', se: { non: BANDA_BASSA }, etichetta: 'Picchio sulla coperta, e lui grida',
            testo: [
              'Il sergente voleva sentire, e io lo feci sentire. Picchiavo sulla coperta. «Grida», dissi a Tobia, piano.',
              'Non era capace. Gridava prima del colpo, oppure si scordava. Nessuno dei compagni rise. Quel tale contava con le dita, e guardava me.'
            ],
            effetti: [{ legame: ['c2_tobia', 3] }, { qualita: ['banda', 1] }, { qualita: ['testa', 1] }, { memoria: 'Venti colpi a una coperta, e Tobia che gridava fuori tempo.' }] },
          { id: 'no', fatto: 'disobbedito', etichetta: 'Poso il bastone per terra',
            testo: [
              '«No, sergente», dissi, e lo posai piano, che non sembrasse buttato.',
              'Lo raccolse quel tale, senza che nessuno glielo chiedesse. Tobia le prese lo stesso, tutte e venti, e da uno che ci metteva impegno. Dopo toccò a me.'
            ],
            effetti: [{ legame: ['c2_tobia', 2] }, { legame: ['c2_sergente', -2] }, { qualita: ['cuore', 1] }, { memoria: 'Il bastone per terra, e quel tale che lo raccoglie.' }] }
        ],
        rapporto: {
          domanda: 'Caporale Crocco. Ti dispiace?',
          risposte: [
            { id: 'venti_vero', detto: 'verita', se: { fatto: ['c2_bastone', 'obbedito'] }, etichetta: '«Sì, sergente.»',
              testo: ['«Poi passa», disse. Me lo disse quasi con gentilezza. La sera Tobia dormì a pancia sotto. Gli portai l\'acqua. La bevve, e non si voltò a vedere chi era.'] },
            { id: 'venti_bugia', detto: 'bugia', se: { fatto: ['c2_bastone', 'obbedito'] }, etichetta: '«No, sergente.»',
              testo: ['«Lo vedi, che sei un buon caporale?», disse. La porta era aperta e dal cortile sentirono tutti. Sentì pure Tobia.'],
              effetti: [{ legame: ['c2_sergente', 1] }] },
            { id: 'coperta_vero', detto: 'verita', se: { fatto: ['c2_bastone', 'a_modo_tuo'] }, etichetta: '«No, perché non l\'ho toccato.»',
              testo: ['A dirlo fu bello, per il tempo che ci misi a dirlo. Poi Tobia lo richiamarono in cortile e gliele diedero daccapo, vere, e dopo di lui a me. «Non potevi dire sì?», mi chiese la sera.'],
              effetti: [{ legame: ['c2_tobia', -2] }, { legame: ['c2_sergente', -2] }] },
            { id: 'coperta_bugia', detto: 'bugia', se: { fatto: ['c2_bastone', 'a_modo_tuo'] }, etichetta: '«Un poco. Ha gridato assai.»',
              testo: ['«Ho sentito», disse il sergente, e chiuse la porta. Quella sera quel tale si sedette sul mio letto. Voleva un ducato in prestito. Aveva contato anche lui, disse, e gli risultava zero. Il ducato glielo diedi.'],
              effetti: [{ flag: 'c2_ricatto' }, { memoria: 'Un ducato a quel tale, perché stesse zitto.' }] },
            { id: 'no_vero', detto: 'verita', se: { fatto: ['c2_bastone', 'disobbedito'] }, etichetta: '«No, sergente.»',
              testo: ['Avevo la schiena che bruciava e gliel\'avrei detto lo stesso. «Peccato», disse lui. «Potevi fare carriera.» Mi pare che gli dispiacesse davvero.'] },
            { id: 'no_mezza', detto: 'mezza', se: { fatto: ['c2_bastone', 'disobbedito'] }, etichetta: '«Mi dispiace per Tobia.»',
              testo: ['«Tobia ne ha prese venti uguale», disse. «E tu con lui. Che ci avete guadagnato?» Una risposta non gliel\'ho mai portata.'],
              effetti: [{ memoria: 'Venti a Tobia e poi a me. «Che ci avete guadagnato?»' }] }
          ]
        },
        prossimo: [
          { se: { tutti: [{ flag: 'c2_ha_bastonato' }, { non: { flag: 'c2_colto' } }] }, vai: 'c2_chi_teneva' },
          { vai: 'c2_carte_bastone' }
        ]
      },

      c2_chi_teneva: {
        tipo: 'scelta', luogo: 'Portoferraio, il carcere', anno: 'primi anni del Novecento', titolo: 'Chi lo teneva',
        testo: [
          'Il signore rilegge. «*Si arrivò a venti*», dice. «Ma il bastone, chi lo teneva?»',
          'Gliel\'ho appena detto. Me lo chiede un\'altra volta, piano, come si fa quando si vuole dare a uno il tempo di pensarci.'
        ],
        opzioni: [
          { id: 'io', etichetta: '«Io.»',
            testo: ['Lo scrive, e va a capo. Io guardo la finestra.'],
            effetti: [{ qualita: ['cuore', 1] }, { memoria: '«Io», gli ho detto, e lui è andato a capo.' }] },
          { id: 'altro', etichetta: '«Quel tale. Io contavo.»',
            testo: ['Più ci penso e più lo vedo così: il bastone in mano a lui, e io di lato che conto, con la faccia voltata.', 'Il signore torna su di tre righe. «Qui il sergente lo dà a lei», dice. Non cancella niente. Ci passa sotto la matita rossa.'],
            effetti: [{ flag: 'c2_colto' }, { qualita: ['ombra', 1] }, { archivio: 'c2_arch_pieghe' }, { memoria: 'Il bastone lo teneva quel tale. Così l\'ho raccontato.' }] }
        ],
        prossimo: 'c2_carte_bastone'
      },

      c2_carte_bastone: {
        tipo: 'carte', titolo: 'Il bastone', immagine: vignetta('carte'),
        intro: ['Il signore ha trovato la riga nel libro. Ci tiene il dito sopra e mi aspetta.'],
        voci: [
          { chi: 'Carmine Crocco', fonte: 'Autobiografia, 1903', tono: 'indulgente', etichetta: 'controverso',
            testo: ['Scrive: «quello che non potevo soffrire era il vedere quasi tutti i giorni bastonare i compagni». Se ne abbia bastonato qualcuno lui non lo dice.'] },
          { chi: 'La legge militare', fonte: 'Statuto penale militare per lo Regno delle Due Sicilie, 1819', tono: 'neutro', etichetta: 'documentato',
            testo: ['Le bacchette si contano a giri, tra cento o duecento uomini: cinque giri per chi si addormenta di sentinella, dieci o quindici per le colpe più gravi. Devono smettere se il condannato rischia la vita. Secondo la legge, «questa pena non arreca infamia».'] },
          { chi: 'Gerardo Santanello, avvocato di Crocco', fonte: 'Processo del 1872, da E. Cinnella (cap. III) e C. Pinto (cap. 1)', tono: 'indulgente', etichetta: 'controverso',
            testo: ['L\'artigliere Pasquale Crimoli ebbe cinque giri di bacchette. Secondo l\'avvocato fu per questo che alcuni soldati, e Crocco con loro, decisero di scappare.'] },
          { chi: 'Questa partita', tono: 'neutro', etichetta: 'inventato',
            testo: [
              { se: { fatto: ['c2_bastone', 'obbedito'] }, testo: 'Tobia fu bastonato per una zeppa di legno. Il bastone lo teneva Crocco.' },
              { se: { scelto: ['c2_chi_teneva', 'altro'] }, testo: 'Cinquant\'anni dopo, in cella, lo teneva un altro.' },
              { se: { tutti: [{ fatto: ['c2_bastone', 'a_modo_tuo'] }, { detto: ['c2_bastone', 'bugia'] }] }, testo: 'Per una zeppa di legno fu bastonata una coperta.' },
              { se: { tutti: [{ fatto: ['c2_bastone', 'a_modo_tuo'] }, { detto: ['c2_bastone', 'verita'] }] }, testo: 'Per una zeppa di legno fu bastonata una coperta, e poi, perché il caporale disse la verità, anche Tobia.' },
              { se: { fatto: ['c2_bastone', 'disobbedito'] }, testo: 'Tobia fu bastonato per una zeppa di legno. Crocco si rifiutò, e il bastone passò a un altro.' }
            ] }
        ],
        sblocca: ['c2_arch_bacchette'],
        prossimo: [{ se: { episodio: 'c2_ep_lettere' }, vai: 'c2_dettatura' }, { vai: 'c2_mappa' }]
      },

      // ------------------------------------------ c2_ep_quale, «Quale dico»
      c2_quale: {
        tipo: 'scelta', luogo: 'Portoferraio, il carcere', anno: 'primi anni del Novecento', titolo: 'Quale',
        immagine: vignetta('portoferraio'),
        testo: [
          'Il signore si riprende i quattro fogli e li rimette in fila davanti a me. «Fin qua era un soldato come gli altri», dice. «Pochi mesi dopo è un disertore. Adesso me lo racconta, il perché?»',
          'Le ho raccontate tutte, negli anni, e a forza di raccontarle me le ricordo tutte. In una sono un fratello. In un\'altra sono uno che dà del tu al re. Nell\'ultima sono uno che se ne va di notte perché ha paura del bastone, e quella non me l\'ha mai chiesta nessuno.',
          'Un foglio ha l\'angolo consumato, a forza di girarlo: è quello di mia sorella. Lui si aspetta quello.',
          { se: { flag: 'c2_colto' }, testo: 'La matita rossa la tiene già in mano.' },
          'Chiedo l\'acqua. La guardia ci mette un poco, e intanto ci penso. Quella che dico oggi resta.'
        ],
        opzioni: [
          { id: 'onore', etichetta: '«Fu per mia sorella. Per l\'onore.»',
            testo: ['È quella che ho scritto nel libro. Lui prende subito il foglio con l\'angolo consumato e si mette comodo. Quella parola, *onore*, l\'ha già scritta prima che io finissi di dirla. Gli altri fogli li gira.'],
            effetti: [{ flag: 'c2_versione_onore' }, { qualita: ['ombra', 1] }, { memoria: 'Al signore ho detto: per mia sorella.' }], prossimo: 'c2_lettera' },
          { id: 'gendarmi', etichetta: '«Fu per i miei fratelli piccoli. E per colpa del re.»',
            testo: ['Questa la raccontai a uno che venne prima di lui, con le domande già scritte. Nel libro non c\'è. Quando sentono che c\'è un re si svegliano tutti: lui intinge la penna due volte. «E sua sorella?», chiede. Oggi no, gli dico. Oggi i fratelli.'],
            effetti: [{ flag: 'c2_versione_gendarmi' }, { qualita: ['ombra', 2] }, { memoria: 'Al signore ho detto: per colpa del re.' }], prossimo: 'c2_supplica' },
          { id: 'furti', etichetta: '«Me ne andai e basta. Non morì nessuno.»',
            testo: ['Lui aveva già cominciato a scrivere, e si ferma. «Nessuno?» Nessuno. A quelli col quaderno ho sempre raccontato qualche morto in più. È la prima volta che ne levo, e vedo che non gli torna.'],
            effetti: [{ flag: 'c2_versione_furti' }, { memoria: 'Al signore ho detto: non morì nessuno.' }], prossimo: 'c2_fazzoletto' }
        ],
        prossimo: 'c2_lettera'
      },

      // versione dell'onore: la lettera
      c2_lettera: {
        tipo: 'narrazione', luogo: 'Gaeta, la camerata', anno: 'estate 1852', titolo: 'La lettera da Rionero',
        testo: [
          { se: { flag: 'promessa' }, testo: 'A Rosina, il giorno che partii, avevo detto: se qualcuno ti manca di rispetto mi scrivi, e io vengo. In tre anni non aveva mai scritto. La lettera arrivò quell\'estate.' },
          { se: { non: { flag: 'promessa' } }, testo: 'La lettera arrivò da Rionero, quell\'estate. Parlava di mia sorella Rosina.' },
          'Rosina aveva diciotto anni e lavorava quattordici ore al giorno. In paese c\'era un signorotto, don Peppino C., che l\'aveva vista e la voleva. Le mandò una mezzana, certa Rosa, a dirle quanto pagava.',
          'Rosina prese il rasoio e le segnò la faccia. Nessuno l\'aveva toccata: questo scrivetelo chiaro, che poi la gente racconta.',
          'Il foglio diceva anche che don Peppino, in paese, camminava come prima, e la gente lo salutava. Me lo misi nella scarpa. A ogni passo lo sentivo.'
        ],
        effetti: [{ memoria: 'La lettera di Rosina piegata nella scarpa.' }],
        prossimo: 'c2_mappa'
      },

      // versione dei gendarmi: il re
      c2_supplica: {
        tipo: 'scelta', luogo: 'Gaeta, la camerata', anno: 'estate 1852', titolo: 'Al re',
        testo: [
          'Morta mia madre, a casa c\'erano i piccoli da campare. Quattro fratelli e sei sorelle.',
          '«Sei?», dice il signore. «Nel libro la sorella è una.» Mettetene quante volete, gli dico. Mangiavano tutte.',
          'Allora scrissi a lui, a Ferdinando II in persona. Gli chiesi di provvedere ai miei fratelli, visto che me mi teneva lui. Non rispose. Ne scrissi un\'altra. Non rispose nemmeno a quella. Tobia diceva che forse era analfabeta pure il re.',
          'Avevo davanti il terzo foglio.'
        ],
        opzioni: [
          { id: 'tu', etichetta: 'Gli scrivo dandogli del tu',
            testo: ['Scrissi: «o provvedi per quelle creature o ti darà da fa\'». *Maestà* questa volta non ce lo misi. Fu l\'unica delle tre che qualcuno aprì.'],
            effetti: [{ memoria: 'La terza lettera al re, senza «Maestà».' }] },
          { id: 'forte', etichetta: 'Lo poso. Al re glielo dico in faccia',
            testo: [
              'Il re, da soldati, capitava di vederlo da vicino. Quando mi passò davanti glielo dissi: «o provvedi per quelle creature o ti darà da fa\'».',
              'Il signore posa la penna. «Al re. In faccia.» Al re, dico. «E lui?» Lui passò a quello dopo. «Nel suo libro non c\'è.» Nel libro no. All\'altro che m\'interrogò gliel\'ho detto, e ho pianto pure.'
            ],
            effetti: [{ memoria: 'Quello che dissi al re, in faccia. O almeno, così l\'ho raccontato.' }] }
        ],
        prossimo: 'c2_mappa'
      },

      // versione senza morti: il fazzoletto
      c2_fazzoletto: {
        tipo: 'scelta', luogo: 'Gaeta, la camerata', anno: 'agosto 1852', titolo: 'Il fazzoletto',
        testo: [
          'Ve lo dico prima: è una storia piccola. Nel libro non ce l\'ho messa perché non ci faccio una gran figura.',
          'Quel tale teneva i soldi in un fazzoletto, con tre nodi, dentro il pagliericcio. Lo sapeva tutta la camerata, perché ogni sera li contava.',
          'Una mattina rifacevo il letto e lo trovai per terra, tra il mio e il suo. Tre ducati e qualche spicciolo. Non c\'era nessuno. Erano tutti fuori a lavarsi.',
          { se: { flag: 'c2_ricatto' }, testo: 'Uno era il mio. Quello che gli avevo dato perché stesse zitto.' }
        ],
        opzioni: [
          { id: 'rendo', etichetta: 'Glielo riporto',
            testo: ['Li contò davanti a me, due volte, coi capelli che gocciolavano. «Ne manca uno», disse. Non ne mancava nessuno. Andò dal sergente lo stesso, e disse che l\'avevo derubato io.'],
            effetti: [{ memoria: 'Gli ho riportato i soldi, e lui ha detto che ne mancava uno.' }] },
          { id: 'tengo', etichetta: 'Me lo tengo',
            testo: ['Me lo infilai nella scarpa. Tre ducati, sotto il piede, sono scomodi. Camminai così tutta la mattina, e mi pareva che si sentisse il rumore. A mezzogiorno quel tale andò dal sergente, e il nome che fece era il mio.'],
            effetti: [{ flag: 'c2_preso' }, { qualita: ['testa', -1] }, { memoria: 'Tre ducati nella scarpa.' }] }
        ],
        prossimo: 'c2_mappa'
      },

      // --------------------------------- c2_ep_lite, «Quel tale» (solo onore)
      c2_quistione: {
        tipo: 'scelta', luogo: 'Portoferraio, il carcere', anno: 'primi anni del Novecento', titolo: 'La questione',
        immagine: vignetta('portoferraio'),
        testo: [
          'Il signore ha il libro aperto. Legge: «mi liberai di quel tale che da tanti giorni mi era d\'impaccio». Volta pagina, torna indietro. «Tutto qui?»',
          { se: { scelto: ['c2_lettere', 'sgabello'] }, testo: 'Gli ricordo lo sgabello, e il naso.' },
          { se: { flag: 'c2_ricatto' }, testo: 'Gli ricordo il ducato. Dopo il primo ne aveva voluti altri.' },
          '«E come si chiamava?» Non me lo ricordo, dico. Lui sfoglia all\'indietro, fino a Tobia e al sergente Amitrano. Di quelli il nome gliel\'ho dato. «Che questione avevate?»',
          { se: PAURA_BASSA, testo: 'Ripenso a quello che gli ho detto oggi. Uno che non faceva paura a nessuno. Almeno un duello, mi viene da pensare.' }
        ],
        opzioni: [
          { id: 'sfida', se: PAURA_BASSA, etichetta: '«Una sfida. Un coltello lui, un coltello io.»',
            testo: ['Dietro le scuderie, di notte, con la giacca arrotolata al braccio. Lui era più forte e io più svelto. La racconto bene, perché il signore si scorda di scrivere. Poi mi chiede chi altro c\'era. Nessuno, gli dico.'],
            effetti: [{ qualita: ['paura', 1] }, { archivio: 'c2_arch_commilitone' }, { memoria: 'Il duello dietro le scuderie. Non c\'era nessuno a guardare.' }] },
          { id: 'ladro', etichetta: '«Mi aveva dato del ladro.»',
            testo: ['Davanti a tutti. Disse che gli mancavano dei soldi e che ce li avevo io. «Ed era vero?», chiede il signore. Che c\'entra, gli dico. La notte lo aspettai dietro le scuderie, e dei soldi non parlò più nessuno.'],
            effetti: [{ archivio: 'c2_arch_commilitone' }] },
          { id: 'donna', etichetta: '«C\'era di mezzo una donna.»',
            testo: ['O la voleva lui, o la volevo io. Lo aspettai dietro le scuderie, col coltello. Lei, mi pare, non lo seppe mai.'],
            effetti: [{ archivio: 'c2_arch_commilitone' }] },
          { id: 'scritto', se: { non: PAURA_BASSA }, etichetta: '«Sta scritto lì. Me ne liberai.»',
            testo: ['«Lo uccise.» Si fece quello che si doveva fare. Il signore non mi chiede altro. Cancella una parola e ne scrive un\'altra. Quale abbia messo, da qui non lo vedo.'],
            effetti: [{ archivio: 'c2_arch_commilitone' }] }
        ],
        prossimo: 'c2_mappa'
      },

      // -------------------------------- c2_ep_mese, «Un mese» (solo gendarmi)
      c2_prigione: {
        tipo: 'ordine_ricevuto', da: 'c2_sergente', luogo: 'Gaeta, la prigione', anno: 'estate 1852', titolo: 'Un mese',
        testo: [
          { se: { scelto: ['c2_supplica', 'forte'] }, testo: 'Per una frase detta al re mi diedero un mese di prigione.' },
          { se: { non: { scelto: ['c2_supplica', 'forte'] } }, testo: 'Per una riga scritta al re mi diedero un mese di prigione.' },
          'Era una stanza mezzo interrata, con la finestra a filo del cortile. Della gente vedevo solo le scarpe. Dopo una settimana li riconoscevo tutti dal passo.',
          { se: { flag: 'c2_piede' }, testo: 'Tobia lo riconoscevo prima degli altri: un piede lo posava, l\'altro lo tirava.' },
          'Quel tale si fermava apposta davanti alla finestra, batteva il tacco due volte, come davanti a un generale, e se ne andava fischiando.',
          'Dopo dieci giorni scese il sergente Amitrano con un foglio e un calamaio. Si sedette sullo scalino. Non mi aveva mai parlato da seduto.'
        ],
        ordine: 'Scrivi: chiedo perdono a Sua Maestà. Sotto ci metti la firma, e vediamo di chiuderla qua.',
        esecuzioni: [
          { id: 'firmo', fatto: 'obbedito', etichetta: 'Scrivo e firmo',
            testo: ['Lo scrissi con la mia mano migliore. *Chiedo perdono a Sua Maestà.* Il sergente lo soffiò per asciugarlo e lo piegò. «Bravo. Ti mancano venti giorni», disse. Io pensavo che servisse a uscire.'],
            effetti: [{ qualita: ['testa', -1] }, { memoria: '*Chiedo perdono a Sua Maestà.* E venti giorni ancora.' }] },
          { id: 'bianco', fatto: 'disobbedito', etichetta: 'Gli ridò il foglio bianco',
            testo: ['Tenni il foglio sulle ginocchia per un poco, e poi glielo ridiedi com\'era. Si riprese il calamaio, e lo tappò con calma. «Io a casa ne ho sette», disse. «Al re non ho mai scritto.» E salì.'],
            effetti: [{ legame: ['c2_sergente', -1] }, { memoria: 'Un foglio bianco, ridato al sergente.' }] }
        ],
        prossimo: 'c2_mappa'
      },

      // ---------------------------------- c2_ep_zaino, «Lo zaino» (solo furti)
      c2_zaino: {
        tipo: 'ordine_ricevuto', da: 'c2_sergente', luogo: 'Gaeta, la camerata', anno: 'agosto 1852', titolo: 'Lo zaino',
        testo: [
          'Quel tale dal sergente ci andò con le lacrime agli occhi. Era bravo. Le lacrime gli venivano come il sonno, quando voleva lui.',
          'Ci misero in piedi davanti ai letti. Il sergente Amitrano venne avanti piano, guardando tutti, e si fermò da me.'
        ],
        ordine: 'Crocco. Vuota lo zaino. Qua per terra, davanti a tutti.',
        esecuzioni: [
          { id: 'vuoto', fatto: 'obbedito', etichetta: 'Lo vuoto',
            testo: [
              'Una camicia, il sapone, le lettere di casa. Quel tale si chinò e le toccò una per una.',
              { se: { flag: 'c2_preso' }, testo: 'Nelle scarpe non guardò nessuno.' }
            ],
            effetti: [{ memoria: 'Lo zaino vuotato per terra, e le lettere di casa.' }] },
          { id: 'tutti', fatto: 'a_modo_tuo', etichetta: 'Lo vuoto, e dico: adesso gli altri',
            testo: ['«Giusto», disse il sergente, e li fece vuotare a tutti. Vennero fuori mezza forma di formaggio, due cucchiai della mensa e il rasoio del sergente, che lo cercava da Natale. I ducati no. Per colpa mia ne punirono quattro.'],
            effetti: [{ memoria: 'Quattro puniti per colpa mia, e un rasoio ritrovato.' }] }
        ],
        rapporto: {
          domanda: 'Li hai presi tu?',
          risposte: [
            { id: 'no_vero', detto: 'verita', se: { non: { flag: 'c2_preso' } }, etichetta: '«No, sergente.»',
              testo: ['Era vero. Lo dissi bene, anche, guardandolo in faccia. Non ci credette nessuno. «Domani», disse il sergente, e sapevamo tutti che cosa voleva dire: il cortile, e il bastone.'],
              effetti: [{ memoria: 'Ho detto la verità, e non mi ha creduto nessuno.' }] },
            { id: 'si_vero', detto: 'verita', se: { flag: 'c2_preso' }, etichetta: '«Sì.»',
              testo: ['Mi levai la scarpa e gli misi il fazzoletto in mano. Il sergente non sapeva che fare, credo che non gli fosse mai capitato. Quel tale contò e disse che c\'erano tutti. «Domani», disse il sergente. Voleva dire il cortile, e il bastone.'],
              effetti: [{ togli_flag: 'c2_preso' }, { memoria: 'Mi levai la scarpa, davanti a tutti.' }] },
            { id: 'no_bugia', detto: 'bugia', se: { flag: 'c2_preso' }, etichetta: '«No, sergente.»',
              testo: ['Lo dissi con le monete sotto il calcagno. Non mi credette nessuno, e stavolta avevano ragione loro. «Domani», disse il sergente. Voleva dire il cortile, e il bastone.'],
              effetti: [{ memoria: '«No, sergente», con le monete sotto il calcagno.' }] }
          ]
        },
        prossimo: 'c2_mappa'
      },

      // ------------- c2_ep_sorella, c2_ep_svolta, c2_ep_tata: il muro, poi si dividono
      c2_muro: {
        tipo: 'narrazione', luogo: 'Gaeta, le mura', anno: 'agosto 1852, di notte', titolo: 'Il muro',
        immagine: vignetta('c2_muro'),
        testo: [
          { se: { flag: 'c2_versione_onore' }, testo: 'Dietro le scuderie c\'era un morto, quel tale, e prima dell\'alba l\'avrebbero trovato. Scavalcai quella notte stessa.' },
          { se: { tutti: [{ flag: 'c2_versione_gendarmi' }, { non: { episodio: 'c2_ep_mese' } }] }, testo: 'Per quella storia del re mi feci un mese di prigione. Mi fecero uscire una mattina. La notte ero già sul muro.' },
          { se: { episodio: 'c2_ep_mese' }, testo: 'Finito il mese mi fecero uscire una mattina. La notte ero già sul muro.' },
          { se: { tutti: [{ flag: 'c2_versione_furti' }, { non: { episodio: 'c2_ep_zaino' } }] }, testo: 'Il sergente mi credette ladro, e disse: «Domani». Voleva dire il cortile, e il bastone. Io domani non lo volevo vedere. Non lasciavo dietro nessun morto. Lasciavo il letto disfatto.' },
          { se: { episodio: 'c2_ep_zaino' }, testo: 'Domani, aveva detto il sergente. Io domani non lo volevo vedere. Non lasciavo dietro nessun morto. Lasciavo il letto disfatto.' },
          { se: { fatto: ['c2_zaino', 'a_modo_tuo'] }, testo: 'Uno dei quattro puniti era sveglio. Mi guardò mentre mi mettevo le scarpe, e si girò dall\'altra parte.' },
          'Da caporale i turni di guardia li conoscevo, e avevo scelto l\'ora. Sul muro dalla parte di terra c\'era Tobia.',
          { se: { flag: 'c2_piede' }, testo: 'Stava appoggiato su un piede solo, come faceva da quando c\'era stato il cannone.' },
          { se: { flag: 'c2_lettera_falsa' }, testo: 'In quei mesi la madre gli aveva risposto, per mano del parroco. Gli diceva di tornare a casa subito. La risposta l\'aveva portata a leggere a me, e io gli avevo letto *Dio ti benedica*.' },
          { se: { tutti: [{ legame: ['c2_tobia', '<=', -2] }, { flag: 'c2_ha_bastonato' }] }, testo: '«Chi va là?» Sono io, gli dissi. «Lo so chi sei», disse lui. «Conto fino a venti e poi chiamo.» E cominciò a contare a voce alta, come avevo contato io. Io correvo già. Arrivò a venti e chiamò.' },
          { se: { tutti: [{ legame: ['c2_tobia', '<=', -2] }, { non: { flag: 'c2_ha_bastonato' } }] }, testo: '«Chi va là?» Sono io, gli dissi. «Lo so chi sei», disse lui, e alzò la voce apposta. Feci appena in tempo a saltare. Sentii che chiamava la guardia, e la chiamava col mio nome.' },
          { se: { tutti: [{ legame: ['c2_tobia', '>=', -1] }, { legame: ['c2_tobia', '<=', 1] }] }, testo: 'Mi vide, e io vidi lui. Si girò dall\'altra parte e si mise a guardare il mare, che di notte è tutto nero e non c\'è niente da vedere.' },
          { se: { legame: ['c2_tobia', '>=', 2] }, testo: 'Non mi chiese dove andavo. Posò il fucile, appoggiò la schiena al muro e intrecciò le mani per farmi da scalino.' },
          { se: { tutti: [{ legame: ['c2_tobia', '>=', 2] }, { episodio: 'c2_ep_lettere' }] }, testo: 'Quando ero già sopra mi disse, piano: «E a mamma, adesso, chi le scrive?»' },
          { se: { tutti: [{ legame: ['c2_tobia', '>=', 2] }, { non: { episodio: 'c2_ep_lettere' } }] }, testo: 'Quando ero già sopra mi disse, piano: «E se poi ci ripensi?»' },
          '«E a lui che cosa fecero?», chiede il signore. Quando scappa uno, la prima cosa che guardano è chi c\'era di guardia. Lo sapevo anche allora, mentre saltavo. Che cosa gli fecero non l\'ho mai saputo. «Non ha chiesto?» E a chi, gli dico.'
        ],
        effetti: [{ memoria: 'Tobia di guardia sul muro, la notte che me ne andai.' }],
        prossimo: [
          { se: { flag: 'c2_versione_gendarmi' }, vai: 'c2_gendarmi' },
          { se: { flag: 'c2_versione_furti' }, vai: 'c2_tata' },
          { vai: 'c2_rosina' }
        ]
      },

      // c2_ep_sorella
      c2_rosina: {
        tipo: 'narrazione', luogo: 'Rionero in Vulture', anno: '1852, di notte', titolo: 'Carminuccio',
        immagine: vignetta('rionero'),
        effetti: [{ incontra: 'rosina' }],
        testo: [
          'Mola, Caserta, Avellino. Camminavo la notte, e di giorno dormivo dove capitava.',
          'A Rionero bussai che dormivano tutti. Rosina aprì di un dito. «Carminuccio», disse. Poi mi guardò le maniche e abbassò la voce: «hai ucciso un tuo compagno è vero?» La notizia aveva fatto più in fretta di me.',
          'Le chiesi di don Peppino. «Lascialo stare», disse. «Io la risposta mia gliel\'ho data.» L\'hai data a Rosa, dissi io, a lui no. «Lui ha capito uguale. Vattene, e non passare dalla piazza.»',
          { se: { flag: 'badaci' }, testo: 'Le chiesi di tata. «Dorme», disse lei. «Ci bado io. Tu non lo svegliare.»' },
          'Dalla piazza ci passai. Il Circolo aveva le finestre accese. Io stavo al buio e loro no, li vedevo bene. Don Peppino aveva le carte in mano e perdeva. Gli andai dietro fino a casa.'
        ],
        prossimo: 'c2_peppino'
      },

      c2_peppino: {
        tipo: 'scelta', luogo: 'Rionero in Vulture', anno: 'la stessa notte', titolo: 'La porta di don Peppino',
        testo: [
          'Si fermò davanti alla porta e si mise a cercare la chiave. Aveva bevuto, e la chiave non la trovava. Mi pare che contasse a voce alta quanto aveva perso.',
          'Io stavo a tre passi. Il coltello era quello di Gaeta.',
          'Il signore ha alzato la penna. Lui la fine la sa: l\'ha letta nel libro. E io a quella porta, da qua dentro, ci sono tornato tante volte, e non sempre è andata uguale.'
        ],
        opzioni: [
          { id: 'spalle', etichetta: 'Gli vado addosso da dietro',
            testo: ['Un colpo. Nel libro c\'è scritto *un buon colpo*, e che punì la sua audacia. Fece un verso, come di uno che inciampa. Quando cadde si voltò, e fu la prima volta che lo vidi in faccia. Non mi conosceva. La chiave ce l\'aveva in mano, alla fine l\'aveva trovata.'],
            effetti: [{ qualita: ['ombra', 1] }, { memoria: 'Don Peppino sulla porta di casa, con la chiave in mano.' }] },
          { id: 'faccia', etichetta: 'Lo chiamo, e gli dico che è un mascalzone',
            testo: [
              'Si voltò. Gli dissi chi ero e di chi ero fratello. Lui aveva il frustino, e me lo diede in faccia.',
              { se: { episodio: 'ep_rosolio' }, testo: 'Da ragazzo una frustata da un signore l\'avevo cercata apposta, per avere una scusa. Adesso era arrivata, e la scusa non mi serviva più.' },
              'Lo ammazzai lì, sulla porta.'
            ],
            effetti: [{ qualita: ['ombra', 1] }, { memoria: 'Il frustino in faccia, e poi il coltello.' }] },
          { id: 'vado', etichetta: 'Lo lascio entrare, e me ne vado',
            testo: ['Trovò la chiave, entrò e chiuse. Sentii il ferro che girava. Restai lì ancora un poco, poi me ne andai. Il signore posa la penna. «Ma nel suo libro è morto.» Nel libro sì, gli dico.'],
            effetti: [{ flag: 'c2_peppino_vivo' }, { memoria: 'Don Peppino trovò la chiave, entrò e chiuse.' }] }
        ],
        prossimo: 'c2_carte_onore'
      },

      c2_carte_onore: {
        tipo: 'carte', titolo: 'L\'onore', anno: '1852', immagine: vignetta('carte'),
        voci: [
          { chi: 'Carmine Crocco', fonte: 'Autobiografia, 1903', tono: 'indulgente', etichetta: 'controverso',
            testo: ['Scrive: «un buon colpo di pugnale punì l\'audacia di quel libertino.» Del compagno di Gaeta dice soltanto che se ne liberò.'] },
          { chi: 'Eugenio Massa, capitano dell\'esercito', fonte: 'Lettera del 24 aprile 1902, in B. Del Zio, 1903, cap. I; E. Cinnella, capp. II–III; C. Pinto, cap. 5', tono: 'neutro', etichetta: 'controverso',
            testo: ['È lui che pubblicò il libro. Scrivendo a Del Zio, chiama questo un punto oscuro del racconto. Poi andò a Rionero a chiedere: di un delitto così non si ricordava nessuno.'] },
          { chi: 'Basilide Del Zio, medico dei distaccamenti militari', fonte: 'Il brigante Crocco e la sua autobiografia, 1903, cap. I', tono: 'accusatorio', etichetta: 'controverso',
            testo: ['Dice di aver cercato nel processo, in Municipio e tra chi c\'era allora: il racconto gli è «risultato essere completamente falso». Crocco «inventa una storia di onore» per non passare da ladro.'] },
          { chi: 'Francesco Saverio Nitti, economista lucano', fonte: 'Eroi e briganti, 1899', tono: 'popolare', etichetta: 'controverso',
            testo: ['Il libro di Crocco non era ancora uscito, e lui non lo nomina. Scrive però che «fra dieci persone che si davano al brigantaggio tre o quattro almeno ricorrevano a un così estremo passo solo per vendicare la violenza patita da una moglie, da una figliuola o da una sorella». Storie così, dunque, se ne raccontavano già.'] },
          { chi: 'Questa partita', tono: 'neutro', etichetta: 'inventato',
            testo: [
              { se: { scelto: ['c2_peppino', 'spalle'] }, testo: 'Don Peppino fu ucciso alle spalle, mentre apriva la porta.' },
              { se: { scelto: ['c2_peppino', 'faccia'] }, testo: 'Don Peppino diede una frustata e fu ucciso. Una versione simile circola in rete, attribuita allo storico Tommaso Pedio: non è verificata.' },
              { se: { flag: 'c2_peppino_vivo' }, testo: 'Don Peppino andò a dormire.' }
            ] }
        ],
        sblocca: ['c2_arch_diserzione', 'c2_arch_commilitone', 'c2_arch_peppino'], prossimo: 'c2_mappa'
      },

      // c2_ep_svolta
      c2_gendarmi: {
        tipo: 'scelta', luogo: 'Una strada verso l\'interno', anno: '1852', titolo: 'La svolta',
        immagine: vignetta('c2_gendarmi'),
        testo: [
          'Camminai due notti. La terza mattina, a una svolta, trovai due gendarmi fermi a mangiare pane e cipolla. Uno poteva essere mio padre. L\'altro aveva gli anni miei.',
          'Il giovane mi guardò la divisa. L\'anziano mi guardò le scarpe, che avevano addosso il fango di tre giorni. «E dove te ne vai, artigliere?»',
          'Aveva posato il pane sopra il fazzoletto, per non sporcarlo. Il fucile stava appoggiato all\'albero.'
        ],
        opzioni: [
          { id: 'licenza', etichetta: '«In licenza. Mi è morta la madre.»',
            testo: [
              { se: { tratto: 'mentire' }, testo: 'C\'era una cosa vera in mezzo, e per poco non bastò. Il giovane si era già scansato per farmi passare.' },
              { se: { non: { tratto: 'mentire' } }, testo: 'Era vero che era morta. Lo dissi troppo in fretta.' },
              '«Condoglianze», disse l\'anziano. «E il foglio?» Il foglio non ce l\'avevo. Mi mise una mano sulla spalla, senza cattiveria. Ammazzai prima lui. Il giovane corse verso il fucile e non ci arrivò.'
            ],
            effetti: [{ memoria: '«Condoglianze. E il foglio?»' }] },
          { id: 'vicino', etichetta: 'Alzo le mani e li lascio avvicinare',
            testo: ['Dissi che mi arrendevo. Si alzarono tutti e due pulendosi la bocca. Il giovane aveva la corda e non sapeva da che parte cominciare. Il coltello lo tenevo nella manica. Fu una cosa svelta. Il pane restò sul fazzoletto.'],
            effetti: [{ memoria: 'Mi arrendo, dissi. Il coltello stava nella manica.' }] }
        ],
        prossimo: 'c2_nomi'
      },

      c2_nomi: {
        tipo: 'scelta', luogo: 'Portoferraio, il carcere', anno: 'primi anni del Novecento', titolo: 'Quello che manca',
        immagine: vignetta('portoferraio'),
        testo: [
          'Il signore scrive fino in fondo, poi torna in cima alla pagina.',
          '«Due gendarmi uccisi sono una cosa grossa», dice. «Li avranno cercati. Ci saranno stati i nomi, una sepoltura.» Batte il pennino sul foglio. «Dove fu, precisamente?»',
          'Il pane e la cipolla li vedo. La strada no. A quello dell\'altra volta non venne in mente di chiederlo.'
        ],
        opzioni: [
          { id: 'avellino', etichetta: '«Dalle parti di Avellino. Mi pare.»',
            testo: ['Scrive *Avellino*, e accanto ci mette un segno, come quando uno si riserva di controllare. Fate, fate. In cinquant\'anni non ha controllato nessuno.'],
            effetti: [{ flag: 'c2_luogo_detto' }, { memoria: 'Avellino, gli ho detto. Mi pare.' }] },
          { id: 'libro', etichetta: '«Nel libro non li ho messi. Vorrà dire qualcosa.»',
            testo: ['Alza la testa piano. «E che cosa vuol dire?» Siete voi quello che ha studiato, gli dico. E mi bevo l\'acqua.'],
            effetti: [{ flag: 'c2_dubbio' }, { qualita: ['ombra', -1] }, { memoria: 'I due gendarmi, nel libro, non ce li ho messi.' }] }
        ],
        prossimo: 'c2_carte_gendarmi'
      },

      c2_carte_gendarmi: {
        tipo: 'carte', titolo: 'Due gendarmi', anno: '1852', immagine: vignetta('carte'),
        voci: [
          { chi: 'Carmine Crocco, intervistato in carcere', fonte: 'In R. Ribolla, Voci dall\'ergastolo, 1903', tono: 'popolare', etichetta: 'controverso',
            testo: ['Scrisse al re due volte. Poi, dice, «un giorno dissi al Re, che avevo spesso occasione di avvicinare essendo soldato: o provvedi per quelle creature o ti darà da fa\'». Un mese di prigione. «Appena uscito disertai, uccisi due gendarmi e mi diedi alla macchia.»'] },
          { chi: 'Carmine Crocco, nella propria vita', fonte: 'Autobiografia, 1903', tono: 'indulgente', etichetta: 'controverso',
            testo: ['Racconta la stessa fuga senza lettere al re e senza gendarmi. I morti sono altri due: un compagno di caserma e un signore di Rionero.'] },
          { chi: 'Carmine Crocco, interrogato nel 1861', fonte: 'Deposizione di Cerignola, 31 gennaio 1861, in B. Del Zio, 1903, cap. I', tono: 'neutro', etichetta: 'controverso',
            testo: ['Prima dà un nome falso. Poi, stretto dal giudice Francesco Racchia, dice il suo, e racconta di un morto solo, un altro ancora: un forestiero di Monteverde. Nel pezzo che Del Zio riporta, di aver disertato non parla.'] },
          { chi: 'I soldati scappati con lui', fonte: 'Processo del 1872, da E. Cinnella (cap. III) e C. Pinto (cap. 1)', tono: 'neutro', etichetta: 'controverso',
            testo: ['Partirono in cinque, a fine agosto del 1852, dopo che uno di loro era stato punito con le bacchette. Di gendarmi uccisi, nelle pagine dei due storici, non c\'è traccia.'] },
          { chi: 'Questa partita', tono: 'neutro', etichetta: 'inventato',
            testo: [
              { se: { scelto: ['c2_gendarmi', 'licenza'] }, testo: 'Due gendarmi chiesero un foglio che non c\'era.' },
              { se: { scelto: ['c2_gendarmi', 'vicino'] }, testo: 'Due gendarmi si avvicinarono a un uomo con le mani alzate.' },
              { se: { flag: 'c2_luogo_detto' }, testo: 'Il luogo, Avellino, il vecchio l\'ha detto oggi per la prima volta.' },
              { se: { flag: 'c2_dubbio' }, testo: 'Il vecchio non ha giurato che sia vero.' }
            ] }
        ],
        sblocca: ['c2_arch_diserzione', 'c2_arch_gendarmi'], prossimo: 'c2_mappa'
      },

      // c2_ep_tata
      c2_tata: {
        tipo: 'ordine_ricevuto', da: 'padre', luogo: 'Rionero in Vulture', anno: '1852, di notte', titolo: 'Nessuno',
        immagine: vignetta('rionero'),
        testo: [
          'Fino a Rionero ci misi parecchie notti. Mio padre aprì prima che bussassi: dormiva poco, da quando era stato in carcere.',
          'Vide la divisa, vide il fango, e non mi abbracciò. «Chi hai ammazzato?», disse. Nessuno, tata. Me ne sono andato.',
          'Mi fece sedere e mi mise davanti il pane. Gli raccontai del fazzoletto e del sergente. Lui girava il lume sul tavolo, un poco a destra e un poco a sinistra. «Per tre ducati», disse. «Uno non scappa per tre ducati.»'
        ],
        ordine: 'Se non hai fatto niente, torna indietro. Ti presenti e dici che ti sei pentito.',
        esecuzioni: [
          { id: 'torno', fatto: 'obbedito', etichetta: 'Gli dico di sì, e riparto',
            testo: ['«Va bene, tata», dissi, e mi alzai. Mentre lo dicevo ci credevo. Mi mise in tasca il pane che era avanzato e mi accompagnò alla porta. La mano sul chiavistello ce la tenne un pezzo.'] },
          { id: 'no', fatto: 'disobbedito', etichetta: '«Voi non avevate fatto niente, e vi hanno tenuto trentun mesi.»',
            testo: ['Abbassò la testa. Restammo un pezzo così, col lume in mezzo. «Appunto», disse alla fine. Non ho mai capito se dava ragione a me o a lui.'],
            effetti: [{ legame: ['padre', -1] }] }
        ],
        rapporto: {
          domanda: 'Una cosa sola. Davvero non hai ammazzato nessuno?',
          risposte: [
            { id: 'nessuno', detto: 'verita', etichetta: '«Nessuno. Ve lo giuro.»',
              testo: ['Fece sì con la testa, ma non ci credeva. Un figlio che scappa perché ha ammazzato, lo capiva. Uno che scappa e basta gli faceva più paura. «Quando me lo vuoi dire», disse, «io sto qua.»'],
              effetti: [{ memoria: '«Nessuno», giurai. E mio padre non ci credette.' }] },
            { id: 'uno', detto: 'bugia', etichetta: '«Uno. Un compagno.»',
              testo: [
                'Tirò il fiato. Quasi si calmò: adesso era una cosa che capiva. Mi mise pure la mano in testa, che non lo faceva da quand\'ero piccolo.',
                'Prima della domenica lo sapeva tutto il paese, che Carmine a Gaeta aveva ammazzato un compagno. Per strada mi avrebbero salutato in un altro modo. Il signore ha smesso di scrivere. «Quindi è nata così?», dice. Può essere, gli rispondo.'
              ],
              effetti: [{ flag: 'c2_bugia_compagno' }, { legame: ['padre', 1] }, { qualita: ['ombra', 1] }, { memoria: '«Uno», dissi a mio padre, e lui si calmò.' }] }
          ]
        },
        prossimo: 'c2_carte_furti'
      },

      c2_carte_furti: {
        tipo: 'carte', titolo: 'Nessun morto', anno: '1852', immagine: vignetta('carte'),
        intro: ['Il signore non è convinto. Fruga nella cartella e tira fuori il foglio del tribunale.'],
        voci: [
          { chi: 'Gran Corte criminale', fonte: 'Registro trascritto da B. Del Zio, 1903, cap. I', tono: 'neutro', etichetta: 'documentato',
            testo: ['8 maggio 1852: furto con violenza, in danno di Antonio Capuano e di altri, vicino a Bella, in Basilicata. È il primo fatto che gli viene attribuito. Omicidi, nel registro, non ce ne sono. Ma a quella data, per le altre carte, Crocco era ancora a Gaeta.'] },
          { chi: 'Basilide Del Zio, medico dei distaccamenti militari', fonte: 'Il brigante Crocco e la sua autobiografia, 1903, cap. I', tono: 'accusatorio', etichetta: 'controverso',
            testo: ['Scrive che «non vi era altra bandiera se non quella del furto».'] },
          { chi: 'Carmine Pinto, storico', fonte: 'Il brigante e il generale, 2022, cap. 1', tono: 'neutro', etichetta: 'controverso',
            testo: ['Segue le carte del processo: il 27 agosto 1852 scapparono in cinque, dopo che uno era stato punito con le bacchette. Crocco aveva anche una vendetta in sospeso, per «questioni di donne». Il duello con un compagno lo chiama leggenda.'] },
          { chi: 'Ettore Cinnella, storico', fonte: 'Carmine Crocco. Un brigante nella grande storia, 2010, cap. III', tono: 'neutro', etichetta: 'controverso',
            testo: ['Al signore ucciso per onore non crede, e alla fuga per protesta poco. A un duello con un compagno sì, forse per una donna.'] },
          { chi: 'Pasquale Penta, medico', fonte: 'Scritto del 1901, da E. Cinnella, cap. I', tono: 'indulgente', etichetta: 'controverso',
            testo: ['Studiò Crocco in carcere. Scrive che uccise in duello un compagno che l\'aveva accusato di furto, a torto.'] },
          { chi: 'Questa partita', tono: 'neutro', etichetta: 'inventato',
            testo: [
              { se: { scelto: ['c2_fazzoletto', 'tengo'] }, testo: 'I tre ducati li aveva presi lui.' },
              { se: { non: { scelto: ['c2_fazzoletto', 'tengo'] } }, testo: 'I tre ducati non li aveva presi lui.' },
              { se: { flag: 'c2_bugia_compagno' }, testo: 'Il compagno ucciso è una bugia detta una notte a suo padre.' },
              { se: { non: { flag: 'c2_bugia_compagno' } }, testo: 'Disse che non era morto nessuno. Non gli credette nemmeno suo padre.' }
            ] }
        ],
        sblocca: ['c2_arch_diserzione', 'c2_arch_registro'], prossimo: 'c2_mappa'
      },

      // -------------------- la strada: tre chiuse, secondo quanto è cresciuta l'ombra
      c2_divisa: {
        tipo: 'narrazione', luogo: 'Una strada, in Basilicata', anno: '1852, di notte', titolo: 'Lo spaventapasseri',
        immagine: vignetta('c2_strada'),
        effetti: [{ archivio: 'c2_arch_compagni' }, { memoria: 'Lo spaventapasseri in divisa, di guardia al campo.' }],
        testo: [
          'Un artigliere da solo in mezzo ai campi non se lo scordava nessuno. In un campo c\'era uno spaventapasseri con una giacca da contadino, coi gomiti bucati. Gliela levai e me la misi. Mi stava giusta.',
          { se: { fatto: ['c2_tata', 'obbedito'] }, testo: 'Verso Gaeta ci ero andato davvero, per un pezzo. A un bivio mi ero seduto a pensare a che cosa dire al sergente. Quando mi alzai presi dall\'altra parte.' },
          { se: { tratto: 'soldato' }, testo: 'A levarmi la divisa mi dispiacque. Era un mestiere che sapevo fare.' },
          'La roba del re la misi addosso a lui, con tutti i bottoni chiusi e il berretto in testa. Mi allontanai e mi voltai: sembrava una sentinella.',
          '«E nessuno la trovò?», chiede il signore. Non lo so. Lui guarda la matita rossa, guarda me, e per questa volta la lascia dov\'è.'
        ],
        prossimo: VERSO_LA_FINE
      },

      // ombra alta: lo spaventapasseri è diventato lui
      c2_divisa_ombra: {
        tipo: 'narrazione', luogo: 'Una strada, in Basilicata', anno: '1852, di notte', titolo: 'La sentinella',
        immagine: vignetta('c2_strada'),
        effetti: [{ archivio: 'c2_arch_compagni' }, { memoria: 'Uno in divisa, in mezzo a un campo. Più alto di me.' }],
        testo: [
          'In un campo c\'era uno spaventapasseri. Mi presi la giacca sua, da contadino, e gli misi addosso la mia da artigliere, con tutti i bottoni chiusi e il berretto in testa. Poi me ne andai.',
          'Dopo cento passi mi voltai. Era più alto di me. Stava dritto, col petto in fuori, e non aveva paura di niente. «Chi va là?», disse.',
          'Il signore si è fermato. «Lo spaventapasseri.»',
          'Sì, gli dico. Quello è rimasto là, giovane, in mezzo al campo. Le cose che vi ho detto oggi, a me pare di averle viste fare a lui.',
          'Il signore ha la matita rossa in mano e cerca il punto dove metterla. Non lo trova, e allora fa una riga lungo tutto il margine, dall\'alto in basso.'
        ],
        prossimo: VERSO_LA_FINE
      },

      // ombra bassa: una cosa piccola, com'era
      c2_divisa_fosso: {
        tipo: 'narrazione', luogo: 'Una strada, in Basilicata', anno: '1852, di notte', titolo: 'Il fosso',
        immagine: vignetta('c2_strada'),
        effetti: [{ archivio: 'c2_arch_compagni' }, { memoria: 'La divisa in un fosso, piegata per bene.' }],
        testo: [
          'A uno spaventapasseri presi la giacca, coi gomiti bucati, che puzzava di pioggia. Avevo fame, e a ogni cane che abbaiava mi buttavo per terra.',
          { se: { fatto: ['c2_tata', 'obbedito'] }, testo: 'Verso Gaeta ci ero andato davvero, per un pezzo. A un bivio mi ero seduto a pensare a che cosa dire al sergente. Quando mi alzai presi dall\'altra parte.' },
          'La divisa la buttai in un fosso. Dopo cento passi tornai indietro, la ripescai, la piegai come ci avevano insegnato e la rimisi nel fosso. Il signore ride. Ridete, ridete. Tre anni ci avevo dormito vicino.',
          'Poi smette. Chiude la matita rossa nell\'astuccio: per oggi non l\'ha usata. «Questa nel libro non c\'è», dice. No. Non la voleva nessuno.'
        ],
        prossimo: VERSO_LA_FINE
      },

      // ------------------------------------------------------------- finali
      c2_fine_onore: {
        tipo: 'fine', luogo: 'Una strada, in Basilicata', anno: '1852, di notte', titolo: 'Le scarpe buone',
        capitolo_successivo: 'c3',
        immagine: vignetta('c2_strada'),
        testo: [
          { se: { flag: 'c2_peppino_vivo' }, testo: 'Il signore rilegge a mezza voce. La sorella, il rasoio. Sulla porta di don Peppino ha lasciato mezza riga bianca. «Il resto è uguale al libro», dice.' },
          { se: { non: { flag: 'c2_peppino_vivo' } }, testo: 'Il signore rilegge a mezza voce. La sorella, il rasoio, la porta di don Peppino. «È uguale al libro», dice. L\'ho scritto io, gli dico. Volete che sia diverso?' },
          'Accanto a *quel tale* scrive: *senza nome*.',
          { se: { scelto: ['c2_quistione', 'sfida'] }, testo: 'Sotto ci aggiunge: *duello, nessun testimone*.' },
          { se: { scelto: ['c2_quistione', 'ladro'] }, testo: 'Sotto ci aggiunge: *lo chiamò ladro*, e guarda il foglio del tribunale.' },
          { se: { scelto: ['c2_quistione', 'donna'] }, testo: 'Sotto ci aggiunge: *una donna*. Senza nome pure lei.' },
          'Tre fogli li rimette nella cartella. Quello del tribunale lo lascia sul tavolo, girato verso di me, e io faccio finta di non vederlo. «E le scarpe?», dice. «Quelle non le ha buttate.»',
          { se: { flag: 'c2_scarpe_tobia' }, testo: 'Erano quelle di Tobia, le più belle del mucchio. Dopo tre anni non facevano ancora acqua.' },
          { se: { non: { flag: 'c2_scarpe_tobia' } }, testo: 'Erano buone, quelle di Palermo. Non facevano ancora acqua.' },
          { se: { flag: 'c2_ha_bastonato' }, testo: 'Camminavo e contavo i passi, per non pensare. A venti ricominciavo.' },
          'Me le tenni. Aveva piovuto. A un certo punto mi voltai: la strada dietro di me era piena di chiodi, tutti in fila. Chi sapeva guardare per terra leggeva *soldato* fino a dove stavo io.'
        ]
      },

      c2_fine_gendarmi: {
        tipo: 'fine', luogo: 'Una strada, in Basilicata', anno: '1852, di notte', titolo: 'Il fango',
        capitolo_successivo: 'c3',
        immagine: vignetta('c2_strada'),
        testo: [
          '«Quindi il re», dice il signore. Vuole una frase per chiudere la pagina. Gli dico che il re non mi rispose mai.',
          { se: { fatto: ['c2_prigione', 'obbedito'] }, testo: '«Però il perdono glielo chiese», dice, e ci passa sotto il dito.' },
          { se: { fatto: ['c2_prigione', 'disobbedito'] }, testo: '«E lei non gli chiese perdono», dice. Quella riga la ricopia più in bella.' },
          'Il foglio del tribunale lo mette sopra agli altri, e lo liscia con la mano. Di gendarmi, là sopra, non ce n\'è nemmeno uno.',
          { se: { flag: 'c2_dubbio' }, testo: 'Accanto ai due morti ci scrive un punto interrogativo, a penna, piccolo. Non gli dico di levarlo.' },
          { se: { flag: 'c2_luogo_detto' }, testo: 'Sottolinea *Avellino*. Quella parola, domani, mi toccherà ricordarmela.' },
          '«E le scarpe?», dice. «Quelle non le ha buttate.»',
          { se: { flag: 'c2_scarpe_tobia' }, testo: 'Erano quelle di Tobia, le più belle del mucchio. Il gendarme anziano le aveva guardate subito.' },
          { se: { non: { flag: 'c2_scarpe_tobia' } }, testo: 'Erano buone. Il gendarme anziano le aveva guardate subito.' },
          { se: { flag: 'c2_ha_bastonato' }, testo: 'Camminavo e contavo i passi, per non pensare. A venti ricominciavo.' },
          'Lo sapevo che mi potevano tradire. Ma scalzo non andavo lontano. Mettevo i piedi sull\'erba, dove i chiodi non restano segnati. Poi l\'erba finì, e sulla strada c\'era il fango.'
        ]
      },

      c2_fine_furti: {
        tipo: 'fine', luogo: 'Una strada, in Basilicata', anno: '1852, di notte', titolo: 'Una storia piccola',
        capitolo_successivo: 'c3',
        immagine: vignetta('c2_strada'),
        testo: [
          '«È sicuro?», dice il signore. È la terza volta che me lo chiede. Quando gli racconto dei morti non me lo chiede mai.',
          { se: { flag: 'c2_bugia_compagno' }, testo: 'Mio padre almeno si era fatto dire una bugia, e aveva dormito.' },
          'Tre fogli li rimette nella cartella. Quello del tribunale lo tiene fuori. «Maggio 1852», legge. «Ma a maggio lei era ancora a Gaeta.» Ne parliamo domani, gli dico.',
          '«E le scarpe? Quelle non le ha buttate.»',
          { se: { flag: 'c2_scarpe_tobia' }, testo: 'Erano quelle di Tobia, le più belle del mucchio. Dopo tre anni non facevano ancora acqua.' },
          { se: { non: { flag: 'c2_scarpe_tobia' } }, testo: 'Erano buone, quelle di Palermo. Non facevano ancora acqua.' },
          { se: { flag: 'c2_preso' }, testo: 'In una c\'erano ancora tre ducati. Mi facevano zoppicare un poco.' },
          { se: { flag: 'c2_ha_bastonato' }, testo: 'Camminavo e contavo i passi, per non pensare. A venti ricominciavo.' },
          'Me le tenni. Con la giacca dello spaventapasseri e le scarpe del re, di sopra ero un contadino e di sotto un disertore. Quando sentivo venire qualcuno mi sedevo sul ciglio, coi piedi nel fosso, e davo la buonasera.'
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
