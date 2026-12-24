// Capitolo 3, «Il fuorilegge» (1852–estate 1860). Formato: docs/SPEC.md. Base storica: docs/fonti_c2_c3.md.
(function (root) {
  var B = root.BRIGANTI;

  // Vignette di scena, con alt e didascalia da docs/immagini.md e docs/immagini_c3.md.
  var VIGNETTE = {
    portoferraio: ['Un vecchio detenuto dalla barba bianca scrive a un tavolo in una cella; dalla finestra con le sbarre si vede il mare con una vela.', 'Portoferraio, il bagno penale.'],
    carte: ['Su un tavolo scuro un manoscritto, un fascicolo legato con lo spago e chiuso da un sigillo, un foglio stracciato, un calamaio con la penna.', 'Le carte.'],
    c3_macchia: ['Quattro uomini seduti nel fitto di un bosco, senza fuoco; il più giovane ha ai piedi un paio di scarpe da soldato, e gli altri le guardano.', 'Alla macchia, 1852.'],
    c3_strada: ['Una strada di campagna vista da dentro un fosso: tra l\'erba le spalle di tre uomini nascosti, e lontano due viandanti che arrivano con due cavalli.', 'La strada, vista dal fosso.'],
    c3_potenza: ['Un\'aula di tribunale: in alto alcuni giudici vestiti di nero, in basso un cancelliere che legge un registro e, di spalle, un giovane in piedi con le mani legate.', 'Potenza, 13 ottobre 1855.'],
    c3_incudine: ['Un piede nudo appoggiato a un\'incudine; un fabbro col martello alzato chiude un anello di ferro intorno alla caviglia, e la catena va verso un secondo uomo seduto.', 'L\'anello.'],
    c3_camerone: ['Uno stanzone a volta con due file di uomini sdraiati sulla paglia; sotto l\'unica finestra un uomo grasso, seduto, guarda verso chi è appena entrato.', 'Il camerone, a Brindisi.'],
    c3_fontana: ['Una fontana accanto al muro basso di un giardino; un forzato riempie un secchio, e un giovane soldato si scalda le mani con il fucile sotto il braccio.', 'La fontana, 13 dicembre 1859.'],
    c3_monticchio: ['Un bosco d\'inverno in riva a un lago scuro; un uomo solo, seduto per terra, batte con una pietra sull\'anello di ferro che ha al piede.', 'Il bosco di Monticchio, inverno.']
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
  var MONTANELLI = 'Indro Montanelli, Storia d\'Italia, vol. VI, Rizzoli, 1979, «I briganti» (letto in una trascrizione in rete)';
  var RICORDANZE = 'Luigi Settembrini, Ricordanze della mia vita, parte prima';
  var SENTENZA = 'Sentenza della Corte d\'assise di Potenza, 11 settembre 1872, nella trascrizione in rete aggiunta a una ristampa di Del Zio (il libro del 1903 non la contiene)';
  var INTERROGATORIO = 'Verbale dell\'interrogatorio di Crocco, Potenza, 3–4 agosto 1872 (da Massa 1903)';
  var POERIO = 'Lettera di Carlo Poerio al direttore del Times';
  var CINNELLA = 'Ettore Cinnella, Carmine Crocco. Un brigante nella grande storia, Della Porta, 2010, capp. III–IV';
  var PINTO = 'Carmine Pinto, Il brigante e il generale, Laterza, 2022, cap. 1';

  // Dalla chiusura ai finali: conta che cosa disse all'aguzzino, se l'ha raccontato.
  var FINALI = [
    { se: { flag: 'c3_venduto_gerardo' }, vai: 'c3_fine_mani' },
    { se: { flag: 'c3_protetto' }, vai: 'c3_fine_segno' },
    { se: { flag: 'c3_venduto_ciro' }, vai: 'c3_fine_nome' },
    { vai: 'c3_fine_bianca' }
  ];
  // Che cosa resta, nei finali, della scelta sulle due colonne o sulla colonna sola.
  var CODA = [
    { se: { scelto: ['c3_due_colonne', 'sinistra'] }, testo: 'Il quaderno lo chiude con il dito dentro, alla pagina con la riga in mezzo. Domani, mi sa, comincia da lì.' },
    { se: { scelto: ['c3_due_colonne', 'destra'] }, testo: 'Chiude il quaderno, e quello di sinistra ci resta dentro. Stanotte torna lo stesso.' },
    { se: { scelto: ['c3_una_colonna', 'resta'] }, testo: 'Prima di chiudere il quaderno mi dice grazie. Non l\'aveva mai detto.' },
    { se: { scelto: ['c3_una_colonna', 'aggiungo'] }, testo: 'Prima di chiudere il quaderno rilegge *più tardi*, e ci fa accanto un segno a matita.' }
  ];

  B.registra({
    capitolo: {
      id: 'c3',
      numero: 3,
      titolo: 'Il fuorilegge',
      periodo: '1852–1860',
      inizio: 'c3_apertura',
      orme: 'scarpa'
    },

    // ============================================================== persone
    persone: {
      c3_canio: {
        nome: 'Canio', chiamata: 'Canio', ruolo: 'il più vecchio dei quattro, alla macchia', legame_iniziale: 0,
        impressioni: {
          bassa: 'Mi manda a prendere l\'acqua, e aspetta che sia lontano per parlare.',
          media: 'Mi guarda i piedi più della faccia.',
          alta: 'Divide il pane con me prima che con gli altri.'
        }
      },
      c3_titta: {
        nome: 'Titta', chiamata: 'Titta', ruolo: 'compagno di macchia', legame_iniziale: 0,
        impressioni: {
          bassa: 'Ride lo stesso, però si siede dall\'altra parte.',
          media: 'Ride di tutto, pure di me.',
          alta: 'Dove vado io viene lui, e non chiede a fare che.'
        }
      },
      c3_cosimo: {
        nome: 'Cosimo', chiamata: 'Cosimo', ruolo: 'compagno di macchia, ha moglie', legame_iniziale: 0,
        impressioni: {
          bassa: 'Parla con i cavalli. Con me, il meno possibile.',
          media: 'Ogni sera mi dice che domani torna a casa.',
          alta: 'Mi ha detto come si chiama la moglie.'
        }
      },
      c3_ciro: {
        nome: 'Mastro Ciro', chiamata: 'Mastro Cì', ruolo: 'forzato, comanda nel camerone', legame_iniziale: 0,
        impressioni: {
          bassa: 'Non mi guarda più. È peggio di quando mi guardava.',
          media: 'Mi tiene presente, come si tiene un arnese.',
          alta: 'Mi saluta con due dita. Agli altri, con uno.'
        }
      },
      c3_gerardo: {
        nome: 'Gerardo', chiamata: 'Gerà', ruolo: 'forzato, legato alla mia catena', legame_iniziale: 1,
        impressioni: {
          bassa: 'Dorme voltato dall\'altra parte, per quanto lo permette la catena.',
          media: 'Mi chiede scusa ogni volta che si muove.',
          alta: 'La notte tiene la catena con la mano, perché non faccia rumore e non mi svegli.'
        }
      },
      c3_aguzzino: {
        nome: 'L\'aguzzino', chiamata: 'Signor aguzzino', ruolo: 'guardia del bagno penale', legame_iniziale: 0,
        impressioni: {
          bassa: 'Quando mi tocca l\'anello, lo stringe.',
          media: 'Conosce il mio piede. La faccia, non so.',
          alta: 'Mi chiama per nome, e gli altri se ne accorgono.'
        }
      }
    },

    // =============================================================== tratti
    tratti: {
      carcerato: { nome: 'Conosco il carcere', descrizione: 'So dove le guardie non mettono le mani, a chi si risponde e quando conviene dormire.' }
    },

    // ============================================================= archivio
    archivio: {
      c3_arch_macchia: {
        titolo: 'Cinque furti', etichetta: 'documentato',
        testo: [
          'Il registro della Gran Corte criminale, trascritto da Basilide Del Zio nel 1903, elenca cinque fatti: 8 maggio 1852, territorio di Bella, in danno di Antonio Capuano e altri; 5 settembre 1852, Lorenzo Coletta, di Bella; 2 maggio 1853, territorio di Lavello, Giuseppe Nicola Lettini, di Trani, e Giovanni Pugliese, di Venosa; 3 maggio 1853, territorio di Montemilone, Benedetto Spaducci, di Maschito; 12 giugno 1853, un tentato furto a don Giovanni Giudice, di Melfi.',
          'Il 2 maggio furono presi due cavalli e altra roba, per 144 ducati e 70, con percosse. Il giorno dopo un cavallo e dieci ducati.',
          'Alcuni di questi furti sono detti commessi con violenza pubblica. Era un termine di legge: almeno tre persone riunite per delinquere, e almeno due armate.',
          'Il registro lo abbiamo letto nel libro di Del Zio, non in originale. La prima data non va d\'accordo con le altre carte: l\'8 maggio 1852 Crocco risulta ancora soldato a Gaeta, da dove scappò, secondo il processo, il 27 agosto. Non è un difetto della copia in rete: due trascrizioni diverse del libro danno lo stesso anno. Del Zio, però, mette quel furto dopo quelli del maggio 1853. Potrebbe essere un 1853 copiato male, ma è un\'ipotesi nostra. Lo storico Carmine Pinto conta furti e rapine modeste solo dal settembre 1852 al giugno 1853. Nel gioco la data del registro è rimasta, e il vecchio non la spiega.',
          'Estorsioni, sequestri o protettori, per questi due anni, non ne abbiamo trovati. Ettore Cinnella parla di un «ladruncolo casereccio», che agiva da solo o con pochi altri e senza delitti di sangue.'
        ],
        fonti: [DEL_ZIO + ', cap. I', INTERROGATORIO, CINNELLA, PINTO, 'Sentenza della Gran Corte speciale di Trani, 1832, per l\'art. 147 delle Leggi penali (Università di Bari)']
      },
      c3_arch_compagni: {
        titolo: 'Canio, Titta, Cosimo', etichetta: 'inventato',
        testo: [
          'Crocco scrive che alla macchia era con altri tre ricercati, e non ne dice i nomi. Secondo Pinto, dei soldati scappati con lui da Gaeta solo uno lo seguì in questa vita. Canio, Titta e Cosimo li abbiamo inventati noi, con il loro modo di fare.',
          'Sono inventati anche le scarpe da soldato, il fosso, gli ordini, la febbre di Canio, il fucile in meno e la discussione della sera.',
          'Che Lettini sia stato percosso è scritto nel registro. Chi lo colpì, e come, il registro letto da Del Zio non lo dice: nel gioco lo decide la partita.'
        ],
        fonti: [AUTOBIOGRAFIA, DEL_ZIO + ', cap. I', PINTO]
      },
      c3_arch_preso: {
        titolo: 'L\'arresto che manca', etichetta: 'controverso',
        testo: [
          'Quando e dove Crocco fu arrestato non l\'abbiamo trovato. Lui scrive soltanto: «Capitato nelle mani degli sgherri di Del Carretto fui condannato a grave pena e mandato al bagno penale.»',
          'Del Carretto, ministro di polizia, era stato cacciato dal Regno nel gennaio 1848: la notte del 26, racconta Luigi Settembrini, lo chiamarono a palazzo e lo imbarcarono così come si trovava. Può essere un modo di dire, per intendere la polizia dei Borbone.',
          'In rete si legge spesso che fu arrestato il 13 ottobre 1855. È la data della condanna. Nemmeno i due storici danno un giorno. Per Pinto lo scoprì e lo arrestò la gendarmeria, dopo i furti del 1853. Per Cinnella la fece franca per più di tre anni: vorrebbe dire quasi fino alla condanna.'
        ],
        fonti: [AUTOBIOGRAFIA, DEL_ZIO + ', cap. I', CINNELLA, PINTO, RICORDANZE + ', cap. XX']
      },
      c3_arch_condanna: {
        titolo: 'Diciannove anni di ferri', etichetta: 'documentato',
        testo: [
          'Il 13 ottobre 1855 la Gran Corte speciale della Basilicata, a Potenza, lo condannò per i cinque furti a diciannove anni di ferri. Finita la pena, avrebbe dovuto garantire per tre anni la propria buona condotta con cento ducati. In più, le spese.',
          'Il registro lo dice di ventitré anni. Ne aveva venticinque: forse è l\'età che aveva quando fu accusato, ma è un\'ipotesi nostra.',
          'Crocco, nel tempo, ha detto cose diverse. Nell\'autobiografia fu condannato per aver ucciso un vile. Il 31 gennaio 1861, davanti al giudice di Cerignola, parlò di diciotto anni, per l\'omicidio di un forestiero. Nel 1872, davanti ai giudici, confermò i furti.',
          'Il registro prova per che cosa fu condannato. Non basta, da solo, a provare che non avesse ucciso nessuno.',
          'Nell\'autobiografia, del resto, i furti ci sono. Alla macchia, scrive, si limitavano «a svaligiare i viandanti, rubar loro coi denari i cavalli». Subito dopo c\'è la «grave pena». Ma quando la spiega, una pagina più in là, i furti spariscono: era per aver ucciso un vile.',
          'Ancora nel 1979, nella Storia d\'Italia di Indro Montanelli, la condanna non è per furto: Crocco è «condannato per diserzione a vent\'anni di carcere».',
          'I nomi dei giudici non li abbiamo trovati. Che cosa disse in aula non lo sappiamo: le battute, le risate, il silenzio e l\'uomo che lo indica sono del gioco.'
        ],
        fonti: [DEL_ZIO + ', cap. I', INTERROGATORIO, DBI, AUTOBIOGRAFIA, MONTANELLI]
      },
      c3_arch_bagno: {
        titolo: 'Vivere ai ferri', etichetta: 'documentato',
        testo: [
          'La legge del Regno diceva che i condannati ai ferri lavoravano per lo Stato, nei bagni, con una catena ai piedi: da soli o legati a due a due.',
          'Carlo Poerio, prigioniero politico, in ferri dal 1851 al 1859, scrisse che la catena si chiudeva sull\'incudine e che gli aguzzini controllavano ogni giorno la bietta, il pezzo che ferma l\'anello. Luigi Settembrini, rinchiuso a Santo Stefano, racconta che il cibo di sempre erano le fave.',
          'Nessuna di queste pagine parla di Brindisi. Le abbiamo usate per farci un\'idea. Di Crocco, in quegli anni, si sa che era lì, che lavorava alla banchina e che due volte provò ad andarsene. Raccontò anche, lo riporta Pinto, che i detenuti si dividevano per provincia, e che quelli della Basilicata e i napoletani si odiavano a morte.',
          'Negli anni Cinquanta dell\'Ottocento, scrive Pinto, il castello svevo di Brindisi, sul porto, era una prigione temibile, e Crocco era rinchiuso lì.',
          'Nel suo libro Crocco qui tace. Scrive che lo mandarono «al bagno penale»: quale fosse, quanto ci restò e come ci si viveva, no. Tace anche nell\'intervista di Portoferraio. Gli chiedono da quanti anni è in carcere, e risponde «Trentotto»: conta dal 1864, e gli anni di Brindisi non li nomina.'
        ],
        fonti: ['Leggi penali del 1819, art. 8, in una scheda del Museo delle Genti d\'Abruzzo', POERIO, 'Luigi Settembrini, Ricordanze della mia vita, notizie sull\'ergastolo di Santo Stefano', INTERROGATORIO, PINTO, AUTOBIOGRAFIA, 'Intervista a Crocco in R. Ribolla, Voci dall\'ergastolo, 1903']
      },
      c3_arch_camerone: {
        titolo: 'Gerardo, Mastro Ciro, l\'aguzzino', etichetta: 'inventato',
        testo: [
          'Nomi di compagni di pena di Crocco non ne abbiamo trovati. Gerardo, Mastro Ciro e questa guardia non sono mai esistiti.',
          'Sono inventati anche la lima, le bastonate, il nome chiesto alla banchina, il ragazzo delle due pecore e tutto ciò che accade nel camerone. Crocco, di quegli anni, non ha scritto quasi niente.'
        ],
        fonti: []
      },
      c3_arch_tentativo: {
        titolo: '19 luglio 1856', etichetta: 'documentato',
        testo: [
          'Quel giorno Crocco tentò di evadere dal bagno di Brindisi. Il 2 ottobre la Commissione militare gli aggiunse un anno e mezzo. Lo riferisce Del Zio, e Crocco lo ammise nel 1872.',
          'Nell\'autobiografia di questo tentativo non c\'è una parola.',
          'Come ci abbia provato, con chi, e perché non gli riuscì, non lo sappiamo. Il cortile, l\'ora e il modo in cui va a finire sono del gioco.'
        ],
        fonti: [DEL_ZIO + ', cap. I', INTERROGATORIO, AUTOBIOGRAFIA]
      },
      c3_arch_fontana: {
        titolo: 'Il muro del giardino', etichetta: 'controverso',
        testo: [
          'Che sia evaso il 13 dicembre 1859, o la notte dopo, è documentato. Sul come ci sono due racconti che non stanno insieme. Il primo è suo: nel 1872 disse che lavorava alla banchina, che lo mandarono a prendere l\'acqua con un soldato del 12° cacciatori, e che scavalcò il muro di un giardino.',
          'Il secondo è di Pinto, che cita un atto spedito da Foggia il 21 dicembre 1859. Dopo una rissa Crocco finì in cella di sicurezza con altri quattro: insieme aprirono un buco nel muro e scapparono, nella notte tra il 13 e il 14. Anche Del Zio scrive che fuggì con altri detenuti, e dà il 13. Nel gennaio 1861, invece, Crocco disse al giudice di Cerignola di essere evaso «da marzo del decorso anno», cioè nel marzo 1860: nessun\'altra carta che abbiamo letto lo conferma.',
          'L\'accusa sosteneva che ci fosse stata violenza, e Crocco lo negava. Cinnella dice soltanto che riuscì a scappare.',
          'E il libro? Niente fontana, niente muro, niente data. C\'è solo una mezza frase, «guadagnandomi la libertà con altro sangue». Ai giudici aveva detto senza violenza.',
          'Della catena, in quel racconto, non si parla. Le domande del signore, le chiacchiere col soldato, il secchio in faccia e i quattro soldati col coltello sono del gioco.'
        ],
        fonti: [INTERROGATORIO, DEL_ZIO + ', cap. I', DBI, CINNELLA, PINTO, AUTOBIOGRAFIA]
      },
      c3_arch_monticchio: {
        titolo: 'Un inverno nel bosco', etichetta: 'controverso',
        immagine: {
          src: 'img/epoca/carta_vulture_dettaglio.jpg',
          alt: 'Dettaglio di carta antica: il Vulture con Rionero e Melfi, il fiume Ofanto e il confine con la Puglia.',
          didascalia: 'Il Vulture, con Monticchio e Rionero, circa 1868 (dettaglio).',
          credito: 'Atlante Vallardi, circa 1868 (dettaglio). Beinecke Library / Wikimedia Commons, pubblico dominio.'
        },
        testo: [
          '«Per tutta l\'invernata stetti nascosto nel bosco di Monticchio», disse Crocco ai giudici nel 1872. Del Zio aggiunge i boschi di Lagopesole. Altri testimoni non ne conosciamo.',
          'La carta è di qualche anno dopo.'
        ],
        fonti: [INTERROGATORIO, DEL_ZIO + ', cap. I', 'Atlante Vallardi, Milano, circa 1868']
      },
      c3_arch_pieghe: {
        titolo: 'Quello che il vecchio aggiunge', etichetta: 'inventato',
        testo: [
          'In questo capitolo il vecchio può raccontarsi più grande di quanto dicano le carte. Le aggiunte le abbiamo scritte noi: non sono parole di Crocco, e nessuna fonte le riporta. Qui sotto ci sono quelle di questa partita, se ce ne sono.',
          { se: { flag: 'c3_intatto' }, testo: 'Nessuno tocca Lettini. Il registro dice che il 2 maggio 1853 fu percosso.' },
          { se: { scelto: ['c3_sera', 'cavallo'] }, testo: 'Il cavallo riportato a Lettini. Il registro segna due cavalli rubati, e di uno restituito non parla.' },
          { se: { scelto: ['c3_potenza', 'vile'] }, testo: 'Il vile ucciso, detto in faccia ai giudici del 1855. Che la condanna fosse per aver ucciso un vile Crocco lo scrive davvero, nell\'autobiografia. Il registro la dà per cinque furti, e nel 1872 è lui a confermarlo. La scena in aula è nostra.' },
          { se: { scelto: ['c3_fontana', 'sangue'] }, testo: 'I quattro soldati e il coltello. Nell\'autobiografia Crocco parla di libertà guadagnata «con altro sangue», senza spiegare. Nel 1872 disse che il soldato era uno solo, e che non ci fu violenza.' },
          { se: { episodio: 'c3_ep_vedova' }, testo: 'La vedova e i denari lasciati sulla soglia. Per quegli anni non abbiamo trovato nessuno che lo racconti, nemmeno Crocco. Anche i mucchi divisi per terra con i compagni sono nostri.' }
        ],
        fonti: [DEL_ZIO + ', cap. I', INTERROGATORIO, AUTOBIOGRAFIA]
      },
      c3_arch_gancio: {
        titolo: 'La strada di casa', etichetta: 'inventato',
        testo: [
          'Che Crocco, quell\'inverno, sia sceso fino alla casa del padre non lo dice nessuna fonte. La porta e il gancio sono nostri, come nel primo capitolo.',
          'Sono nostri anche il pastore che si leva le scarpe e l\'anello rotto con una pietra. Del viaggio da Brindisi al Vulture, Crocco non racconta niente.'
        ],
        fonti: []
      },
      c3_arch_sessanta: {
        titolo: 'Di nuovo sulla strada, 1860', etichetta: 'documentato',
        testo: [
          'La sentenza del 1872 gli attribuisce, per quei mesi: 14 maggio, tre cavalli tolti a Gennaro Fortunato, vicino a Lavello; 24 maggio, un furto con violenza al canonico Domenico Rapolla; 18 giugno, il sequestro del canonico Vincenzo Mugnolo, per averne denaro; 27 giugno, uno scontro armato con la forza pubblica vicino a Venosa, e il tentato omicidio di Sebastiano Matone; 14 luglio, il sequestro di Michele Anastasia, di Ripacandida; 2 agosto, vicino a Ferrandina, un cavallo tolto ai fratelli Giuseppe e Carlo Perretta, che la sentenza, come la leggiamo, chiama quasi sempre Perrella; 5 agosto, a Salandra, viveri estorti a Giovanni Spaziante. E poi biglietti di minaccia, per averne soldi, a Pasquale Anastasia, Michele Fusco, Donato e Pasquale Perrella.',
          'Gli storici aggiungono qualcosa. Un massaro di Fortunato, Francesco Libutti, testimoniò che Crocco i tre cavalli li restituì: lo riporta Cinnella. I Perretta, secondo l\'atto d\'accusa, i briganti volevano sequestrarli, e quelli scapparono sotto le fucilate. Per Pinto il sequestro di Mugnolo è del 24 giugno, lo scontro di Venosa di due giorni dopo, e in quei mesi ci fu anche un primo omicidio, di cui non dice altro. Ad agosto presero anche Francesco Megale, di Ferrandina: per Pinto lo lasciarono il 14, nella sentenza il fatto è del 21.',
          'Il verdetto, nella trascrizione che abbiamo, mette nel 1860 anche uno scontro sul Vulture, il 16 aprile, con più di dieci uomini. Ma l\'accusa parlava di truppe regie, guardia nazionale e «reazioni del Melfese»: sono cose dell\'aprile 1861. Crediamo che la data sia sbagliata, e nel gioco non c\'è. Nei due storici il primo scontro del 1860 è quello di giugno, e la battaglia vicino a Rionero è del 16 aprile 1861.',
          'Quanti fossero dipende da chi racconta. Crocco disse ai giudici «altri due compagni», Vincenzo d\'Amato e Michele Di Biase, e per due di quei fatti anche la sentenza parla di tre persone. Del Zio scrive invece che era già «capo di una prima banda», quasi tutta di coloni del bosco Lagopesole. Cinnella parla di tre, a cui poi se ne unirono altri; Pinto di sette. Le parole che scambiano nel gioco, e il garzone con le mani alzate, sono inventati.',
          'Resta Gennaro Fortunato, di Rionero. Qui è un derubato, e secondo un\'altra accusa gli tolsero un cavallo anche nel 1863. Per Pinto era lo zio dello scrittore Giustino Fortunato e il capo del partito borbonico in provincia; Crocco da ragazzo aveva lavorato per la famiglia, e nel settembre del 1860 Pinto chiama già Gennaro il suo «antico protettore». Per Cinnella, in quei mesi, è soltanto uno dei derubati. I fratelli Fortunato furono arrestati nel dicembre 1861 come protettori di Crocco, e poi prosciolti.'
        ],
        fonti: [SENTENZA, DEL_ZIO + ', cap. I e documento I', INTERROGATORIO, DBI, CINNELLA, PINTO]
      }
    },

    // =============================================================== schede
    schede: {
      c3_potenza: {
        nome: 'Potenza', tipo: 'luogo', etichetta: 'documentato', nomi: ['Potenza'],
        testo: ['Il capoluogo della Basilicata. Qui stava la Gran Corte, il tribunale che giudicava i delitti più gravi della provincia.'],
        immagine: disegno('c3_potenza', 'Una città di case fitte in cima a un\'altura, con una strada che sale.')
      },
      c3_brindisi: {
        nome: 'Brindisi', tipo: 'luogo', etichetta: 'documentato', nomi: ['Brindisi'],
        testo: [
          'Città di mare, in Puglia. Secondo lo storico Carmine Pinto, a metà dell\'Ottocento il castello svevo, sul porto, era una prigione, e Crocco era rinchiuso lì.',
          'C\'è anche un paese lucano che si chiama Brindisi di Montagna, e a volte i due vengono confusi.'
        ],
        immagine: disegno('c3_brindisi', 'Un castello massiccio con le torri rotonde, affacciato sull\'acqua di un porto.')
      },
      c3_bagno: {
        nome: 'Il bagno penale e i ferri', tipo: 'cosa', etichetta: 'documentato', nomi: ['bagno penale', 'anni di ferri', 'ai ferri'],
        testo: [
          'Bagno era il nome delle galere dove si scontava la pena dei ferri: lavori faticosi per lo Stato, con una catena ai piedi.',
          'Un condannato poteva portarla da solo, oppure essere legato a un altro.'
        ],
        immagine: disegno('c3_bagno', 'Una catena con due anelli aperti, posata su un pavimento di pietra.')
      },
      c3_gendarmi: {
        nome: 'La gendarmeria', tipo: 'cosa', etichetta: 'documentato', nomi: ['gendarmi', 'gendarme'],
        testo: ['I soldati che nel Regno facevano da polizia: davano la caccia ai ladri, ai disertori e ai ricercati. Il servizio durava otto anni.'],
        immagine: disegno('c3_gendarmi', 'Due cavalli sellati legati davanti a una caserma di campagna, con due fucili appoggiati al muro.')
      },
      c3_monticchio: {
        nome: 'Monticchio', tipo: 'luogo', etichetta: 'documentato', nomi: ['Monticchio'],
        testo: [
          'Due laghi, un\'abbazia e un grande bosco sul monte Vulture, non lontano da Rionero.',
          'L\'incisione è del 1877, ed è la veduta di un artista.'
        ],
        immagine: {
          src: 'img/epoca/monticchio_stampa_1877.jpg',
          alt: 'Incisione ottocentesca dei laghi di Monticchio tra boschi e rupi, con due figure su un sentiero.',
          didascalia: 'I laghi di Monticchio, nel Vulture, in una stampa del 1877.',
          credito: 'Edmund Kanoldt, incisione da J. Gourdault, L\'Italie, 1877. Wikimedia Commons, pubblico dominio.'
        }
      },
      c3_corte: {
        nome: 'La Gran Corte', tipo: 'cosa', etichetta: 'documentato', nomi: ['Gran Corte speciale', 'Gran Corte criminale', 'Gran Corte'],
        testo: ['Il tribunale che nel Regno giudicava i delitti gravi. Per certi reati, come i furti commessi in gruppo e con le armi, si riuniva in una forma particolare e si chiamava speciale.'],
        immagine: disegno('c3_corte', 'Un banco di tribunale vuoto, alto, con un crocifisso e un campanello.')
      },
      c3_del_carretto: {
        nome: 'Del Carretto', tipo: 'persona', etichetta: 'documentato', nomi: ['Del Carretto'],
        testo: ['Ministro di polizia di Ferdinando II. Nel gennaio 1848 il re lo cacciò dal Regno.'],
        immagine: disegno('c3_del_carretto', 'Una scrivania da ministro con molti fascicoli chiusi e una sedia vuota.')
      },
      c3_capuano: {
        nome: 'Antonio Capuano', tipo: 'persona', etichetta: 'documentato', nomi: ['Antonio Capuano', 'Capuano'],
        testo: ['Il primo nome nel registro dei furti: fu derubato, dice il registro, l\'8 maggio 1852, dalle parti di Bella, insieme ad altri. Di lui non sappiamo altro.'],
        immagine: disegno('c3_capuano', 'Un cappello e una bisaccia vuota sul bordo di una strada di campagna.')
      },
      c3_lettini: {
        nome: 'Giuseppe Nicola Lettini', tipo: 'persona', etichetta: 'documentato', nomi: ['Giuseppe Nicola Lettini', 'Lettini'],
        testo: ['Un uomo di Trani, in Puglia. Fu derubato e percosso il 2 maggio 1853, dalle parti di Lavello. Che mestiere facesse non lo abbiamo trovato.'],
        immagine: disegno('c3_lettini', 'Un uomo di spalle che si rialza da terra su una strada, con una mano alla testa.')
      },
      c3_canio: {
        nome: 'Canio', tipo: 'persona', etichetta: 'inventato', nomi: ['Canio'],
        testo: ['Personaggio inventato dal gioco. Crocco scrive che alla macchia aveva tre compagni, ma non dice chi fossero.'],
        immagine: disegno('c3_canio', 'Un uomo anziano dalla barba corta, seduto contro un albero, che guarda in basso.')
      },
      c3_titta: {
        nome: 'Titta', tipo: 'persona', etichetta: 'inventato', nomi: ['Titta'],
        testo: ['Personaggio inventato dal gioco. Titta è un modo di dire Giovanni Battista.'],
        immagine: disegno('c3_titta', 'Un giovane che ride, con un fucile di traverso sulle spalle.')
      },
      c3_cosimo: {
        nome: 'Cosimo', tipo: 'persona', etichetta: 'inventato', nomi: ['Cosimo'],
        testo: ['Personaggio inventato dal gioco: un contadino finito alla macchia, che vorrebbe tornare a casa.'],
        immagine: disegno('c3_cosimo', 'Un contadino magro con una mano sul muso di un cavallo.')
      },
      c3_gerardo: {
        nome: 'Gerardo', tipo: 'persona', etichetta: 'inventato', nomi: ['Gerardo'],
        testo: ['Personaggio inventato dal gioco: un giovane mulattiere, legato alla stessa catena di Crocco.'],
        immagine: disegno('c3_gerardo', 'Un ragazzo magro seduto sulla paglia, che tiene in mano la propria catena.')
      },
      c3_ciro: {
        nome: 'Mastro Ciro', tipo: 'persona', etichetta: 'inventato', nomi: ['Mastro Ciro'],
        testo: ['Personaggio inventato dal gioco: il detenuto che comanda agli altri detenuti.'],
        immagine: disegno('c3_ciro', 'Un uomo grasso e calmo seduto sotto una finestra con le sbarre.')
      },
      c3_aguzzino: {
        nome: 'L\'aguzzino', tipo: 'cosa', etichetta: 'documentato', nomi: ['aguzzino', 'aguzzini'],
        testo: [
          'Oggi si dice di chi tormenta gli altri. Allora era un mestiere: la guardia che nel bagno penale sorvegliava i forzati e le loro catene.',
          'Quello che parla nel gioco è inventato.'
        ],
        immagine: disegno('c3_aguzzino', 'Una guardia di mezza età, china, che controlla l\'anello alla caviglia di un forzato.')
      },
      c3_bietta: {
        nome: 'La bietta', tipo: 'cosa', etichetta: 'documentato', nomi: ['bietta'],
        testo: ['Il cuneo di ferro che teneva chiuso l\'anello intorno alla caviglia. Le guardie controllavano ogni giorno che fosse al suo posto.'],
        immagine: disegno('c3_bietta', 'Un anello di ferro visto da vicino, chiuso da un cuneo ribattuto.')
      },
      c3_poerio: {
        nome: 'Carlo Poerio', tipo: 'persona', etichetta: 'documentato', nomi: ['Carlo Poerio'],
        testo: ['Prigioniero politico, in ferri dal 1851 al 1859. Descrisse la vita dei forzati in una lettera al Times, il giornale di Londra.'],
        immagine: disegno('c3_poerio', 'Un tavolino con una lettera scritta fitta, e accanto un pezzo di catena.')
      },
      c3_damato: {
        nome: 'Vincenzo d\'Amato', tipo: 'persona', etichetta: 'documentato', nomi: ['Vincenzo d\'Amato', 'D\'Amato', 'd\'Amato'],
        testo: ['Uno dei compagni di Crocco nel 1860. Il nome lo fece Crocco stesso, interrogato dai giudici. Le parole che dice nel gioco sono inventate.', 'Al suo posto Del Zio nomina Vincenzo Mastronardi, di Ferrandina. Che fossero la stessa persona lo scriveva già Gaetano Laviano, di Pescopagano, nel maggio 1861: «Vincenzo Mastronardi, comunemente d\'Amato di Ferrandina», barbiere. Del Zio ristampa la sua relazione tra i documenti, ma non lo fa notare. Marco Monnier, nel 1862, parla di un Vincenzo Nardi di Ferrandina che si faceva chiamare D\'Amati. Anche per lo storico Ettore Cinnella è lo stesso uomo: Mastronardi, barbiere, evaso di prigione, a un certo punto si fece chiamare D\'Amato.'],
        immagine: disegno('c3_damato', 'Un uomo col fucile a tracolla, visto di tre quarti, il cappello calato.')
      },
      c3_di_biase: {
        nome: 'Michele Di Biase', tipo: 'persona', etichetta: 'documentato', nomi: ['Michele Di Biase', 'Di Biase'],
        testo: ['Di Ripacandida, uno dei compagni di Crocco nel 1860. In qualche carta è scritto De Biase. Quello che fa e dice nel gioco è inventato.'],
        immagine: disegno('c3_di_biase', 'Un uomo robusto che tiene le redini di tre cavalli.')
      },
      c3_fortunato: {
        nome: 'Gennaro Fortunato', tipo: 'persona', etichetta: 'documentato', nomi: ['Gennaro Fortunato'],
        testo: ['Il 14 maggio 1860 gli furono tolti tre cavalli, nel territorio di Lavello. Era un signore di Rionero, il paese di Crocco. Un suo massaro disse al processo che i cavalli erano stati restituiti.',
          'Per lo storico Carmine Pinto era lo zio dello scrittore Giustino Fortunato, e un protettore di Crocco.'],
        immagine: disegno('c3_fortunato', 'Tre cavalli sellati, senza cavalieri, fermi su una strada bianca.')
      }
    },

    // ================================================================= nodi
    nodi: {

      // ------------------------------------------------------------ cornice
      c3_apertura: {
        tipo: 'narrazione', luogo: 'Portoferraio, il carcere', anno: 'primi anni del Novecento', titolo: 'Le scarpe del signore',
        immagine: vignetta('portoferraio'),
        effetti: [{ archivio: 'arch_cornice' }, { archivio: 'arch_autobiografia' }],
        testo: [
          'Stamattina il signore col quaderno ha le scarpe nuove. Si siede e le tira sotto lo sgabello, come se gliele potessi rubare.',
          'Sul tavolo ha posato un pacchetto di tabacco. Non dice per chi è. Io non chiedo.',
          { se: { flag: 'c2_versione_onore' }, testo: 'In cima alla pagina c\'è ancora la storia di ieri, mia sorella e l\'uomo che la offese. Ci ha fatto accanto un segno a matita.' },
          { se: { flag: 'c2_versione_gendarmi' }, testo: 'In cima alla pagina ci sono ancora i due gendarmi di ieri. Ci ha fatto accanto un segno a matita.' },
          { se: { flag: 'c2_versione_furti' }, testo: 'In cima alla pagina ci sono ancora i furti. Ieri glieli ho detti io, e si vede che non sa se crederci.' },
          '«Eravamo alla diserzione», dice. «La divisa l\'aveva buttata. Oggi viene la parte dei furti.» La parola la dice piano, guardando il pennino.',
          'A quegli anni ci ripenso di notte. Molto se n\'è andato, e quello che manca ce lo metto io. Ogni volta mi ci trovo un poco più alto.'
        ],
        prossimo: 'c3_mappa'
      },

      c3_mappa: {
        tipo: 'mappa', luogo: 'Portoferraio, il carcere', anno: 'primi anni del Novecento', titolo: 'Otto anni',
        immagine: vignetta('portoferraio'),
        testo: [
          { se: { non: { uno: [{ episodio: 'c3_ep_fosso' }, { episodio: 'c3_ep_ferri' }, { episodio: 'c3_ep_fontana' }] } }, testo: 'Otto anni: la macchia, la galera, la fuga. Il signore vorrebbe cominciare dal bosco. A me stanotte è venuto in mente un muro.' },
          { se: { tutti: [{ uno: [{ episodio: 'c3_ep_fosso' }, { episodio: 'c3_ep_ferri' }, { episodio: 'c3_ep_fontana' }] }, { qualita: ['ombra', '<=', 1] }] }, testo: 'Il signore aspetta con la penna alzata. Nella cartella ha i fogli del tribunale, e ogni tanto ci guarda dentro.' },
          { se: { tutti: [{ uno: [{ episodio: 'c3_ep_fosso' }, { episodio: 'c3_ep_ferri' }, { episodio: 'c3_ep_fontana' }] }, { qualita: ['ombra', '>', 1] }] }, testo: 'Il signore ha tirato una riga in mezzo alla pagina. A sinistra scrive quello che dico io. A destra copia dai fogli del tribunale, e non dice niente.' },
          { se: { tutti: [{ episodio: 'c3_ep_potenza' }, { episodio: 'c3_ep_fontana' }] }, testo: 'Il mare, dalla finestra, si è fatto scuro. Se dico basta, per oggi basta.' }
        ],
        episodi: [
          { id: 'c3_ep_fosso', titolo: 'Faccia a terra', nota: 'Alla macchia in quattro, con le scarpe del re.', vai: 'c3_scarpe', obbligato: true },
          { id: 'c3_ep_cavalli', titolo: 'Due cavalli', nota: 'La prima volta che comando io.', vai: 'c3_cavalli', obbligato: true, dopo: ['c3_ep_fosso'] },
          { id: 'c3_ep_potenza', titolo: 'Di anni ventitré', nota: 'Un cancelliere legge, e io sto in piedi.', vai: 'c3_preso', obbligato: true, dopo: ['c3_ep_cavalli'] },
          { id: 'c3_ep_vedova', titolo: 'La vedova', nota: 'Che cosa ne facevo, dei denari.', vai: 'c3_vedova', dopo: ['c3_ep_cavalli'], se: { qualita: ['ombra', '>', 1] } },
          { id: 'c3_ep_ferri', titolo: 'L\'anello', nota: 'Brindisi, il bagno penale.', vai: 'c3_ferri' },
          { id: 'c3_ep_lima', titolo: 'Lo straccio', nota: 'Una cosa da nascondere, e un nome da fare.', vai: 'c3_lima', dopo: ['c3_ep_ferri'] },
          { id: 'c3_ep_luglio', titolo: 'Il cortile', nota: 'Una notte di luglio, con la porta aperta.', vai: 'c3_luglio', dopo: ['c3_ep_lima'] },
          { id: 'c3_ep_fontana', titolo: 'L\'acqua', nota: 'Mi mandano a riempire un secchio.', vai: 'c3_fontana', obbligato: true },
          { id: 'c3_ep_gancio', titolo: 'Il gancio', nota: 'Il bosco, la casa di mio padre, e di nuovo la strada.', vai: 'c3_fuga', dopo: ['c3_ep_fontana', 'c3_ep_cavalli'] }
        ],
        esci: 'Gli dico che per oggi basta',
        prossimo: [{ se: { qualita: ['ombra', '>', 1] }, vai: 'c3_due_colonne' }, { vai: 'c3_una_colonna' }]
      },

      // --------------------------------------- c3_ep_fosso, «Faccia a terra»
      c3_scarpe: {
        tipo: 'scelta', luogo: 'Nei boschi, in Basilicata', anno: '1852', titolo: 'Le scarpe del re',
        immagine: vignetta('c3_macchia'),
        effetti: [{ incontra: 'c3_canio' }, { incontra: 'c3_titta' }, { incontra: 'c3_cosimo' }],
        testo: [
          'La divisa l\'avevo buttata. Le scarpe no: erano le migliori che avevo mai avuto. Avevo ventidue anni, e i gendarmi mi cercavano.',
          'Nel bosco trovai altri tre che scappavano come me. Canio era il più vecchio, e comandava lui. Titta rideva sempre, anche con la bocca piena. Cosimo aveva moglie, e ogni sera diceva che il giorno dopo tornava a casa.',
          'Canio mi guardò i piedi. «Con quelle ti prendono», disse. «Dove passi tu, nel fango ci resta scritto soldato.»'
        ],
        opzioni: [
          { id: 'tengo', etichetta: 'Me le tengo',
            testo: ['«E allora cammina davanti a Cosimo», disse Canio. A Cosimo diede una frasca, per cancellare dove passavo io. Però chi ci incontrava guardava le scarpe, e si faceva da parte prima.'],
            effetti: [{ qualita: ['paura', 1] }] },
          { id: 'scambio', etichetta: 'Le cambio con quelle di un pastore',
            testo: ['Un pastore mi diede le sue, due pezzi di cuoio legati con lo spago, e si prese le mie, tutto contento. Che se lo fermavano con quelle ai piedi il guaio era suo ci pensai dopo. Non glielo tornai a dire.'],
            effetti: [{ memoria: 'Un pastore contento, con le mie scarpe ai piedi.' }] },
          { id: 'rovino', etichetta: 'Stacco i tacchi col coltello',
            testo: ['Ci misi un\'ora. Mi dispiaceva, erano fatte bene. Titta rideva. Canio invece mi passò il pane, e fino a quel momento non me l\'aveva offerto.'],
            effetti: [{ legame: ['c3_canio', 1] }, { qualita: ['banda', 1] }] }
        ],
        prossimo: 'c3_strada'
      },

      c3_strada: {
        tipo: 'ordine_ricevuto', da: 'c3_canio', luogo: 'Territorio di Bella, in Basilicata', anno: '8 maggio 1852, dice il registro', titolo: 'Faccia a terra',
        immagine: vignetta('c3_strada'),
        testo: [
          '«Otto maggio 1852», legge il signore dal registro. «Però al processo dissero che lei scappò ad agosto.» E allora che volete da me, gli dico. La data l\'hanno scritta loro.',
          'Bella è un paese. Io ne conosco solo la strada, e solo da dentro un fosso.',
          'Non mangiavamo dal giorno prima. In quattro avevamo due fucili. Passava gente a gruppi, e Canio li lasciava andare: troppi, troppo svelti, troppo poveri. Poi mi toccò la spalla.'
        ],
        ordine: 'Esci tu per primo, che hai la voce da caporale. Dici faccia a terra, e non dici altro.',
        esecuzioni: [
          { id: 'solo_quello', fatto: 'obbedito', etichetta: 'Esco e dico: «Faccia a terra»',
            testo: ['Mi venne fuori la voce della caserma. Si buttarono giù tutti insieme, come le reclute. Gli altri tre presero quello che c\'era. A raccontarlo ci metto di più.'],
            effetti: [{ qualita: ['paura', 1] }] },
          { id: 'educato', fatto: 'a_modo_tuo', etichetta: 'Dico anche che non gli facciamo niente',
            testo: ['«Faccia a terra», dissi, «che non vi si fa niente.» Uno alzò la testa, per vedere chi era che parlava così. Mi guardò bene. Poi la rimise giù.'],
            effetti: [{ qualita: ['cuore', 1] }] },
          { id: 'titta', fatto: 'disobbedito', etichetta: 'Non mi muovo, e do di gomito a Titta',
            testo: ['Le gambe non mi andavano. Diedi di gomito a Titta, e Titta era già fuori che urlava. Uno restò in piedi, forse non aveva capito, e Titta lo buttò giù col calcio del fucile. Io uscii per ultimo.'],
            effetti: [{ legame: ['c3_canio', -1] }] }
        ],
        rapporto: {
          domanda: 'Ti hanno visto in faccia? E dimmi le cose come stanno.',
          risposte: [
            { id: 'no', detto: 'verita', se: { fatto: ['c3_strada', 'obbedito'] }, etichetta: '«No. Guardavano per terra.»',
              testo: ['Canio fece sì con la testa. «Allora sai lavorare», disse. Lui lo chiamava così, lavorare.'],
              effetti: [{ legame: ['c3_canio', 2] }, { qualita: ['banda', 1] }] },
            { id: 'uno', detto: 'verita', se: { fatto: ['c3_strada', 'a_modo_tuo'] }, etichetta: '«Uno sì. Mi ha guardato bene.»',
              testo: ['Canio sputò per terra. Ci fece camminare tutta la notte, e la notte dopo ancora. Cosimo aveva i piedi aperti, e sapeva di chi era la colpa. Però dietro non ci venne nessuno.'],
              effetti: [{ legame: ['c3_cosimo', -1] }, { qualita: ['testa', 1] }] },
            { id: 'nessuno', detto: 'bugia', se: { fatto: ['c3_strada', 'a_modo_tuo'] }, etichetta: '«No. Stavano tutti giù.»',
              testo: ['«Bravo», disse Canio, e quella notte ci fermammo a dormire. Io dormii poco. Pensavo a quella testa che si alzava.'],
              effetti: [{ flag: 'c3_riconosciuto' }, { memoria: 'Un uomo a terra che alza la testa e mi guarda.' }] },
            { id: 'titta_vero', detto: 'verita', se: { fatto: ['c3_strada', 'disobbedito'] }, etichetta: '«No. È uscito Titta, non io.»',
              testo: ['«L\'ho visto», disse Canio. «Volevo sentire se me lo dicevi.» Quella sera a me toccò mezza razione, e l\'altra mezza la diede a Titta.'],
              effetti: [{ legame: ['c3_titta', 1] }, { qualita: ['testa', 1] }] },
            { id: 'insieme', detto: 'bugia', se: { fatto: ['c3_strada', 'disobbedito'] }, etichetta: '«No. Siamo usciti insieme.»',
              testo: ['Titta per un momento smise di ridere. Canio aveva visto tutto, dal fosso, e non disse niente. Però da quel giorno a prendere l\'acqua mandò sempre me.'],
              effetti: [{ legame: ['c3_canio', -1] }, { legame: ['c3_titta', -1] }, { qualita: ['testa', -1] }] }
          ]
        },
        prossimo: 'c3_mappa'
      },

      // ------------------------------------------ c3_ep_cavalli, «Due cavalli»
      c3_cavalli: {
        tipo: 'ordine_dato', luogo: 'Territorio di Lavello, in Basilicata', anno: '2 maggio 1853', titolo: 'Due cavalli',
        immagine: vignetta('c3_strada'),
        effetti: [{ memoria: 'Il pagliaio vuoto, e un fucile in meno.' }],
        testo: [
          'Con la neve Canio prese la febbre. Lo mettemmo in un pagliaio, e una mattina il pagliaio era vuoto. Mancava anche uno dei due fucili. Restammo in tre, e la sera si stava zitti, ad aspettare che qualcuno dicesse dove si andava. Una sera lo dissi io.',
          { se: { tratto: 'comandare' }, testo: 'Mi ricordai del fiume, di quand\'ero ragazzo. Bastava parlare per primo. Solo che lì c\'era uno da tirare fuori.' },
          'A maggio stavamo in un fosso, dalle parti di Lavello. Venivano in due, con due cavalli: Giuseppe Nicola Lettini, di Trani, e Giovanni Pugliese, di Venosa. I nomi li ho imparati dopo, da un cancelliere.',
          'Titta era il più svelto, e menare gli piaceva: me l\'aveva detto lui, ridendo. Cosimo le bestie le calmava con la voce, ma davanti a un uomo gli tremava la mano. E su quella strada poteva sempre passare gente.'
        ],
        persone: ['c3_titta', 'c3_cosimo', 'io'],
        compiti: [
          { id: 'cavalli', etichetta: 'prendere i cavalli', frase: 'prendi i cavalli', frase_io: 'prendo i cavalli', unico: true },
          { id: 'uomini', etichetta: 'tenere fermi gli uomini', frase: 'tieni fermi gli uomini', frase_io: 'tengo fermi gli uomini', unico: true },
          { id: 'strada', etichetta: 'guardare la strada', frase: 'resti a guardare la strada', frase_io: 'resto a guardare la strada', unico: true },
          { id: 'roba', etichetta: 'prendere la roba', frase: 'prendi la roba', frase_io: 'prendo la roba', unico: true }
        ],
        modi: [
          { id: 'mani', etichetta: 'senza toccare nessuno', frase: 'e non si tocca nessuno' },
          { id: 'svelto', etichetta: 'in fretta', frase: 'e fai presto' }
        ],
        obbligatori: ['cavalli', 'uomini'],
        repliche: {
          c3_titta: {
            cavalli: '«I cavalli. Va bene.» Gli dispiace, si vede.',
            uomini: '«Ci penso io.» E si sputa sulle mani.',
            strada: '«A guardare? Io mi annoio, a guardare.»',
            roba: '«La roba!», dice, e ride.'
          },
          c3_cosimo: {
            cavalli: 'Fa sì con la testa. Sta già guardando le bestie.',
            uomini: '«Io?» Prende il fucile come se scottasse.',
            strada: '«Da lassù si vede bene», dice. È già mezzo girato.',
            roba: '«Prendo solo i denari», dice.'
          }
        },
        esiti: [
          // Il vecchio si ricorda ubbidito, o temuto: nel racconto nessuno tocca Lettini. Il registro dice altro.
          { se: { uno: [
              { tutti: [{ assegna: { c3_titta: 'uomini' } }, { modo: { c3_titta: 'mani' } }, { qualita: ['banda', '>', 1] }] },
              { tutti: [{ assegna: { io: 'uomini' } }, { qualita: ['paura', '>', 1] }] }
            ] },
            testo: [
              { se: { assegna: { c3_titta: 'uomini' } }, testo: 'Titta tenne il fucile basso. Lettini gli disse qualcosa, non so che, e Titta si voltò verso di me. Feci no con la testa. Lui sputò per terra e lasciò stare. A quel tempo mi stavano a sentire.' },
              { se: { assegna: { io: 'uomini' } }, testo: 'Dissi faccia a terra, e basta. Pugliese si buttò giù. Lettini mi guardò in faccia, poi guardò i cavalli, e si mise giù pure lui. Non dovetti alzare la mano.' },
              'Me lo ricordo così. Il signore non scrive. Dice: «Ne è sicuro?», e intanto cerca un foglio.'
            ],
            effetti: [{ flag: 'c3_intatto' }, { qualita: ['ombra', 1] }, { memoria: 'Lettini che si mette giù da solo. Io me lo ricordo così.' }],
            prossimo: 'c3_carte_macchia' },
          // Titta agli uomini
          { se: { assegna: { c3_titta: 'uomini' } },
            testo: [
              { se: { modo: { c3_titta: 'mani' } }, testo: 'Titta per un po\' ubbidì. Poi Lettini gli disse qualcosa, non so che, e Titta girò il fucile dalla parte del legno. Glielo gridai un\'altra volta, che non si toccava nessuno. Stavo a dieci passi, e quei dieci passi non li feci.' },
              { se: { non: { modo: { c3_titta: 'mani' } } }, testo: 'Titta non aspettò nemmeno che parlassero. Cominciò da Lettini, col calcio del fucile, e quando quello fu a terra continuò. Di picchiare non gliel\'avevo detto. Di non farlo, nemmeno. E sapevo com\'era fatto.' },
              { se: { assegna: { c3_cosimo: 'cavalli' } }, testo: 'Cosimo teneva i cavalli per la testa e gli parlava nell\'orecchio. Parlava forte, per non sentire.' },
              { se: { assegna: { c3_cosimo: 'strada' } }, testo: 'Cosimo stava in alto, a guardare la strada. Non si voltò mai.' }
            ],
            effetti: [{ flag: 'c3_menato_titta' }, { legame: ['c3_cosimo', -1] }, { qualita: ['paura', 1] }, { memoria: 'Titta col fucile girato dalla parte del legno.' }] },
          // Cosimo agli uomini
          { se: { assegna: { c3_cosimo: 'uomini' } },
            testo: [
              'A Cosimo il fucile tremava, e Lettini se ne accorse. Glielo prese per la canna e cominciò a tirare. Cosimo non sparava e non mollava, gridava soltanto. Il primo ad arrivare fui io, con un bastone.',
              'Si fece quello che si fa in quei casi. Cosimo diceva basta, e non so se lo diceva a me o a quello.',
              { se: { modo: { c3_cosimo: 'mani' } }, testo: 'Che non si toccava nessuno l\'avevo detto io, un momento prima.' },
              'A tenere gli uomini avevo messo l\'unico che non era capace, e la pagò Lettini.'
            ],
            effetti: [{ flag: 'c3_menato_io' }, { legame: ['c3_cosimo', -1] }, { qualita: ['banda', -1] }, { memoria: 'Cosimo che dice basta.' }] },
          // Carmine agli uomini
          { testo: [
              'Dissi faccia a terra, e Pugliese si buttò giù. Lettini no. Disse che i cavalli erano suoi. Lo picchiai per farlo stare giù, e poi un altro poco perché non c\'era andato subito.',
              { se: { assegna: { c3_titta: 'strada' } }, testo: 'Titta, dalla strada, batteva le mani.' },
              { se: { assegna: { c3_cosimo: 'strada' } }, testo: 'Cosimo, dalla strada, disse che non veniva nessuno. Poi lo disse di nuovo, più forte, e capii che voleva che smettessi.' }
            ],
            effetti: [{ flag: 'c3_menato_io' }, { legame: ['c3_titta', 1] }, { qualita: ['paura', 1] }, { memoria: '«I cavalli sono miei», disse quello di Trani.' }] }
        ],
        prossimo: 'c3_sera'
      },

      c3_sera: {
        tipo: 'scelta', luogo: 'Territorio di Lavello, in Basilicata', anno: '2 maggio 1853, la sera', titolo: 'Quello di Trani',
        testo: [
          { se: { flag: 'c3_menato_titta' }, testo: 'La sera Titta puliva il fucile con un ciuffo d\'erba. Quando finì buttò via anche quella, lontano.' },
          { se: { flag: 'c3_menato_io' }, testo: 'La sera mi faceva male la mano. La tenevo sotto il braccio, perché gli altri non la vedessero.' },
          '«Quello di Trani non si è alzato», disse Cosimo. «Mi sono voltato finché si vedeva la strada.» «Si è alzato eccome», disse Titta. «Bestemmiava pure.»',
          'Il signore ha smesso di scrivere. «E lei?»'
        ],
        opzioni: [
          { id: 'torno', etichetta: 'Tornai a vedere',
            testo: ['Ci andai da solo, al buio. Sulla strada non c\'era più nessuno. C\'era un cappello. Vivo o morto, qualcuno se l\'era portato via. Il cappello lo misi sopra un sasso, che si vedesse.'],
            effetti: [{ legame: ['c3_cosimo', 2] }, { qualita: ['cuore', 1] }, { memoria: 'Un cappello sulla strada di Lavello, di notte.' }] },
          { id: 'credo', etichetta: '«Si sarà alzato», dissi, e dormii',
            testo: ['Cosimo mi guardò, poi andò a mettersi vicino ai cavalli. Faceva fresco. Dormimmo tutti, o almeno io.'],
            effetti: [{ legame: ['c3_cosimo', -1] }] },
          { id: 'cavallo', etichetta: 'Gli riportai un cavallo',
            testo: ['Gli riportai un cavallo. Lo trovai seduto sul ciglio, e gli misi le redini in mano. «E chi siete?», mi disse. Un cristiano, dissi io.', 'Il signore scrive tutto. Poi conta con la punta della penna, uno, due, e va a cercare un foglio.'],
            effetti: [{ qualita: ['ombra', 1] }, { memoria: 'Un cavallo riportato, di notte. Lo vedo bene, le redini e tutto.' }] }
        ],
        prossimo: 'c3_carte_macchia'
      },

      c3_carte_macchia: {
        tipo: 'carte', titolo: 'Un anno di strada', anno: '1852–1853', immagine: vignetta('carte'),
        effetti: [{ togli_flag: 'c3_menato_titta' }, { togli_flag: 'c3_menato_io' }],
        intro: ['Prima di Lettini c\'erano stati Antonio Capuano, a Bella, e Lorenzo Coletta. Dopo ce ne furono altri due. Le date le sa il signore. Io mi ricordo i cavalli.'],
        voci: [
          { chi: 'Carmine Crocco', fonte: 'Autobiografia, a cura di E. Massa, 1903', tono: 'indulgente', etichetta: 'controverso',
            testo: ['Se la cava in poche righe. Con altri tre ricercati, scrive, «Nascosti nel più fitto delle boscaglie, noi si aggrediva chi ci capitava».'] },
          { chi: 'Il registro della Gran Corte criminale', fonte: 'Trascritto da B. Del Zio, 1903, cap. I', tono: 'accusatorio', etichetta: 'documentato',
            testo: [
              'Elenca cinque fatti, tra l\'8 maggio 1852 e il 12 giugno 1853, con i nomi dei derubati. Per il 2 maggio 1853 segna due cavalli rubati, e le percosse a Lettini. Chi lo percosse non risulta.',
              { se: { flag: 'c3_intatto' }, testo: 'Percosso, dunque. Che non l\'avesse toccato nessuno lo dice solo il vecchio, oggi.' },
              { se: { scelto: ['c3_sera', 'cavallo'] }, testo: 'Di un cavallo restituito non c\'è parola.' }
            ] },
          { chi: 'Carmine Pinto, storico', fonte: 'Il brigante e il generale, 2022, cap. 1', tono: 'neutro', etichetta: 'controverso',
            testo: ['Per lui i furti documentati cominciano nel settembre 1852, dopo la diserzione di fine agosto. Dell\'8 maggio non parla.'] },
          { chi: 'Ettore Cinnella, storico', fonte: 'Carmine Crocco. Un brigante nella grande storia, 2010, cap. III', tono: 'indulgente', etichetta: 'controverso',
            testo: ['Dalle carte del processo gli pare un «ladruncolo casereccio», che evita i colpi grossi e il sangue.'] }
        ],
        sblocca: ['c3_arch_macchia', 'c3_arch_compagni'], prossimo: 'c3_mappa'
      },

      // -------------------------------------- c3_ep_potenza, «Di anni ventitré»
      c3_preso: {
        tipo: 'narrazione', luogo: 'Portoferraio, il carcere', anno: 'primi anni del Novecento', titolo: 'La pagina bianca',
        immagine: vignetta('portoferraio'),
        effetti: [{ archivio: 'arch_portoferraio' }],
        testo: [
          '«Giugno del \'53, l\'ultimo furto», dice il signore. «Ottobre del \'55, la condanna. In mezzo ci sono più di due anni. Quando la presero? E chi?»',
          'Nel libro ci ho messo una riga: gli sgherri di Del Carretto. «Solo che Del Carretto, il ministro», dice, «l\'avevano cacciato dal Regno nel gennaio del \'48.»',
          'Guardo la finestra. Lui aspetta con la penna alzata, poi la posa. L\'inchiostro sul pennino si secca. Alla fine mette un dito sul pacchetto del tabacco e lo spinge dalla parte mia. Lo prendo.',
          'La pagina resta bianca.'
        ],
        prossimo: 'c3_potenza'
      },

      c3_potenza: {
        tipo: 'scelta', luogo: 'Potenza, la Gran Corte speciale', anno: '13 ottobre 1855', titolo: 'Di anni ventitré',
        immagine: vignetta('c3_potenza'),
        effetti: [{ archivio: 'c3_arch_preso' }, { qualita: ['paura', -1] }, { qualita: ['banda', -1] }],
        testo: [
          'Mi giudicarono a Potenza, con le mani legate. Leggeva un cancelliere, senza alzare la testa. «Crocco Carmine Donatelli, di Francesco, di anni ventitré, contadino di Rionero.» Ne avevo venticinque. Lo lasciai dire.',
          { se: { non: { flag: 'c3_intatto' } }, testo: 'Poi vennero i nomi. Capuano, Coletta. Lettini, percosso. Percosso, non ucciso: seppi così che era vivo.' },
          { se: { flag: 'c3_intatto' }, testo: 'Poi vennero i nomi. Capuano, Coletta. «Lettini, percosso», lesse. Qua il signore alza gli occhi dal foglio, e io guardo la finestra.' },
          { se: { scelto: ['c3_sera', 'credo'] }, testo: 'In due anni e mezzo avevo fatto finta di non pensarci.' },
          { se: { flag: 'c3_riconosciuto' }, testo: 'Fecero entrare un uomo. Io non lo conoscevo, lui a me sì, da una strada di Bella. Alzò il braccio e mi indicò.' },
          'Di Titta e di Cosimo il cancelliere non disse una parola, e nemmeno io. «Avete qualcosa da dire?»'
        ],
        opzioni: [
          { id: 'nego', etichetta: '«Non sono io»',
            testo: ['Il cancelliere rilesse da capo. «Crocco Carmine, di Francesco.» «Quello sono io», dissi. In fondo all\'aula risero.'],
            effetti: [{ qualita: ['testa', -1] }] },
          { id: 'onore', etichetta: '«L\'ho fatto per l\'onore»',
            testo: ['«Di quale dei cavalli?», chiese un giudice. Risero tutti, pure i gendarmi. Quella risata me la ricordo ancora. La storia, dopo, imparai a raccontarla meglio.'],
            effetti: [{ qualita: ['testa', -1] }, { memoria: '«Di quale dei cavalli?», e l\'aula che ride.' }] },
          { id: 'vile', etichetta: '«Ho ammazzato un vile, e lo rifarei»',
            testo: ['Dissi che avevo ammazzato un vile, e che lo rifacevo. Non fiatò nessuno. I gendarmi, vicino a me, si misero dritti. Uno dei giudici abbassò gli occhi per primo.', '«Questo sta nel suo libro», dice il signore. «Il vile.» E gira verso di me un altro foglio.'],
            effetti: [{ qualita: ['ombra', 1] }, { memoria: 'Un\'aula zitta, e un giudice che abbassa gli occhi.' }] }
        ],
        prossimo: 'c3_carte_condanna'
      },

      c3_carte_condanna: {
        tipo: 'carte', titolo: 'Per che cosa', anno: '1855', immagine: vignetta('carte'),
        effetti: [{ togli_flag: 'c3_riconosciuto' }],
        intro: ['Diciannove anni di ferri, cioè di lavori con la catena al piede. E poi, una volta fuori, cento ducati di cauzione per tre anni. Feci il conto: uscivo a quarantaquattro, e dovevo pure pagare.'],
        voci: [
          { chi: 'Carmine Crocco', fonte: 'Autobiografia, 1903', tono: 'indulgente', etichetta: 'controverso',
            testo: ['Di quella pena scrive: «Condannato a grave pena per aver ucciso un vile».'] },
          { chi: 'Basilide Del Zio, medico', fonte: 'Il brigante Crocco e la sua autobiografia, 1903, cap. I', tono: 'accusatorio', etichetta: 'documentato',
            testo: ['Medico dei distaccamenti militari, scrive contro Crocco. Cita il registro: la condanna è per i cinque furti, e di uomini uccisi non ce n\'è. Conclude che «non vi era altra bandiera se non quella del furto».'] },
          { chi: 'Carmine Crocco, davanti ai giudici', fonte: 'Interrogatorio di Potenza, agosto 1872', tono: 'neutro', etichetta: 'documentato',
            testo: ['Gli leggono la condanna del 1855, per furti, e gli chiedono se è vera. Il verbale scrive la risposta: «Si è verissimo.»'] },
          { chi: 'Carmine Crocco, intervistato in carcere', fonte: 'In R. Ribolla, Voci dall\'ergastolo, 1903', tono: 'indulgente', etichetta: 'controverso',
            testo: ['Di questa condanna non parla. Racconta la fuga e i due gendarmi, poi passa subito al 1860.'] }
        ],
        sblocca: ['c3_arch_condanna'], prossimo: 'c3_mappa'
      },

      // ------------------------- c3_ep_vedova: esiste solo se l'ombra si è allungata
      c3_vedova: {
        tipo: 'scelta', luogo: 'Portoferraio, il carcere', anno: 'primi anni del Novecento', titolo: 'La vedova',
        immagine: vignetta('portoferraio'),
        testo: [
          '«E i denari?», dice il signore. «Che cosa ne facevate?»',
          'I denari, gli dico, li portavo a una vedova. Stava in una casa sola, fuori da un paese, con quattro figli e niente nel piatto. Ci andavo di notte. Lasciavo un fazzoletto annodato sulla soglia, con i ducati dentro, e me ne tornavo nel bosco. Lei non seppe mai chi era.',
          'La vedo, quando ne parlo. Ha un grembiule scuro e tiene il lume basso. I primi anni che stavo qua dentro non c\'era. È venuta dopo.',
          'Il signore è arrivato in fondo alla riga. «Come si chiamava?»'
        ],
        opzioni: [
          { id: 'nome', se: { non: { scelto: ['c3_fontana', 'sangue'] } }, etichetta: '«Carmela»',
            testo: ['Mi viene subito, Carmela. E dopo il nome vengono i figli, dal più grande al più piccolo. Il signore li scrive tutti e quattro. Se me li chiede domani, me li devo ricordare.'],
            effetti: [{ qualita: ['ombra', 1] }, { memoria: 'Carmela, i quattro figli, il lume basso.' }] },
          { id: 'nessuna', etichetta: '«Non c\'era nessuna vedova»',
            testo: ['«E i denari?» Ce li mangiammo, gli dico. Un po\' io, un po\' Titta, un po\' Cosimo, che i soldi suoi li metteva via per la moglie. Facevamo i mucchi per terra e nessuno ebbe mai da ridire. Scrivete questo, che è vero.', 'Lui sulla vedova fa una croce leggera. Sotto si legge ancora.'],
            effetti: [{ qualita: ['banda', 1] }] },
          { id: 'zitto', etichetta: '«Il nome non ve lo posso dire»',
            testo: ['«Capisco», dice, e lascia un pezzo di riga vuoto. Non ha capito. La guardia sulla porta cambia piede, e la guardiamo tutti e due.'],
            effetti: [{ memoria: 'Una vedova col lume basso, e un pezzo di riga vuoto.' }] }
        ],
        prossimo: 'c3_carte_vedova'
      },

      c3_carte_vedova: {
        tipo: 'carte', titolo: 'I denari', anno: '1852–1853', immagine: vignetta('carte'),
        voci: [
          { chi: 'Il registro della Gran Corte criminale', fonte: 'Trascritto da B. Del Zio, 1903, cap. I', tono: 'accusatorio', etichetta: 'documentato',
            testo: ['Conta la roba tolta: il 2 maggio 1853, tra cavalli e altro, 144 ducati e 70. Dove andò a finire non lo dice.'] },
          { chi: 'Chi ha preparato questo gioco', fonte: 'Ricerca sulle fonti disponibili in rete, 2026', tono: 'neutro', etichetta: 'inventato',
            testo: ['La vedova non esiste. In ciò che abbiamo letto su quegli anni, nemmeno Crocco dice di aver dato ai poveri quello che rubava.'] }
        ],
        effetti: [{ archivio: 'c3_arch_pieghe' }],
        prossimo: 'c3_mappa'
      },

      // ---------------------------------------------- c3_ep_ferri, «L'anello»
      c3_ferri: {
        tipo: 'narrazione', luogo: 'Brindisi, il bagno penale', anno: 'dopo l\'ottobre 1855', titolo: 'L\'incudine',
        immagine: vignetta('c3_incudine'),
        effetti: [{ incontra: 'c3_gerardo' }, { incontra: 'c3_aguzzino' }, { archivio: 'c3_arch_bagno' }],
        testo: [
          'Mi mandarono a Brindisi, al bagno penale. Lo chiamavano bagno, ma era una galera, sul mare. Chi stava ai ferri lavorava per il re: noi alla banchina del porto, con i soldati intorno.',
          'I ferri te li mettono così. Appoggi il piede sull\'incudine, e il fabbro ti chiude l\'anello a martellate. Guarda l\'anello, non guarda te. Tu invece guardi il martello.',
          'La mia era una catena da due. All\'altro capo c\'era Gerardo, un mulattiere di vent\'anni, dentro per una coltellata a una festa. Chiedeva scusa di tutto. Se di notte uno dei due aveva un bisogno, si alzava anche l\'altro.',
          'Ogni mattina passava l\'aguzzino, che lì era il nome della guardia, e ti toccava il piede. Guardava se la bietta, il cuneo che chiude l\'anello, era ancora al posto suo. Poi si mangiavano fave. La domenica, fave.'
        ],
        prossimo: 'c3_camerone'
      },

      c3_camerone: {
        tipo: 'scelta', luogo: 'Brindisi, il bagno penale', anno: 'inverno 1855–1856', titolo: 'Perché stai qua',
        immagine: vignetta('c3_camerone'),
        effetti: [{ incontra: 'c3_ciro' }, { archivio: 'c3_arch_camerone' }],
        testo: [
          'Di giorno comandava l\'aguzzino. Di notte, nel camerone, comandava Mastro Ciro: un forzato come noi, di Napoli, che a forza di fave era riuscito a restare grasso. Dormiva sotto la finestra. I nuovi glieli portavano davanti, e lui decideva dove mettere la paglia.',
          '«Tu perché stai qua?»',
          'Gli altri si zittirono per sentire. Gerardo diede un colpetto alla catena, piano. Voleva dire: pensaci.'
        ],
        opzioni: [
          { id: 'cavalli', etichetta: '«Per dei cavalli»',
            testo: ['«Un ladro», disse Mastro Ciro agli altri. Ce n\'erano già tanti. La paglia me la mise in fondo, vicino al secchio dove andavano di corpo tutti. E con me ci venne Gerardo, che non c\'entrava niente. Mi chiese scusa lui.'],
            effetti: [{ legame: ['c3_ciro', -1] }] },
          { id: 'onore', etichetta: '«Ho ammazzato uno, per mia sorella»',
            testo: [
              'Mastro Ciro si tirò su a sedere. «E come?» Gli raccontai come, e più andavo avanti più mi veniva bene. Mi diedero un posto contro il muro asciutto, e uno mi offrì da fumare.',
              { se: { scelto: ['c3_potenza', 'onore'] }, testo: 'Quella volta non rise nessuno.' },
              { se: { flag: 'c2_versione_onore' }, testo: 'È la stessa storia che ho detto a voi. Allora ci mettevo più sangue.' },
              { se: { flag: 'c2_versione_gendarmi' }, testo: 'A voi ieri ho detto dei gendarmi. In un camerone i gendarmi li hanno ammazzati tutti.' },
              { se: { flag: 'c2_versione_furti' }, testo: 'A voi ieri ho detto dei furti. Voi però non decidete dove dormo.' }
            ],
            effetti: [{ legame: ['c3_ciro', 2] }, { memoria: 'La storia di mia sorella, e un posto contro il muro asciutto.' }] },
          { id: 'anni', etichetta: '«Per diciannove anni»',
            testo: ['«Ti ho chiesto perché, non per quanto.» «E io vi ho detto per quanto.» In fondo rise uno solo. Mastro Ciro si voltò a vedere chi era, e quello smise. A me disse di mettermi dove trovavo posto. Il posto era vicino alla porta, con lo spiffero.'] }
        ],
        prossimo: [{ se: { qualita: ['cuore', '>', 1] }, vai: 'c3_nuovo' }, { vai: 'c3_mappa' }]
      },

      // Esiste solo se il vecchio, fin qui, si è ricordato di avere un cuore.
      c3_nuovo: {
        tipo: 'narrazione', luogo: 'Brindisi, il bagno penale', anno: '1858', titolo: 'Due pecore',
        immagine: vignetta('c3_camerone'),
        testo: [
          'Nel \'58 ne portarono uno nuovo, un ragazzo che non si faceva ancora la barba. Gli buttarono la paglia vicino alla mia. La notte mi tirò per la manica. «Quello grasso domani mi chiama. Vuole sapere perché sto qua. Che gli dico?»',
          '«E tu perché stai qua?» «Due pecore.»',
          { se: { scelto: ['c3_camerone', 'cavalli'] }, testo: 'Io a quella domanda avevo detto la verità, e dormivo ancora vicino al secchio.' },
          { se: { scelto: ['c3_camerone', 'onore'] }, testo: 'Io dormivo contro il muro asciutto, e sapevo per che cosa me l\'avevano dato.' },
          { se: { scelto: ['c3_camerone', 'anni'] }, testo: 'Io non avevo voluto rispondere, e dormivo ancora vicino alla porta, con lo spiffero.' },
          'Ci mettemmo mezza nottata a trovargli un morto. Venne fuori un guardiano, di sera, con la roncola. Il giorno dopo la raccontò malissimo, ma il posto buono glielo diedero. Dopo un mese la raccontava meglio, e certe volte mi sembrava che ci credesse.'
        ],
        effetti: [{ memoria: 'Mezza nottata a cercare un morto per un ragazzo.' }],
        prossimo: 'c3_mappa'
      },

      // -------------------------------------------- c3_ep_lima, «Lo straccio»
      c3_lima: {
        tipo: 'ordine_ricevuto', da: 'c3_ciro', luogo: 'Brindisi, il bagno penale', anno: 'primavera 1856', titolo: 'Lo straccio',
        immagine: vignetta('c3_camerone'),
        testo: [
          { se: { scelto: ['c3_camerone', 'cavalli'] }, testo: 'Per mesi Mastro Ciro non mi rivolse la parola. Poi una sera mi chiamò «il ladro», e mi fece segno di sedermi.' },
          { se: { scelto: ['c3_camerone', 'onore'] }, testo: 'Una sera Mastro Ciro mi fece sedere accanto a lui. «Uno che ha ammazzato per la sorella», disse, «non è uno che parla.»' },
          { se: { scelto: ['c3_camerone', 'anni'] }, testo: 'Una sera Mastro Ciro mi fece segno di sedermi. «Diciannove», mi chiamava, per via di quella risposta.' },
          'Mi mise in mano una cosa avvolta in uno straccio. Era lunga un palmo, e dura. Se la trovavano, la trovavano nella paglia mia.'
        ],
        ordine: 'Questa la tieni tu, nella paglia. Non la guardi, e non lo dici a nessuno. Nemmeno a quello che hai attaccato al piede.',
        esecuzioni: [
          { id: 'tengo', fatto: 'obbedito', etichetta: 'La metto nella paglia e non la guardo',
            testo: ['La infilai nella paglia, dalla parte del muro. Non la guardai. Ma ci dormivo sopra, e la schiena una lima la riconosce. Glielo dissi, a Mastro Ciro, e rise tanto che dovettero alzarlo.'],
            effetti: [{ legame: ['c3_ciro', 2] }] },
          { id: 'sposto', fatto: 'a_modo_tuo', etichetta: 'La guardo, e la nascondo meglio',
            testo: ['Era una lima. Nella paglia ci frugavano ogni settimana. La infilai in una crepa del muro dietro al secchio, dove andavano di corpo in quaranta. Lì le guardie non ci mettevano nemmeno il naso.'],
            effetti: [{ tratto: 'carcerato' }] },
          { id: 'dico', fatto: 'disobbedito', etichetta: 'Lo dico a Gerardo',
            testo: ['Aspettai il buio e glielo dissi all\'orecchio. Da quella notte Gerardo non dormì più. A ogni passo nel corridoio tremava, e con lui la catena, e con la catena io. Però da allora il pane lo spezzava in due.'],
            effetti: [{ legame: ['c3_gerardo', 1] }] }
        ],
        prossimo: 'c3_nome'
      },

      c3_nome: {
        tipo: 'ordine_ricevuto', da: 'c3_aguzzino', luogo: 'Brindisi, il bagno penale', anno: 'giugno 1856', titolo: 'Un nome',
        immagine: vignetta('c3_incudine'),
        testo: [
          { se: { fatto: ['c3_lima', 'a_modo_tuo'] }, testo: 'Un giorno, dietro al secchio, la crepa era vuota. La lima se l\'era ripresa Mastro Ciro.' },
          { se: { non: { fatto: ['c3_lima', 'a_modo_tuo'] } }, testo: 'Un giorno, sotto la paglia, la lima non c\'era più. Se l\'era ripresa Mastro Ciro.' },
          'A giugno, una mattina, l\'aguzzino trovò per terra un po\' di polvere di ferro. La raccolse col dito, come si fa col sale. La sera, quando gli altri erano già stesi, si chinò sul mio anello e parlò piano.'
        ],
        ordine: 'Qua dentro c\'è uno che lima. Stanotte tu non dormi, e domani alla banchina mi dici chi è. Ti levo dalla catena doppia.',
        esecuzioni: [
          { id: 'guardo', fatto: 'obbedito', etichetta: 'Resto sveglio, e guardo',
            testo: ['Non dovetti guardare lontano. A notte fonda la catena cominciò a tirare, a strappi piccoli. Era Gerardo, su un fianco, che limava il suo anello. Mi vide con gli occhi aperti e si fermò. Poi ricominciò, più piano.'] },
          { id: 'dormo', fatto: 'disobbedito', etichetta: 'Mi metto giù e dormo',
            testo: ['Mi misi giù e dormii. Dormii apposta, che è una cosa che in galera si impara. La mattina non sapevo niente, e un nome da dare non ce l\'avevo. Gerardo aveva gli occhi rossi.'] }
        ],
        rapporto: {
          domanda: 'Allora, chi è? E tu eri sveglio?',
          risposte: [
            { id: 'gerardo', detto: 'verita', se: { fatto: ['c3_nome', 'obbedito'] }, etichetta: '«Ero sveglio. È Gerardo»',
              testo: ['Lo staccarono da me quella mattina stessa, e per venti giorni non lo vidi. A me misero la catena da uno, leggera. Mi venne da camminare a passi corti lo stesso, per aspettare l\'altro.'],
              effetti: [{ flag: 'c3_venduto_gerardo' }, { tratto: 'carcerato' }, { legame: ['c3_gerardo', -5] }, { legame: ['c3_aguzzino', 2] }, { qualita: ['cuore', -2] }, { memoria: 'I passi corti, e nessuno all\'altro capo della catena.' }] },
            { id: 'ciro', detto: 'mezza', etichetta: '«La lima è di Mastro Ciro»',
              testo: ['Era vero anche questo. L\'aguzzino si guardò intorno. «Questo nome non l\'ho sentito», disse, e mi fece dare venti bastonate. La sera Mastro Ciro sapeva già tutto. Quei due si dividevano qualcosa, e io non l\'avevo capito.', { se: { fatto: ['c3_lima', 'obbedito'] }, testo: 'Mi dispiacque pure. Con lui, una volta, avevo riso.' }],
              effetti: [{ flag: 'c3_venduto_ciro' }, { legame: ['c3_ciro', -4] }, { legame: ['c3_gerardo', 1] }, { memoria: '«Questo nome non l\'ho sentito.»' }] },
            { id: 'dormivo', detto: 'bugia', se: { fatto: ['c3_nome', 'obbedito'] }, etichetta: '«Dormivo»',
              testo: ['«Ti avevo detto di no.» Mi fece dare venti bastonate, là sulla banchina. Gerardo stava a un metro da me, perché più lontano la catena non arrivava, e le sentì tutte. La notte non limò. Quella dopo, limò anche per me.'],
              effetti: [{ flag: 'c3_protetto' }, { tratto: 'carcerato' }, { legame: ['c3_gerardo', 3] }, { qualita: ['cuore', 1] }, { memoria: 'Venti bastonate, e Gerardo a un metro.' }] },
            { id: 'dormivo_vero', detto: 'verita', se: { fatto: ['c3_nome', 'disobbedito'] }, etichetta: '«Dormivo»',
              testo: ['Era vero, e non mi credette. Venti bastonate, là sulla banchina. Gerardo stava a un metro da me, perché più lontano la catena non arrivava. «Potevi dirglielo», mi disse la notte. E io: «Che cosa?». Allora mi fece vedere l\'anello suo, e cominciò a limare il mio.'],
              effetti: [{ flag: 'c3_protetto' }, { tratto: 'carcerato' }, { legame: ['c3_gerardo', 3] }, { qualita: ['cuore', 1] }, { memoria: 'Venti bastonate, e Gerardo a un metro.' }] },
            // La apre l'aver detto della lima a Gerardo, oppure un cuore che non è basso.
            { id: 'io', detto: 'bugia', se: { tutti: [{ fatto: ['c3_nome', 'obbedito'] }, { uno: [{ fatto: ['c3_lima', 'disobbedito'] }, { qualita: ['cuore', '>', 1] }] }] }, etichetta: '«Sono io»',
              testo: [
                'Guardò il mio anello, che era intero. Sapeva che era una bugia, ma a lui serviva un nome. Venti giorni al buio, a pane e acqua.',
                { se: { scelto: ['cane', 'io'] }, testo: 'Quella parola l\'avevo già detta una volta, a cinque anni, per una cosa che aveva fatto mio fratello.' },
                'Quando uscii, Gerardo mi aveva tenuto da parte le fave. Venti giorni di fave, in un fazzoletto. Le mangiai.'
              ],
              effetti: [{ flag: 'c3_protetto' }, { tratto: 'carcerato' }, { legame: ['c3_gerardo', 4] }, { qualita: ['cuore', 1] }, { memoria: '«Sono io», e il mio anello era intero.' }] }
          ]
        },
        prossimo: 'c3_mappa'
      },

      // -------------------------------------------- c3_ep_luglio, «Il cortile»
      c3_luglio: {
        tipo: 'scelta', luogo: 'Brindisi, il bagno penale', anno: '19 luglio 1856', titolo: 'Il cortile',
        testo: [
          { se: { flag: 'c3_venduto_gerardo' }, testo: 'Gerardo me l\'avevano rilegato accanto dopo quei venti giorni. Non mi parlava. Sapeva. Il mio anello lo limai da solo, di nascosto da lui, e tenevo chiuso il taglio con la mollica di pane.' },
          { se: { flag: 'c3_venduto_ciro' }, testo: 'Mastro Ciro da un mese non mi guardava più. Gerardo invece limava ogni notte, un poco il suo anello e un poco il mio.' },
          { se: { flag: 'c3_protetto' }, testo: 'Gerardo aveva limato tutti e due gli anelli, il suo e il mio. Li tenevamo chiusi con la mollica di pane, annerita col fumo.' },
          'La notte del 19 luglio faceva caldo, e avevano lasciato aperta la porta sul cortile. In fondo c\'era il muro, e dietro il muro il mare. Di sentinelle ce n\'era una, seduta, col mento sul petto.'
        ],
        opzioni: [
          { id: 'adesso', etichetta: 'Vado adesso',
            testo: [
              { se: { flag: 'c3_venduto_gerardo' }, testo: 'Mi alzai. Gerardo mi prese la caviglia con tutte e due le mani. Non gridò, non chiamò nessuno. La tenne. Quando la lasciò, la sentinella era già in piedi.' },
              { se: { flag: 'c3_protetto' }, testo: 'Corremmo tutti e due. Lui era più leggero e arrivò al muro per primo. Poteva salire. Si voltò a vedere dov\'ero, e ci presero insieme.' },
              { se: { flag: 'c3_venduto_ciro' }, testo: 'Nel cortile, all\'ombra, c\'erano quattro soldati ad aspettarmi. Mi voltai. Mastro Ciro stava alla finestra, a prendere il fresco.' }
            ] },
          { id: 'cambio', etichetta: 'Aspetto il cambio della sentinella',
            testo: [
              'Il cambio arrivò, e con il cambio un ufficiale che quella notte non aveva sonno. Mi trovarono a metà cortile, con l\'anello in mano.',
              { se: { flag: 'c3_protetto' }, testo: 'Gerardo era dietro di me. Gli feci segno di tornare dentro, e fece in tempo.' },
              { se: { flag: 'c3_venduto_gerardo' }, testo: 'Gerardo non si era mosso dalla paglia. Mi guardava dalla porta, seduto.' },
              { se: { flag: 'c3_venduto_ciro' }, testo: 'Nessuno mi tolse dalla testa che l\'ufficiale non dormiva perché qualcuno l\'aveva svegliato.' }
            ],
            effetti: [{ qualita: ['testa', 1] }] }
        ],
        prossimo: 'c3_carte_bagno'
      },

      c3_carte_bagno: {
        tipo: 'carte', titolo: 'Un anno e mezzo', anno: '1856', immagine: vignetta('carte'),
        intro: ['A ottobre mi portarono davanti a una Commissione militare, degli ufficiali che avevano fretta. Venni via con un anno e mezzo in più. «Di questo», dice il signore, «nel libro lei non parla.»'],
        voci: [
          { chi: 'La Commissione militare di Brindisi', fonte: 'Decisione del 2 ottobre 1856, citata da B. Del Zio, 1903, cap. I', tono: 'accusatorio', etichetta: 'documentato',
            testo: ['Per aver tentato di evadere il 19 luglio, aggiunge un anno e mezzo di pena ai diciannove.'] },
          { chi: 'Carmine Crocco, davanti ai giudici', fonte: 'Interrogatorio di Potenza, agosto 1872', tono: 'neutro', etichetta: 'documentato',
            testo: ['Conferma che è vero. Non spiega come ci provò, né con chi.'] },
          { chi: 'Carmine Crocco, nel suo libro', fonte: 'Autobiografia, 1903', tono: 'indulgente', etichetta: 'controverso',
            testo: ['Tace. «Mandato al bagno penale», scrive, e la riga dopo è già il 1860. Brindisi, la catena, il tentativo e l\'anno e mezzo in più non ci sono.'] }
        ],
        sblocca: ['c3_arch_tentativo'], prossimo: 'c3_anni'
      },

      c3_anni: {
        tipo: 'narrazione', luogo: 'Brindisi, il bagno penale', anno: '1856–1859', titolo: 'Fave',
        testo: [
          'Poi passarono tre anni. Il signore aspetta il resto, ma il resto non c\'è. Dalla banchina si vedevano uscire le barche. I primi mesi guardavo dove andavano. Poi guardavo solo com\'erano legate.',
          { se: { flag: 'c3_venduto_gerardo' }, testo: 'Gerardo morì il secondo inverno, di petto. Quando uno si ammalava la catena non gliela levavano. Morì di notte, e fino alla mattina restammo legati. In tutto quel tempo non mi aveva detto una parola. Nemmeno che ero stato io.' },
          { se: { flag: 'c3_protetto' }, testo: 'Gerardo lo mandarono in un altro bagno, il secondo inverno. Mentre il fabbro ci staccava mi mise in mano il suo cucchiaio di legno, che era meglio del mio. Chiese scusa, tanto per cambiare.' },
          { se: { flag: 'c3_venduto_ciro' }, testo: 'Mastro Ciro disse agli altri di non parlarmi, e per un anno non mi parlò nessuno. Solo Gerardo, di notte, sottovoce. Mi raccontava dei muli. Poi il fabbro ci staccò, e lo legarono a uno che veniva da Lecce. Mi chiese scusa.' },
          'Nel 1859 morì il re, Ferdinando II. Ce lo disse l\'aguzzino, una mattina, tra un anello e l\'altro. Qualcuno si tolse il berretto. Un altro voleva sapere se le fave, quel giorno, le davano lo stesso.',
          { se: { scelto: ['c2_supplica', 'forte'] }, testo: '«E lei una volta gli parlò in faccia», dice il signore, e cerca la pagina. L\'ho detto, sì. Ero l\'unico, là dentro, che lo potesse raccontare.' },
          'Venne re il figlio, Francesco. Nemmeno due anni, e ne portavo la bandiera. Il signore alza la testa di scatto. «Dopo», gli dico.'
        ],
        effetti: [{ memoria: 'Muore un re, e la mattina dopo l\'aguzzino passa lo stesso.' }],
        prossimo: 'c3_mappa'
      },

      // --------------------------------------------- c3_ep_fontana, «L'acqua»
      c3_fontana: {
        tipo: 'scelta', luogo: 'Brindisi, vicino alla banchina', anno: '13 dicembre 1859', titolo: 'L\'acqua',
        immagine: vignetta('c3_fontana'),
        testo: [
          { se: { non: { episodio: 'c3_ep_ferri' } }, testo: 'Ero ai ferri da quattro anni, a Brindisi, nel bagno penale. Lo chiamavano bagno, ma era una galera, e noi si lavorava alla banchina del porto.' },
          'Il 13 dicembre, alla banchina, mancava l\'acqua. Alla fontana mandarono me, con un soldato del dodicesimo cacciatori che mi veniva dietro. Era un ragazzo. Per scaldarsi le mani si era messo il fucile sotto il braccio.',
          'Accanto alla fontana c\'era un giardino, e intorno al giardino un muro. Erano quattro anni che guardavo muri, e quello lo avevano fatto per tenere fuori le galline.',
          { se: { tratto: 'carcerato' }, testo: 'Lo guardai come avevo imparato là dentro, senza girare la testa.' },
          { se: { scelto: ['c3_vedova', 'nome'] }, testo: 'Il signore ha già tirato fuori il verbale, e ci tiene sopra il gomito. Dopo la vedova, sta attento.' }
        ],
        opzioni: [
          { id: 'secchio', etichetta: 'Riempio il secchio, lo poso e salto',
            testo: ['Lo riempii fino all\'orlo e lo posai piano, che non si versasse. Poi misi le mani sul muro. Quando il ragazzo gridò, io ero già in mezzo ai cavoli. L\'acqua almeno gliela lasciai.'],
            effetti: [{ qualita: ['testa', 1] }, { memoria: 'Un secchio pieno fino all\'orlo, vicino al muro di un giardino.' }] },
          { id: 'parlo', etichetta: 'Gli chiedo di che paese è',
            testo: ['Me lo disse, e gli venne voglia di parlare: la madre, i fratelli, una sorella da sposare. Io facevo sì con la testa, e a ogni sì mi spostavo di un passo. Alla sorella ero arrivato al muro. Mi gridò dietro, ma con una voce offesa, come a uno che va via mentre stai parlando.'],
            effetti: [{ qualita: ['testa', 1] }, { memoria: 'Un soldato che mi parla di sua sorella.' }] },
          { id: 'tiro', etichetta: 'Gli tiro il secchio in faccia',
            testo: ['Lo riempii e glielo tirai, acqua e secchio. Cadde seduto contro la fontana, con le mani sulla faccia, e il fucile finì per terra. Avrà avuto diciannove anni. Il fucile non lo presi. Saltai.'],
            effetti: [{ memoria: 'Un ragazzo seduto per terra, con le mani sulla faccia.' }] },
          { id: 'sangue', se: { non: { scelto: ['c3_vedova', 'nome'] } }, etichetta: 'Mi faccio largo col coltello',
            testo: ['Erano in quattro, gli dico, e avevo un coltello. Il primo cadde contro la fontana, il secondo sul muro. Gli altri due buttarono i fucili. L\'acqua nel secchio diventò rossa.', '«Prima era un soldato solo», dice il signore. Prima, gli dico. Lui apre la cartella.'],
            effetti: [{ qualita: ['ombra', 1] }, { memoria: 'L\'acqua rossa nel secchio. Ogni volta i soldati sono di più.' }] }
        ],
        prossimo: 'c3_carte_fontana'
      },

      c3_carte_fontana: {
        tipo: 'carte', titolo: 'Come uscì', anno: '13 dicembre 1859', immagine: vignetta('carte'),
        intro: [
          'Il signore ha un verbale del 1872. Sono parole mie, dette a un giudice. Legge: «la mia evasione avvenne senza violenza».',
          { se: { scelto: ['c3_fontana', 'tiro'] }, testo: '«Del secchio in faccia al giudice non parlò», dice. Il giudice non me lo chiese.' },
          { se: { scelto: ['c3_fontana', 'sangue'] }, testo: '«Senza violenza», rilegge. Al giudice ho detto così, gli dico. Era un giudice.' },
          'Poi guarda sotto il tavolo, dove tengo i piedi. «E la catena?» Il muro era basso, gli dico. «Ho capito. Ma la catena?» Era proprio basso. Gli faccio vedere con la mano, e lui scrive quanto era alto il muro.'
        ],
        voci: [
          { chi: 'Carmine Crocco, davanti ai giudici', fonte: 'Interrogatorio di Potenza, agosto 1872', tono: 'indulgente', etichetta: 'controverso',
            testo: ['Era alla fontana con un soldato di scorta, e «non dovea che scavalcare un muro di giardino per ricuperare la mia libertà». Era solo.'] },
          { chi: 'Carmine Crocco, nel suo libro', fonte: 'Autobiografia, 1903', tono: 'popolare', etichetta: 'controverso',
            testo: ['L\'evasione non la racconta. Scrive però di quegli anni: «guadagnandomi la libertà con altro sangue, la vita con rapine ed aggressioni».'] },
          { chi: 'L\'accusa, e Basilide Del Zio', fonte: 'Interrogatorio del 1872; Del Zio, 1903, cap. I', tono: 'accusatorio', etichetta: 'controverso',
            testo: ['Per l\'accusa evase con violenza. Per Del Zio fuggì insieme ad altri detenuti. Nomi non se ne trovano, e di soldati uccisi non parla nessuno dei due.'] },
          { chi: 'Carmine Pinto, storico', fonte: 'Il brigante e il generale, 2022, cap. 1, che cita un atto del 21 dicembre 1859', tono: 'neutro', etichetta: 'controverso',
            testo: ['Niente fontana. Dopo una rissa lo chiusero in cella di sicurezza con altri quattro. Aprirono un buco nel muro e se ne andarono in cinque, di notte.'] }
        ],
        sblocca: ['c3_arch_fontana'], prossimo: 'c3_mappa'
      },

      // --------------------------------------------- c3_ep_gancio, «Il gancio»
      c3_fuga: {
        tipo: 'narrazione', luogo: 'Tra Brindisi e il Vulture', anno: 'dicembre 1859', titolo: 'Un paio di scarpe',
        testo: [
          'Dopo la fontana camminai di notte, non so più quante notti. L\'anello al piede lo tenevo fasciato con uno straccio, che non facesse rumore.',
          { se: { tratto: 'tratturi' }, testo: 'Quando arrivai ai tratturi andai più svelto. I pozzi stavano ancora dove li avevo lasciati da ragazzo.' },
          'Una mattina mi trovò un pastore. Chi ero lo capiva pure un cieco. Mi diede mezzo pane e mi disse da che parte stavano i gendarmi. Poi mi guardò i piedi, si levò le scarpe e me le mise davanti. Due pezzi di cuoio, legati con lo spago.',
          { se: { scelto: ['c3_scarpe', 'scambio'] }, testo: 'Pensai a quell\'altro pastore, quello che si era preso le mie, le scarpe del re. In macchia avevo sentito dire di uno portato via dai gendarmi per un paio di scarpe. Questo mi disse: «Che c\'è, non ti vanno?». Mi andavano.' },
          'Il nome non glielo chiesi. Glielo dovevo chiedere.'
        ],
        effetti: [{ memoria: 'Un pastore scalzo, e le sue scarpe ai piedi miei.' }],
        prossimo: 'c3_gancio'
      },

      c3_gancio: {
        tipo: 'scelta', luogo: 'Il bosco di Monticchio, sul Vulture', anno: 'inverno 1859–1860', titolo: 'Il gancio',
        immagine: vignetta('c3_monticchio'),
        effetti: [{ archivio: 'c3_arch_monticchio' }],
        testo: [
          'Passai l\'inverno nel bosco di Monticchio, sul Vulture, la montagna di casa mia. L\'anello me lo levai con una pietra, in due notti. Fuoco non ne accendevo. Mangiavo quello che trovavo, e quello che trovavo era di qualcuno.',
          'Una notte scesi a Rionero. La casa di mio padre era al buio, con la mezza porta chiusa.',
          { se: { fatto: ['porta', 'obbedito'] }, testo: 'Il gancio, dietro, lo conoscevo. Da bambino per metterlo dovevo salire sullo scranno.' },
          { se: { uno: [{ fatto: ['porta', 'a_modo_tuo'] }, { fatto: ['porta', 'disobbedito'] }] }, testo: 'Il gancio, dietro, lo conoscevo. Da bambino una volta non l\'avevo messo.' }
        ],
        opzioni: [
          { id: 'busso', etichetta: 'Busso',
            testo: ['Bussai piano, due volte. «Tata», dissi. Mise la mano sul gancio, lo sentii muoversi, e poi fermarsi. «Qua vengono ogni settimana», disse. «Vattene.» Ero già sulla strada quando chiese se avevo mangiato.'],
            effetti: [{ memoria: 'La mano di mio padre sul gancio, dall\'altra parte della porta.' }] },
          { id: 'ascolto', etichetta: 'Mi fermo a sentire, e me ne vado',
            testo: ['Misi l\'orecchio sul legno. Tossiva. Poi si alzò, venne alla porta e provò il gancio, come faceva ogni notte. Stavamo a un palmo. Tornò a letto, e io al bosco.'],
            effetti: [{ memoria: 'Mio padre che prova il gancio, e io fuori.' }] },
          { id: 'lascio', etichetta: 'Lascio un prosciutto appeso alla porta',
            testo: ['L\'avevo preso il giorno prima, a chi non lo dico. Lo appesi in alto, per i cani. Ripassai dopo una settimana, ed era ancora lì. Mio padre passava sotto un prosciutto ogni mattina, e faceva finta di non vederlo.'],
            effetti: [{ memoria: 'Un prosciutto appeso a una porta, che nessuno tocca.' }] }
        ],
        prossimo: 'c3_tre_cavalli'
      },

      c3_tre_cavalli: {
        tipo: 'scelta', luogo: 'Territorio di Lavello, in Basilicata', anno: '14 maggio 1860', titolo: 'Tre cavalli',
        immagine: vignetta('c3_strada'),
        effetti: [{ archivio: 'c3_arch_gancio' }],
        testo: [
          'A primavera non ero più solo. C\'erano Vincenzo d\'Amato e Michele Di Biase, che era di Ripacandida, un paese lì vicino. «Un medico scrive che lei aveva già una banda», dice il signore. In tre, gli dico. Gli altri andavano e venivano.',
          { se: { scelto: ['c3_gancio', 'busso'] }, testo: 'D\'Amato mi chiese se a casa avevo qualcuno. Gli dissi che avevo una porta.' },
          { se: { scelto: ['c3_gancio', 'ascolto'] }, testo: 'D\'Amato di notte tossiva, e io mi svegliavo ogni volta.' },
          { se: { scelto: ['c3_gancio', 'lascio'] }, testo: 'Di Biase voleva sapere che fine aveva fatto un certo prosciutto.' },
          'Il 14 maggio stavamo in un fosso, dalle parti di Lavello, dove sette anni prima avevo preso due cavalli. Stavolta erano tre, ed erano di Gennaro Fortunato, un signore del paese mio. Li portava un garzone. Alzò le mani prima ancora che uscissimo.'
        ],
        opzioni: [
          { id: 'terra', etichetta: '«Faccia a terra»',
            testo: ['Erano le stesse parole della prima volta, e adesso mi venivano da sole. Il garzone si mise giù, si sistemò pure il cappello sotto la faccia. D\'Amato e Di Biase erano già sui cavalli. Non c\'era stato bisogno di dire a nessuno che cosa fare.'],
            effetti: [{ qualita: ['banda', 1] }] },
          { id: 'nome', se: { qualita: ['paura', '<=', 1] }, etichetta: '«Di\' al padrone tuo chi è stato»',
            testo: ['«E chi è stato?», chiese il garzone. Aveva ragione, non l\'avevo detto. Mi aggiustai la giacca. «Crocco», dissi. Di Biase bestemmiò. Dopo una settimana lo sapevano tutti, e io ero contento. Che stupido.'],
            effetti: [{ qualita: ['paura', 1] }, { memoria: '«Crocco», dissi. E mi aggiustai la giacca.' }] },
          { id: 'conosce', se: { qualita: ['paura', '>', 1] }, etichetta: 'Gli chiedo se sa chi sono',
            testo: ['«Crocco», disse, prima ancora che finissi. Non so da chi l\'aveva sentito. Si levò il cappello e se lo mise sulla pancia, come si fa in chiesa. Di Biase rise. Io no, e per tutta la strada mi tenni dritto sul cavallo, che non mi vedeva nessuno.'],
            effetti: [{ qualita: ['paura', 1] }, { memoria: 'Un garzone che dice il mio nome prima di me.' }] }
        ],
        prossimo: 'c3_carte_sessanta'
      },

      c3_carte_sessanta: {
        tipo: 'carte', titolo: 'Da maggio ad agosto', anno: '1860', immagine: vignetta('carte'),
        intro: ['Poi ci fu un canonico, cioè un prete di quelli importanti: lo prendemmo per farci dare i soldi. Il signore ha la lista. Stavolta legge lui, e io dico sì, oppure che non mi ricordo.'],
        voci: [
          { chi: 'La sentenza del 1872', fonte: 'Corte d\'assise di Potenza, 11 settembre 1872, da una trascrizione in rete', tono: 'accusatorio', etichetta: 'documentato',
            testo: ['Mette in fila i nomi: Gennaro Fortunato, i tre cavalli; il canonico Domenico Rapolla, derubato; il canonico Vincenzo Mugnolo, sequestrato; Michele Anastasia, sequestrato a luglio; i fratelli Perretta, i Perrella, Giovanni Spaziante, Michele Fusco. E uno scontro con la forza pubblica, a giugno, dove rischiò di morire Sebastiano Matone.'] },
          { chi: 'Carmine Crocco, davanti ai giudici', fonte: 'Interrogatorio di Potenza, agosto 1872', tono: 'neutro', etichetta: 'documentato',
            testo: ['Ammette «varii reati», «unito ad altri due compagni, Vincenzo d\'Amato e Michele Di Biase». Di una banda non parla.'] },
          { chi: 'Basilide Del Zio, medico', fonte: 'Il brigante Crocco e la sua autobiografia, 1903, cap. I', tono: 'accusatorio', etichetta: 'controverso',
            testo: ['Per lui in primavera Crocco è già «capo di una prima banda, formata quasi tutta di coloni del bosco Lagopesole», cioè di contadini. D\'Amato lì non c\'è: accanto a Di Biase mette Vincenzo Mastronardi, di Ferrandina. Ma una relazione del 1861, in fondo al suo libro, dice che erano lo stesso uomo.'] },
          { chi: 'Chi ha preparato questo gioco', fonte: 'Ricerca sulle fonti disponibili in rete, 2026', tono: 'neutro', etichetta: 'controverso',
            testo: ['Di signori che in quei mesi lo proteggessero non ha trovato traccia. Di signori derubati, sì.'] },
          { chi: 'Francesco Libutti, massaro di Gennaro Fortunato', fonte: 'Testimonianza al processo del 1872, da E. Cinnella, cap. III', tono: 'indulgente', etichetta: 'documentato',
            testo: ['I tre cavalli, dice, Crocco li restituì, sempre a maggio. Crocco lo aveva già detto alla corte: erano serviti per una passeggiata. Il presidente non gli aveva creduto.'] },
          { chi: 'Carmine Pinto, storico', fonte: 'Il brigante e il generale, 2022, cap. 1', tono: 'accusatorio', etichetta: 'controverso',
            testo: ['Conta sette uomini, e mette in quei mesi anche il primo omicidio di Crocco. Gennaro Fortunato, che qui è un derubato, per lui era anche un suo vecchio protettore.'] }
        ],
        sblocca: ['c3_arch_sessanta'], prossimo: 'c3_mappa'
      },

      // ------------------------------------------------------------ chiusura
      c3_due_colonne: {
        tipo: 'scelta', luogo: 'Portoferraio, il carcere', anno: 'primi anni del Novecento', titolo: 'Due colonne',
        immagine: vignetta('carte'),
        effetti: [{ archivio: 'c3_arch_pieghe' }],
        testo: [
          'Il signore gira il quaderno verso di me. A sinistra della riga c\'è quello che ho detto io. A destra, quello che dicono le carte.',
          { se: { flag: 'c3_intatto' }, testo: 'Lettini: *non lo toccò nessuno*. A destra: *percosso*.' },
          { se: { scelto: ['c3_sera', 'cavallo'] }, testo: 'Lettini: *gli riportò un cavallo*. A destra: *due cavalli, rubati*.' },
          { se: { scelto: ['c3_potenza', 'vile'] }, testo: 'La condanna: *per un vile ucciso*. A destra: *cinque furti*.' },
          { se: { scelto: ['c3_fontana', 'sangue'] }, testo: 'La fuga: *quattro soldati e un coltello*. A destra: *senza violenza*.' },
          { se: { scelto: ['c3_vedova', 'nome'] }, testo: 'I denari: *a Carmela, vedova*. A destra non c\'è niente.' },
          { se: { scelto: ['c3_vedova', 'zitto'] }, testo: 'I denari: *a una vedova, di cui non fa il nome*. A destra non c\'è niente.' },
          { se: { non: { uno: [{ flag: 'c3_intatto' }, { scelto: ['c3_sera', 'cavallo'] }, { scelto: ['c3_potenza', 'vile'] }, { scelto: ['c3_fontana', 'sangue'] }, { scelto: ['c3_vedova', 'nome'] }, { scelto: ['c3_vedova', 'zitto'] }] } }, testo: 'Oggi le due colonne vanno quasi d\'accordo. Gira indietro, alle pagine dei giorni scorsi, e lì la colonna di sinistra è lunga il doppio.' },
          'Quello di sinistra lo conosco bene. La notte, qua dentro, mi fa compagnia lui. Quello di destra rubava cavalli.',
          '«Quale tengo?», dice il signore.'
        ],
        opzioni: [
          { id: 'sinistra', etichetta: '«Quello di sinistra»',
            testo: ['«Le carte però restano», dice. E che restino. Con la penna ripassa la riga in mezzo, più grossa, e a destra continua a scrivere.'] },
          { id: 'destra', etichetta: '«Quello di destra»',
            testo: ['Non se l\'aspettava. Va per cancellare la colonna di sinistra, e gli fermo la mano. Cancellare no, gli dico. Ci ho messo quarant\'anni.'] }
        ],
        prossimo: FINALI
      },

      c3_una_colonna: {
        tipo: 'scelta', luogo: 'Portoferraio, il carcere', anno: 'primi anni del Novecento', titolo: 'Una colonna',
        immagine: vignetta('carte'),
        effetti: [{ archivio: 'c3_arch_pieghe' }],
        testo: [
          'Il signore mette i fogli del tribunale accanto al quaderno e li scorre insieme, col dito. Ogni tanto si ferma, poi va avanti. «Quasi tutto torna», dice. «Non capita spesso.»',
          'Guardo la pagina. Tre o quattro nomi di gente derubata, qualche cavallo, un muro basso. Otto anni, e stanno in una pagina.',
          'La notte sono più lunghi, e nel bosco c\'è uno più grosso di me, e gli altri si levano il cappello. Oggi non è venuto.',
          '«Aggiungo qualcosa?», dice il signore.'
        ],
        opzioni: [
          { id: 'resta', etichetta: '«No, lasciate così»',
            testo: ['Soffia sull\'inchiostro. *Ladro di cavalli*, c\'è scritto, e la mano è sua ma le parole sono mie. Rilette da un altro fanno più freddo.'] },
          { id: 'aggiungo', etichetta: '«Scrivete che mi conoscevano tutti»',
            testo: ['Alza gli occhi. «Nel \'53?» Dopo, gli dico. Più tardi. Scrive *più tardi*, e quella parola resta sola in fondo alla pagina.'] }
        ],
        prossimo: FINALI
      },

      // ------------------------------------------------------------- finali
      c3_fine_mani: {
        tipo: 'fine', luogo: 'Portoferraio, il carcere', anno: 'primi anni del Novecento', titolo: 'La caviglia',
        capitolo_successivo: 'c4', immagine: vignetta('portoferraio'),
        testo: [
          'Si è fatto tardi. Il signore asciuga il pennino, e intanto mi guarda la mano. Mi sto grattando la caviglia, e non me n\'ero accorto.',
          '«È il ferro?» Quello di Brindisi, dico. Prude ancora.',
          'Non mi chiede di Gerardo. Il nome però l\'ha scritto, lo vedo da qui, e accanto ha lasciato un pezzo di riga bianco.',
          { se: { scelto: ['c3_luglio', 'adesso'] }, testo: 'Potrei dirgli che proprio lì, sopra l\'anello, una notte mi tennero due mani. Non glielo dico.' },
          'Restiamo zitti tutti e due, parecchio. Lui ha già il cappello in mano e non si alza.',
          CODA[0], CODA[1], CODA[2], CODA[3],
          '«Domani l\'agosto del \'60», dice alla fine.',
          'La guardia apre. Io mi sto ancora grattando.'
        ]
      },

      c3_fine_segno: {
        tipo: 'fine', luogo: 'Portoferraio, il carcere', anno: 'primi anni del Novecento', titolo: 'Il segno',
        capitolo_successivo: 'c4', immagine: vignetta('portoferraio'),
        testo: [
          'Si è fatto tardi. Il signore asciuga il pennino, e intanto mi guarda la mano. Mi sto grattando la caviglia, e non me n\'ero accorto.',
          '«È il ferro?» Quello di Brindisi, dico. Prude ancora.',
          '«E quell\'altro, Gerardo? Che fine ha fatto?» Non lo so, dico. Se è vivo, si sta grattando pure lui.',
          { se: { scelto: ['c3_luglio', 'adesso'] }, testo: 'Una notte arrivò a un muro prima di me, e si voltò. Questo lo tengo per me.' },
          CODA[0], CODA[1], CODA[2], CODA[3],
          '«Domani l\'agosto del \'60», dice alla fine.',
          'La guardia apre. Io mi sto ancora grattando.'
        ]
      },

      c3_fine_nome: {
        tipo: 'fine', luogo: 'Portoferraio, il carcere', anno: 'primi anni del Novecento', titolo: 'Un nome sbagliato',
        capitolo_successivo: 'c4', immagine: vignetta('portoferraio'),
        testo: [
          'Si è fatto tardi. Il signore rilegge a mezza voce. «Alla guardia lei fece il nome di Mastro Ciro.» Era sua, la lima, dico.',
          '«Quindi fece la spia.»',
          'La feci male, dico. Mi sto grattando la caviglia, e non me n\'ero accorto. Lui se n\'è accorto.',
          '«È il ferro?» Quello di Brindisi, dico. Prude ancora.',
          { se: { scelto: ['c3_luglio', 'adesso'] }, testo: 'Quattro soldati nel cortile, all\'ombra. Certe notti li conto ancora.' },
          CODA[0], CODA[1], CODA[2], CODA[3],
          '«Domani l\'agosto del \'60», dice alla fine.',
          'La guardia apre. Io mi sto ancora grattando.'
        ]
      },

      // Chi non ha raccontato della lima: del bagno penale resta il prurito.
      c3_fine_bianca: {
        tipo: 'fine', luogo: 'Portoferraio, il carcere', anno: 'primi anni del Novecento', titolo: 'Quattro anni',
        capitolo_successivo: 'c4', immagine: vignetta('portoferraio'),
        testo: [
          'Si è fatto tardi. Il signore asciuga il pennino, e intanto mi guarda la mano. Mi sto grattando la caviglia, e non me n\'ero accorto.',
          '«È il ferro?» Quello di Brindisi, dico. Prude ancora.',
          '«Quattro anni, là dentro», dice. «Me ne ha detto poco. C\'era qualcuno con lei?»',
          'C\'era una catena, gli dico, e dall\'altra parte c\'era uno. Aspetta il nome. Io guardo il mare. Ha scritto *Brindisi* in cima a una pagina, e la pagina la lascia così.',
          CODA[0], CODA[1], CODA[2], CODA[3],
          '«Domani l\'agosto del \'60», dice alla fine.',
          'La guardia apre. Io mi sto ancora grattando.'
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
