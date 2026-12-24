// Capitolo 9, «Epilogo» (1872–1905). Formato: docs/SPEC.md. Base storica: docs/fonti_c7_c9.md e docs/fonti.md.
(function (root) {
  var B = root.BRIGANTI;

  // «portoferraio» e «carte» sono del capitolo 1; le altre stanno in docs/immagini_c9.md.
  var VIGNETTE = {
    portoferraio: ['Un vecchio detenuto dalla barba bianca scrive a un tavolo in una cella; dalla finestra con le sbarre si vede il mare con una vela.', 'Portoferraio, il bagno penale.'],
    carte: ['Su un tavolo scuro un manoscritto, un fascicolo legato con lo spago e chiuso da un sigillo, un foglio stracciato, un calamaio con la penna.', 'Le carte.'],
    c9_aula: ['Un\'aula di tribunale vista da dietro l\'imputato, in piedi tra due carabinieri; davanti a lui il banco dei giudici, di lato i giurati seduti.', 'Potenza, agosto 1872.'],
    c9_attesa: ['Un uomo dalla barba scura seduto sul bordo di un tavolaccio, che guarda una porta chiusa da cui entra una lama di luce.', 'La mattina, quando gira la chiave.'],
    c9_firma: ['Una guardia tiene un foglio aperto su una panca davanti a un detenuto; accanto, un calamaio e una penna.', 'Il foglio del re.'],
    c9_metro: ['Un medico giovane misura con un nastro la testa di un detenuto rasato, seduto su uno sgabello; su un tavolino un foglio con un profilo disegnato.', 'Santo Stefano, 1886.'],
    c9_quaderno: ['Un vecchio detenuto chino su un quaderno aperto, con una penna in mano; dall\'altra parte del tavolo un uomo in abito scuro tiene ferma la pagina con un dito.', 'Il quaderno.'],
    c9_gancio: ['Un vecchio in divisa a righe, solo, di spalle, tocca con due dita una pesante porta chiusa; dietro di lui uno sgabello vuoto.', 'La porta.']
  };
  function vignetta(nome) {
    return { src: 'img/vignette/' + nome + '.svg', alt: VIGNETTE[nome][0], didascalia: VIGNETTE[nome][1] };
  }
  function disegno(id, alt) {
    return { src: 'img/schede/' + id + '.svg', alt: alt, didascalia: 'Disegno d\'invenzione' };
  }

  var SCHIZZO = {
    src: 'img/epoca/crocco_schizzo_penta.jpg',
    alt: 'Disegno a penna del profilo di un uomo anziano, rasato, con la giubba del carcere.',
    didascalia: 'Crocco detenuto a Santo Stefano. È un disegno di Penta, non una fotografia.',
    credito: 'Disegno di Pasquale Penta. Wikimedia Commons, pubblico dominio.'
  };

  var AUTOBIOGRAFIA = 'Carmine Crocco, autobiografia, in Eugenio Massa (a cura di), Gli ultimi briganti della Basilicata, Melfi 1903; ristampata come Come divenni brigante';
  var DBI = 'Luigi Agnello, «Crocco Donatelli, Carmine», Dizionario Biografico degli Italiani, vol. 31, 1985';
  var DEL_ZIO = 'Basilide Del Zio, Il brigante Crocco e la sua autobiografia, Melfi 1903';
  var RIBOLLA = 'Intervista a Crocco in R. Ribolla, Voci dall\'ergastolo, 1903';
  var CASCELLA = 'Francesco Cascella, Il brigantaggio, 1907 (frammenti di un secondo manoscritto di Crocco)';
  var DI_GIACOMO = 'Salvatore Di Giacomo, Per la storia del brigantaggio nel Napoletano, 1904';
  var CALEFATI = 'Calefati, Il revival del brigantaggio meridionale tra storiografia e mitografia, pandorarivista.it';
  var SENTENZA = 'Sentenza della Corte d\'assise di Potenza, 11 settembre 1872, nella trascrizione in rete aggiunta a una ristampa di Del Zio (il libro del 1903 non la contiene)';
  var MONTANELLI = 'Indro Montanelli, Storia d\'Italia, vol. VI, Rizzoli 1979, capitolo «I briganti»';
  var CINNELLA = 'Ettore Cinnella, Carmine Crocco. Un brigante nella grande storia, Della Porta 2010';
  var PINTO = 'Carmine Pinto, Il brigante e il generale, Laterza 2022';

  B.registra({
    capitolo: {
      id: 'c9',
      numero: 9,
      titolo: 'Epilogo',
      periodo: '1872–1905',
      inizio: 'c9_apertura',
      orme: 'scalzo'
    },

    // ============================================================== persone
    persone: {
      c9_presidente: {
        nome: 'Il presidente della corte', chiamata: 'Signor presidente', ruolo: 'dirige il processo, a Potenza', legame_iniziale: 0,
        impressioni: {
          bassa: 'Sfoglia le carte mentre parlo.',
          media: 'Mi fa finire le frasi. Poi le fa scrivere.',
          alta: 'Mi guarda come se la risposta non la sapesse già.'
        }
      },
      c9_guardia: {
        nome: 'La guardia', chiamata: 'Capo', ruolo: 'guardia carceraria', legame_iniziale: 0,
        impressioni: {
          bassa: 'Conta i minuti, quando sta con me.',
          media: 'Mi porta il pane e non si ferma.',
          alta: 'Ogni tanto si appoggia al muro e resta un po\'.'
        }
      },
      c9_signore: {
        nome: 'Il signore col quaderno', chiamata: 'Signore', ruolo: 'viene ad ascoltarmi, e scrive', legame_iniziale: 0,
        impressioni: {
          bassa: 'Scrive meno di quello che dico.',
          media: 'Mi dà del lei e aspetta.',
          alta: 'Certe volte ascolta e si scorda di scrivere.'
        }
      }
    },

    // ============================================================= archivio
    archivio: {
      c9_arch_roma: {
        titolo: 'Prigioniero del papa', etichetta: 'controverso',
        testo: [
          'Crocco arrivò nello Stato Pontificio alla fine di agosto del 1864 con quattro compagni. Il Dizionario Biografico dà il 24; un rapporto da Frosinone lo mette a Veroli nella notte del 28. Finì in carcere, gli sequestrarono una forte somma e non fu consegnato all\'Italia. Nell\'aprile del 1867 lo imbarcarono per l\'Algeria: fu fermato a Marsiglia e rimandato indietro. Nel 1870 era a Paliano, e passò con il carcere al Regno d\'Italia. Fin qui le carte.',
          'Il resto lo racconta lui: di essersi presentato da solo al governatore di Roma, le diciannovemilaottocento lire, i tre mesi di carcere in Francia. Scrive anche di aver chiesto più volte di essere consegnato all\'Italia, e che non gli rispose nessuno.',
          'Le date di Paliano sono sue. I soldati italiani arrivano verso la fine di settembre del 1870, gli tolgono le catene e gli danno una cella con la luce. Lui però resta lì altri nove mesi, fino al 23 giugno 1871. Poi tredici mesi ad Avellino, e il 27 luglio 1872 Potenza.',
          'Com\'era quel carcere? Lui lo racconta durissimo. Nel novembre del 1864 un giornale di Napoli, «Il Popolo d\'Italia», lo descrive in un camerone con un centinaio di briganti che cantano, giocano, bevono e ogni tanto la sera escono. Per Cinnella la verità sta probabilmente a metà. Pani Rossi, un sottoprefetto di quegli anni, parlò di un «simulacro di prigionia».',
          'Anche il viaggio in Francia ha più versioni. Del Zio scrive che da Marsiglia lo portarono a Parigi, e poi indietro. Aggiunge che, quando la nave si fermò a Genova, il governo italiano lo fece arrestare, e Napoleone III lo pretese indietro.',
          'Il re Francesco II, a Roma, non lo vide. Lo disse lui stesso ai giudici di Potenza: non poté mai essere ammesso alla sua presenza. Se nel gioco il vecchio racconta di essere stato ricevuto, è un\'invenzione nostra, e le carte la smentiscono.',
          'A Roma lo accusarono per la morte del generale Borjes. Fu assolto, ma restò dentro.',
          'Perché non lo consegnarono? Nell\'autobiografia Crocco dice per i soldi, finiti nelle tasche «di qualche monsignore». Del governatore, Lorenzo Randi, scrive soltanto che non glieli volle ridare per comprarsi da mangiare. Il Dizionario Biografico scrive che il governo del papa non gli contestò altri reati, perché un processo avrebbe fatto vedere quanto c\'entrava con le bande.',
          'E perché non lo liberarono? Per non irritare l\'Italia, dice il Dizionario Biografico. Ai giudici Crocco disse che le autorità del papa avevano paura di essere accusate dall\'Italia di proteggere i briganti.'
        ],
        fonti: [DBI, AUTOBIOGRAFIA, DEL_ZIO + ', pp. 199–200', CINNELLA + ', cap. VIII', PINTO + ', «Sfida infernale» e «Polvere e altari»']
      },
      c9_arch_processo: {
        titolo: 'Il processo di Potenza', etichetta: 'documentato',
        testo: [
          'Crocco fu interrogato il 3 e 4 agosto 1872 e processato in Corte d\'assise. Presiedeva Alessandro Fava; il procuratore generale era Camillo Borrelli. La condanna a morte è dell\'11 settembre 1872. Del Zio, nel racconto, scrive 1873: è un errore, perché il testo della sentenza porta l\'altra data. Nel suo libro del 1903 quel testo non c\'è: l\'abbiamo letto in una trascrizione in rete, aggiunta a una ristampa. Scrive anche che il dibattimento durò tre mesi: cominciò il 20 agosto, e in tutto furono tre settimane.',
          'Quanti omicidi gli contestarono dipende da chi conta: sessantasette consumati e sette mancati secondo Del Zio, sessantadue consumati e tredici mancati secondo Crocco. Sono capi d\'accusa, non il conto dei morti.',
          'Crocco dà altre date, e non sempre le stesse. Nell\'autobiografia il processo si apre il 14 agosto 1872. Nel manoscritto pubblicato da Cascella compare davanti alla corte il 15, e la causa finisce il 12 settembre. Sui conti invece i due testi vanno d\'accordo: settantacinque omicidi, e danni per un milione e duecentomila lire.',
          'Di quello che si disse in aula, nelle sue memorie, tace. Scrive che andò come vanno «tutti i processi di questo mondo», che i particolari non li ricorda, e che comunque non vorrebbe esporli: stanno nell\'archivio di Potenza. Racconta un testimone soltanto, Pasquale Saraceno, che parlò bene di lui. Le due donne di Ruvo e i fratelli Nodola non li nomina.',
          'Gli atti furono stampati a Potenza nello stesso 1872. Noi non li abbiamo letti: li conosciamo da Cinnella e da Pinto. Quando gli chiesero che cosa possedesse, Crocco rispose: «possiedo tutto il mondo». Le domande del presidente, in questo gioco, sono inventate.',
          'I due storici lo giudicano in modo diverso. Per Cinnella il processo fu regolare, ma la condanna era decisa in partenza. Per Pinto fu una cosa svelta: su circa centotrenta procedimenti aperti se ne scelsero trentasei, e restarono fuori intere stagioni della sua vita di capobanda.',
          'Del Zio riporta che cosa rispose al presidente, che gli dava del birbante o dello sventurato: «Mai pace con nessun Governo ed in alcuna epoca». Poi chiese di farla, la pace: «Queste quattro ossa mi sono rimaste».'
        ],
        fonti: [SENTENZA, DEL_ZIO + ', cap. V', DBI, AUTOBIOGRAFIA, CINNELLA + ', cap. VIII', PINTO + ', «Polvere e altari»', CASCELLA]
      },
      c9_arch_vittime: {
        titolo: 'I nomi nella sentenza', etichetta: 'documentato',
        testo: [
          'La pena di morte fu data per Salvatore Mongelli, ucciso in una rapina l\'11 luglio 1861; per i fratelli Vito, Giuseppe e Donato Nodola, che la sentenza dice uccisi per ordine di Crocco il 15 luglio 1861, alla masseria Ferrandina di Ruvo del Monte; per Grazia D\'Alessio e Maria Nicola Suozzi, uccise a Ruvo il 21 dicembre 1862; per i morti di Calitri e di Genzano.',
          'A Calitri, il 7 aprile 1862, erano morti sei uomini della forza pubblica: Antonio Corrado, Francesco Manisco, Fortunato Cioffi, Giovanni Campagnoli, Gaetano De Marchi, Pasquale Livertella.',
          'I punti di colpevolezza sono quaranta. In altri ci sono Maria Giuditta Bonelli, Giovanna Spinazzola e Maria Michela Fusco, uccise a Ripacandida nella notte del 30 giugno 1863. E sei uomini di Lavello, uccisi il 24 giugno 1862: Mauro Sciarra, Saverio Ghionna, Domenico Petrone, Antonio D\'Elia, Nicola di Ruvo, Mauro Petrilli.',
          'Un punto non torna. Per l\'uccisione di Benedetto Finiguerra, di Lavello, il testo che abbiamo letto dà la data del 7 giugno 1866. In quei giorni Crocco era in carcere dal papa. Forse è un errore di stampa: l\'originale non l\'abbiamo visto.',
          'Che cosa rispose Crocco, lo riferisce Cinnella dagli atti. Per i sei di Lavello diede la colpa a Coppa: «Se ho da essere dichiarato infame per questo reato, mi schiaccio il cranio vicino alla ferrata». Per le due donne di Ruvo l\'accusa parlò di gelosia; lui fece il nome di un altro capo, Nicola Mazzariello.',
          'Di queste persone, nelle carte che abbiamo letto, restano il nome, il paese e il giorno. I briganti fucilati dai soldati senza processo spesso non hanno nemmeno quello. Quello che il vecchio risponde nel gioco, quando li sente, è inventato, anche quando dice che a Ruvo non c\'era. Al processo vero la sua difesa era stata un\'altra. La sentenza, per quelle due donne, lo dichiara colpevole.'
        ],
        fonti: [SENTENZA, CINNELLA + ', cap. VII']
      },
      c9_arch_commutazione: {
        titolo: 'Perché non lo uccisero', etichetta: 'controverso',
        testo: [
          'Il regio decreto è del 13 settembre 1874: la pena di morte diventa lavori forzati a vita. Il motivo non lo conosciamo.',
          'Del Zio sospetta pressioni della Francia. Ricorda che la difesa, in aula, aveva parlato di accordi tra il governo del papa, quello francese e quello italiano. Il Dizionario Biografico lo ritiene probabile. Una prova non l\'abbiamo trovata.',
          'Per Cinnella contò l\'eco che il processo ebbe fuori d\'Italia. Per Pinto non è possibile saperlo; ricorda che già allora si sospettò un accordo con i francesi.',
          'Crocco, da vecchio, si dice «riconoscente» a Vittorio Emanuele II, che lo aveva graziato. È il re contro cui aveva combattuto.',
          'Del Zio fa anche un confronto polemico: un altro condannato, Federico Aliano, fu decapitato il 14 agosto 1875. Pinto dice il 15.',
          'Nell\'autobiografia Crocco scrive che, quando era ancora nei boschi, a tenerlo lontano dalla resa era «lo spavento della galera in vita ben più terribile della morte combattendo».'
        ],
        fonti: [DEL_ZIO, DBI, AUTOBIOGRAFIA, RIBOLLA, CINNELLA + ', cap. VIII', PINTO + ', «Polvere e altari»']
      },
      c9_arch_penta: {
        titolo: 'Il dottor Penta', etichetta: 'documentato', immagine: SCHIZZO,
        testo: [
          'Pasquale Penta era un giovane medico quando incontrò Crocco a Santo Stefano, nel 1886 secondo il Dizionario Biografico; altri fanno pensare a qualche anno dopo. Lo descrisse alto un metro e settantacinque, robusto, lo sguardo sospettoso, il cranio non grande, cinquantacinque centimetri, con un rosario e degli amuleti. Pubblicò le sue note nel 1901.',
          'Veniva dalla scuola di Lombroso, e come Lombroso misurava le teste. Ma su Crocco arrivò a un\'altra conclusione. Per lui non era un delinquente nato: era un uomo «primitivo», «capace di bene e di male», e a farne un brigante erano state anche le circostanze. Pensava però che potesse avere in sé il germe della pazzia della madre. Lo racconta Cinnella, che ha letto il saggio.',
          'Anche questo resta lo sguardo di uno che ordina gli uomini per specie.',
          { se: { scelto: ['c9_metro', 'febbre'] }, testo: 'Secondo Del Zio, che lo riassume, Penta scrive che la madre morì nel manicomio di Aversa. La risposta sulla febbre è di questa partita.' },
          { se: { non: { scelto: ['c9_metro', 'febbre'] } }, testo: 'Secondo Del Zio, che lo riassume, Penta scrive che la madre morì nel manicomio di Aversa. Il colloquio, come lo racconta il gioco, è inventato.' }
        ],
        fonti: ['Voce «Penta, Pasquale», Dizionario Biografico degli Italiani', DEL_ZIO + ', pp. 203–204', CINNELLA + ', cap. I', PINTO + ', «Polvere e altari»']
      },
      c9_arch_intervista: {
        titolo: 'Matricola 2351', etichetta: 'documentato',
        testo: [
          'Nel 1902 andarono davvero a trovare Crocco a Portoferraio. Era una visita di studenti dell\'università di Siena alle carceri dell\'Elba, con il professor Salvatore Ottolenghi, medico della scuola di Lombroso. Il resoconto lo scrisse uno di loro, Romolo Ribolla. Il detenuto era la matricola 2351.',
          'Ribolla scrive che Crocco ha settantasei anni. L\'atto di nascita dice 5 giugno 1830: nel 1902 ne compiva settantadue. Chi abbia sbagliato, il vecchio, il registro o lo studente, non lo sappiamo.',
          'Gli chiesero degli omicidi. «Mi accusano di molti, ma io non ne ho commessi che due.» E gli altri? «Perché io ero il capo e davo gli ordini di ammazzare, ma non uccidevo di mia mano.»',
          'Gli chiesero anche come si poteva frenare il brigantaggio. «Colla clemenza.»',
          'In quel resoconto Crocco dice di aver pianto per il re Umberto I, ucciso nel 1900, e spiega perché: «se non avessero ammazzato quell\'innocente uomo, forse io morivo a casa mia». Sperava nella grazia. È una fonte sola, e a scriverla non fu lui.'
        ],
        fonti: [RIBOLLA, CINNELLA + ', cap. I', DBI]
      },
      c9_arch_visitatori: {
        titolo: 'Chi andò davvero a trovarlo', etichetta: 'documentato',
        testo: [
          'Il signore col quaderno è inventato. Qualcuno, però, con Crocco in carcere parlò davvero, e ne restano i racconti.',
          'Il primo è il medico Pasquale Penta, a Santo Stefano, nel 1886. Lo raccontò anni dopo, in un caffè di Napoli, allo scrittore Salvatore Di Giacomo, che lo mise per iscritto. Il detenuto era diventato tranquillo, curava i compagni malati e «se ne restava al Bagno a far la calza». Ma quando si nominava Giuseppe Caruso stringeva i pugni. Crocco gli aveva anche scritto tutta la sua storia: «un documento prezioso per me, che poi, non so come, andò disperso».',
          'Di Giacomo, in quel carcere, non dice di esserci stato. E avverte che nel racconto degli intervistati può «scivolare la menzogna o l\'esagerazione».',
          'Poi venne la visita di Portoferraio, con il professor Ottolenghi e lo studente Romolo Ribolla. Ribolla lo descrive in lacrime, a capo scoperto. Alla fine Crocco saluta così: «vale più questo onore che mi avete fatto che tutti gli onori del mondo!»',
          'Sono racconti di uomini istruiti, che andavano a vedere un brigante famoso. Che cosa pensasse lui di loro, quando la porta si chiudeva, non l\'ha scritto nessuno.'
        ],
        fonti: [DI_GIACOMO, RIBOLLA, CINNELLA + ', cap. I']
      },
      c9_arch_massa: {
        titolo: 'Il libro del capitano', etichetta: 'controverso',
        testo: [
          'Il titolo intero è Gli ultimi briganti della Basilicata. C. Donatelli Crocco e G. Caruso. Nello stesso libro, dunque, stanno la vita di Crocco e quella di Giuseppe Caruso, che lasciò le bande nel 1863 e guidò i soldati. Dei colloqui con Caruso conosciamo solo i passi citati da Cinnella.',
          'Crocco cominciò a scrivere nel marzo del 1889, a Santo Stefano. Massa, nella prefazione, assicura di non aver toccato niente, nemmeno la grafia. Cinnella non gli crede, e il Dizionario Biografico parla di una correzione minuta. Quanto abbia cambiato, però, non si sa.',
          'Cinnella fa tre ipotesi: Massa riscrisse un abbozzo di Crocco; oppure mise in bella degli appunti presi a voce, ma è meno probabile; oppure il testo gli arrivò già ripulito da un altro. Fa sua la formula di un altro studioso, Ravasi: «quasi certamente apocrifa, ma attendibile al tempo stesso». Vuol dire che la penna non è di Crocco, ma il modo di pensare sì.',
          'Pinto è più freddo. Per lui il capitano «ripulì le storie», e dove il libro coincide con il processo conferma quello che Crocco voleva far credere, più che i fatti.',
          'Del Zio, il primo a leggerla, all\'inizio non credeva che l\'avesse scritta Crocco. Poi si convinse, perché solo lui poteva conoscere così bene luoghi e persone. Sulla verità, però, è duro: «Mentisce in molti punti, esagera in altri, occulta quasi sempre e costantemente le sue brutalità».',
          'Nella prefazione Del Zio riporta anche dei versi che dà come di Crocco. Parlano di un «umile pastore» che, «Dai briganti promosso generale», adesso «Sconta in galera».',
          'Il manoscritto pubblicato da Cascella nel 1907 era arrivato da un medico di Termoli, con il timbro del carcere di Santo Stefano. È sgrammaticato, e nessuno dei due storici ne mette in dubbio la mano.',
          'Le parole che nel gioco Crocco dice al capitano, e quello che trova rileggendosi, sono inventate.'
        ],
        fonti: [AUTOBIOGRAFIA, DBI, CINNELLA + ', cap. I', PINTO + ', «Polvere e altari»', DEL_ZIO + ', prefazione']
      },
      c9_arch_morte: {
        titolo: 'Diciotto giugno 1905', etichetta: 'documentato',
        testo: [
          'Crocco morì detenuto a Portoferraio il 18 giugno 1905. Aveva settantacinque anni.',
          'Nell\'intervista di qualche anno prima dice che cosa vorrebbe: «Di morire dove sono nato.»',
          'Il direttore del carcere scrisse al sindaco di Rionero. Soldi non ne lasciava. C\'erano sei paia di calze, due maglie e due berretti da notte, tutto logoro: per averli la famiglia doveva mandare sessanta centesimi per il pacco. (Cinnella) La famiglia, scrive Pinto, protestò: si aspettava molto di più.',
          'Dove sia sepolto non l\'abbiamo trovato.'
        ],
        fonti: [DBI, RIBOLLA, CINNELLA + ', cap. VIII', PINTO + ', «Polvere e altari»']
      },
      c9_arch_cifre: {
        titolo: 'Quanti morti', etichetta: 'controverso',
        testo: [
          'Un conto sicuro dei morti di quella guerra non c\'è. La commissione d\'inchiesta di Massari, che si ferma al marzo 1863 e riguarda tutto il Mezzogiorno, conta 1.038 briganti fucilati e 2.413 morti negli scontri. Tra i soldati, poco più di trecento.',
          'Gli stessi due numeri, 1038 e 2413, Del Zio li dà per la sola Basilicata, e fino all\'agosto del 1863. Li prende da Pani Rossi. Una delle due attribuzioni è sbagliata, e noi seguiamo la relazione di Massari.',
          'Lo storico Franco Molfese, per gli anni dal 1861 al 1865, conterebbe 5.212 briganti uccisi o fucilati. È la cifra a cui si rimanda più spesso. Il suo libro non l\'abbiamo letto, e nelle fonti d\'epoca il numero non l\'abbiamo trovato.',
          'Un altro numero ha cambiato significato per strada. Montanelli fa dire al generale La Marmora: «abbiamo ucciso o fucilato 7.151 briganti». Nella relazione di Massari 7.151 è la somma di tutti: i morti, gli arrestati e quelli che si erano presentati da soli. I morti erano meno della metà.',
          'Girano anche numeri molto più alti, settantatremila, centomila e oltre. Nelle fonti d\'epoca che abbiamo letto non ci sono.'
        ],
        fonti: ['Giuseppe Massari, relazione alla Camera, 1863', MONTANELLI, 'Franco Molfese, Storia del brigantaggio dopo l\'Unità, 1964 (cifra riportata da altri)', DEL_ZIO]
      },
      c9_arch_memoria: {
        titolo: 'Chi racconta Crocco oggi', etichetta: 'controverso',
        testo: [
          'Per questo gioco abbiamo letto due libri di storici: Cinnella, Carmine Crocco, del 2010, e Pinto, Il brigante e il generale, del 2022. Molfese, Hobsbawm e Lupo no: ne riportiamo le tesi da chi li riassume. Chi vuole farsi un\'idea deve andare ai libri, non qui.',
          'Su una cosa Cinnella e Pinto sono d\'accordo: Crocco non fu né un rivoluzionario né un soldato del re. Poi si dividono. Cinnella guarda alla miseria dei contadini e ai «criminosi errori dei nuovi governanti»; e della giustizia verso il vecchio detenuto scrive che mostrò un volto «implacabile e ferrigno». Pinto guarda alle bande: un\'impresa di sequestri e di paura, con una bandiera politica, dentro una guerra tra meridionali.',
          'Prima degli storici, però, molti hanno letto Montanelli. Nella sua Storia d\'Italia, del 1979, il cane, il coniglio e la madre che impazzisce diventano «un patetico episodio» all\'origine di tutto, e il lettore non viene a sapere che a raccontarlo è soltanto Crocco. Montanelli lo fa condannare a vent\'anni per diserzione: il registro ne segna diciannove, per cinque furti. Le compagne dei briganti le dice «quasi tutte fucilate», e invece Filomena Pennacchio e Giuseppina Vitale ebbero vent\'anni di pena. Chiude con una frase di Nitti: «o emigrante, o brigante».',
          'Alla Grancia, a Brindisi di Montagna, uno spettacolo all\'interno di un parco mette in scena il brigantaggio dal 1799 al 1861. Il sito parla di trecento figuranti e di oltre quattrocentomila visitatori in diciassette anni. Quanto spazio abbia Crocco, là dentro, non l\'abbiamo trovato.',
          'Del romanzo di Alianello L\'eredità della priora fu fatto uno sceneggiato, tra il 1979 e il 1980.'
        ],
        fonti: [CALEFATI, 'Scheda del libro di Pinto, La guerra per il Mezzogiorno, laterza.it', 'parcograncia.it, «La storia bandita»', CINNELLA, PINTO, MONTANELLI]
      },
      c9_arch_scene: {
        titolo: 'Che cosa abbiamo inventato qui', etichetta: 'inventato',
        testo: [
          'Il processo ci fu, e finì come è raccontato. Sono nostre le domande del presidente e le risposte, i gesti dell\'avvocato, di Nardozza e del pubblico.',
          'La condanna, l\'attesa di due anni e il decreto del re sono veri. La guardia, il foglio da firmare e le mattine ad ascoltare la chiave li abbiamo inventati.',
          'Sono inventati il signore, il suo parente, il quaderno, i due elenchi, la domanda sul numero, Crocco che chiede di leggere il quaderno e ogni correzione. Sono inventati anche l\'ombra sul muro e tutti i finali. Le tre frasi che il vecchio dice al signore sul numero, sugli ordini e su dove vorrebbe morire somigliano però a quelle dell\'intervista vera.',
          'Certe volte il vecchio può raccontare le cose come avrebbe voluto che andassero: il re che lo riceve, lui che a Ruvo non c\'era, gli ordini che non dava nessuno. Queste versioni le abbiamo scritte noi. Le fonti dicono altro: dal re non fu mai ammesso, la sentenza lo condanna per le due donne di Ruvo, e nell\'intervista è lui a dire che gli ordini li dava.'
        ],
        fonti: []
      }
    },

    // =============================================================== schede
    schede: {
      c9_corte_assise: {
        nome: 'La Corte d\'assise', tipo: 'cosa', etichetta: 'documentato',
        nomi: ['Corte d\'assise'],
        testo: [
          'Il tribunale che giudicava i delitti più gravi. Accanto ai giudici di mestiere c\'erano i giurati.'
        ],
        immagine: disegno('c9_corte_assise', 'Il banco vuoto di una corte, con tre sedie alte e un campanello sul tavolo.')
      },
      c9_giurati: {
        nome: 'I giurati', tipo: 'cosa', etichetta: 'documentato',
        nomi: ['giurati'],
        testo: [
          'Cittadini, non giudici di mestiere, chiamati a dire se l\'accusato era colpevole. La pena la stabiliva poi la corte.'
        ],
        immagine: disegno('c9_giurati', 'Due file di sedie di legno vuote, dietro una balaustra, con qualche cappello posato sopra.')
      },
      c9_commutazione: {
        nome: 'La commutazione', tipo: 'cosa', etichetta: 'documentato',
        nomi: ['commutazione', 'commutato'],
        testo: [
          'Il cambio di una pena con un\'altra più leggera. Lo decideva il re, con un decreto. Non cancellava la condanna.'
        ],
        immagine: disegno('c9_commutazione', 'Un foglio con un grande sigillo di ceralacca, posato accanto a un paio di ceppi.')
      },
      c9_lavori_forzati: {
        nome: 'I lavori forzati a vita', tipo: 'cosa', etichetta: 'documentato',
        nomi: ['lavori forzati a vita', 'Lavori forzati a vita'],
        testo: [
          'Nell\'Italia di allora, la pena più pesante dopo quella di morte. Si scontava nei bagni penali, e finiva con la vita del condannato.'
        ],
        immagine: disegno('c9_lavori_forzati', 'Una giubba a righe da detenuto appesa a un chiodo, con sotto una catena e un paio di zoccoli.')
      },
      c9_paliano: {
        nome: 'Paliano', tipo: 'luogo', etichetta: 'documentato',
        nomi: ['Paliano'],
        testo: [
          'Un paese dello Stato Pontificio, con un carcere. Nel 1870 passò al Regno d\'Italia, insieme a Roma.'
        ],
        immagine: disegno('c9_paliano', 'Un grosso edificio dalle mura inclinate, in cima a un paese, con poche finestre piccole.')
      },
      c9_santo_stefano: {
        nome: 'Santo Stefano', tipo: 'luogo', etichetta: 'documentato',
        nomi: ['Santo Stefano'],
        testo: [
          'Uno dei carceri in cui Crocco scontò la pena, prima di Portoferraio.',
          'Ci arrivò negli anni Settanta. Nel marzo del 1889 ci cominciò a scrivere la sua vita. Quando ne partì non l\'abbiamo trovato.'
        ],
        immagine: disegno('c9_santo_stefano', 'Un cortile di carcere chiuso da file di celle tutte uguali, con un pozzo in mezzo.')
      },
      c9_lombroso: {
        nome: 'Lombroso', tipo: 'persona', etichetta: 'documentato',
        nomi: ['Lombroso'],
        testo: [
          'Studioso che sosteneva una teoria allora molto seguita: certi delinquenti lo sono dalla nascita, e lo si riconosce dal cranio e dal viso. Pasquale Penta veniva dalla sua scuola, ma non lo seguì in tutto.',
          'Quella teoria oggi non ha più valore scientifico.'
        ],
        immagine: disegno('c9_lombroso', 'Una testa di gesso segnata da linee, con accanto un compasso per misurare i crani.')
      },
      c9_penta: {
        nome: 'Pasquale Penta', tipo: 'persona', etichetta: 'documentato',
        nomi: ['Pasquale Penta', 'Penta'],
        testo: [
          'Medico, della scuola di Lombroso. Visitò Crocco in carcere, lo misurò e lo disegnò. Per lui Crocco non era un delinquente nato.',
          'Dice di aver avuto da lui una stesura della sua vita, e di averla smarrita.'
        ],
        immagine: SCHIZZO
      },
      c9_massa: {
        nome: 'Eugenio Massa', tipo: 'persona', etichetta: 'documentato',
        nomi: ['Eugenio Massa', 'capitano Massa', 'Massa'],
        testo: [
          'Capitano dell\'esercito. Nel 1903 fece stampare a Melfi l\'autobiografia di Crocco, dopo averne corretto la lingua.',
          'Quanto ci sia di suo, in quelle pagine, si discute ancora.'
        ],
        immagine: disegno('c9_massa', 'Una giacca da ufficiale sulla spalliera di una sedia; sul tavolo, fogli scritti a mano pieni di correzioni.')
      },
      c9_del_zio: {
        nome: 'Basilide Del Zio', tipo: 'persona', etichetta: 'documentato',
        nomi: ['Basilide Del Zio', 'Del Zio'],
        testo: [
          'Medico di Melfi; aveva lavorato per i distaccamenti militari. Nel 1903 pubblicò un libro contro Crocco e la sua autobiografia.',
          'È un avversario dichiarato. Però copiò documenti d\'archivio che senza di lui conosceremmo meno.'
        ],
        immagine: disegno('c9_del_zio', 'Una borsa da medico aperta su una scrivania, accanto a fascicoli legati con lo spago.')
      },
      c9_molfese: {
        nome: 'Molfese', tipo: 'persona', etichetta: 'documentato',
        nomi: ['Molfese'],
        testo: ['Storico. Il suo libro del 1964 sul brigantaggio dopo l\'Unità resta un punto di riferimento, anche per chi non è d\'accordo con lui.']
      },
      c9_hobsbawm: {
        nome: 'Hobsbawm', tipo: 'persona', etichetta: 'documentato',
        nomi: ['Hobsbawm'],
        testo: ['Storico. In Bandits, del 1969, mise insieme fuorilegge di paesi e di secoli diversi, e li chiamò banditi sociali. Tra loro mise anche Crocco.']
      },
      c9_alianello: {
        nome: 'Carlo Alianello', tipo: 'persona', etichetta: 'documentato',
        nomi: ['Alianello'],
        testo: ['Scrittore, autore di romanzi e di La conquista del Sud, del 1972. Paragona gli eccidi dell\'esercito dopo l\'Unità a quelli dei nazisti.']
      },
      c9_cinnella: {
        nome: 'Ettore Cinnella', tipo: 'persona', etichetta: 'documentato',
        nomi: ['Cinnella'],
        testo: ['Storico, autore nel 2010 di un libro su Crocco. Contesta parecchio di quello che Crocco racconta di sé. Non nasconde però gli errori e le durezze del nuovo Stato.']
      },
      c9_pinto: {
        nome: 'Pinto', tipo: 'persona', etichetta: 'documentato',
        nomi: ['Pinto'],
        testo: ['Storico, autore di La guerra per il Mezzogiorno, del 2019, e di Il brigante e il generale, del 2022, su Crocco e Pallavicini. Ha scritto anche la voce su Ninco Nanco nel Dizionario Biografico degli Italiani.']
      },
      c9_grancia: {
        nome: 'La Grancia', tipo: 'luogo', etichetta: 'documentato',
        nomi: ['Grancia'],
        testo: ['Un parco a Brindisi di Montagna, in Basilicata, dove si tiene lo spettacolo La storia bandita.']
      }
    },

    // ================================================================= nodi
    nodi: {

      // ---------------------------------------------------------- la cornice
      c9_apertura: {
        tipo: 'narrazione', luogo: 'Portoferraio, il carcere', anno: 'primi anni del Novecento', titolo: 'La porta di ferro',
        immagine: vignetta('portoferraio'),
        effetti: [{ incontra: 'c9_signore' }, { archivio: 'arch_cornice' }, { archivio: 'arch_portoferraio' }],
        testo: [
          'Oggi il signore col quaderno è arrivato presto. Ha contato le pagine che gli restano. Dice che forse finiamo.',
          'Eravamo rimasti alla porta di ferro, nell\'agosto del 1864. Avevo trentaquattro anni, e fino a un mese prima comandavo una banda a cavallo. A Roma c\'ero arrivato, e a Roma mi chiusero.',
          'Da allora di porte ne ho sentite chiudere tante: Roma, Paliano, Avellino, Potenza, Santo Stefano, questa. Sono quasi quarant\'anni. Quello che stava a cavallo lo vedo ancora, la notte, e ogni anno mi pare più alto.'
        ],
        prossimo: 'c9_mappa'
      },

      c9_mappa: {
        tipo: 'mappa', luogo: 'Portoferraio, il carcere', anno: 'primi anni del Novecento', titolo: 'Le ultime pagine',
        immagine: vignetta('portoferraio'),
        testo: [
          { se: { non: { episodio: 'c9_ep_processo' } }, testo: '«Da dove cominciamo?», dice. Di questi anni mi ricordo le porte e poco altro. Dove manca qualcosa ce la metto io.' },
          { se: { tutti: [{ episodio: 'c9_ep_processo' }, { non: { episodio: 'c9_ep_foglio' } }] }, testo: 'Il signore rimette in ordine la sentenza. Io a Potenza, certe notti, ci torno, e rispondo meglio.' },
          { se: { tutti: [{ episodio: 'c9_ep_foglio' }, { non: { episodio: 'c9_ep_capitano' } }] }, testo: 'Il signore tocca un libro che ha portato e non ha ancora aperto. C\'è il nome mio, sopra.' },
          { se: { episodio: 'c9_ep_capitano' }, testo: 'Le pagine sono quasi finite. Il signore guarda l\'ultima, poi guarda me. Ha una domanda, e se la tiene da quando è venuto la prima volta.' }
        ],
        episodi: [
          { id: 'c9_ep_papa', titolo: 'Sei anni del papa', nota: 'Roma, una nave, e un re che stava lì vicino.', vai: 'c9_roma' },
          { id: 'c9_ep_processo', titolo: 'Alzatevi', nota: 'Potenza, l\'agosto del 1872.', vai: 'c9_aula', obbligato: true },
          { id: 'c9_ep_parente', titolo: 'Il parente', nota: 'Una cosa che il signore mi disse l\'altro giorno.', vai: 'c9_parente' },
          { id: 'c9_ep_foglio', titolo: 'La chiave', nota: 'La sentenza, e le mattine dopo.', vai: 'c9_sentenza', obbligato: true, dopo: ['c9_ep_processo'] },
          { id: 'c9_ep_dottore', titolo: 'Il metro', nota: 'Un dottore giovane mi misura la testa.', vai: 'c9_metro', dopo: ['c9_ep_foglio'] },
          { id: 'c9_ep_capitano', titolo: 'Come parlo', nota: 'Comincio a scrivere io.', vai: 'c9_scrivere', obbligato: true, dopo: ['c9_ep_foglio'] },
          { id: 'c9_ep_ombra', titolo: 'Quello sul muro', nota: 'La sera, quando accendono il lume.', vai: 'c9_ombra', dopo: ['c9_ep_capitano'],
            se: { tutti: [{ qualita: ['ombra', '>=', 10] }, { non: { episodio: 'c9_ep_elenchi' } }] } },
          { id: 'c9_ep_elenchi', titolo: 'Due elenchi', nota: 'I nomi che nel quaderno non ci sono.', vai: 'c9_elenchi', dopo: ['c9_ep_capitano'],
            se: { non: { qualita: ['ombra', '>=', 10] } } }
        ],
        esci: 'Gli dico di farmi la domanda',
        prossimo: 'c9_numero'
      },

      // -------------------------------------- c9_ep_papa, «Sei anni del papa»
      c9_roma: {
        tipo: 'scelta', luogo: 'Portoferraio, il carcere', anno: 'primi anni del Novecento', titolo: 'Sei anni del papa',
        testo: [
          'Il papa lo credevo dalla parte mia. A Roma teneva in casa il re Francesco, quello che i Savoia avevano cacciato da Napoli, e noi nei paesi entravamo gridando il nome suo. Andai lì a cercare riparo e mi tennero dentro sei anni.',
          'Mi presero diciannovemilaottocento lire, e non le ho più viste. Nel 1867 mi misero su una nave per l\'Algeria. A Marsiglia mi fermarono, tre mesi di carcere pure lì, e poi indietro.',
          '«E il re?», dice il signore. «Stavate a Roma tutti e due. Lo vide?»',
          'Me lo sono immaginato tante volte che la stanza la so a memoria.'
        ],
        opzioni: [
          { id: 'ricevette', etichetta: '«Mi ricevette. Di notte, da solo.»',
            testo: [
              'Gli dico delle candele, del tappeto, del re che si alza in piedi quando entro io. Il signore scrive tutto. Poi cerca un foglio nella cartella e lo legge piano.',
              '«A Potenza lei disse ai giudici che non la fecero mai passare.»',
              '«Ai giudici non dicevo tutto», rispondo. Mette un segno piccolo al margine.'
            ],
            effetti: [{ qualita: ['ombra', 1] }, { memoria: 'Il re che si alza in piedi. Il signore ha fatto un segno al margine.' }, { archivio: 'c9_arch_roma' }] },
          { id: 'mai', etichetta: '«No. Non mi fecero mai passare.»',
            testo: [
              'Chiesi, e non mi fecero passare. Io stavo in cella e lui no. A Potenza, davanti ai giudici, dissi che era più infelice di me. Lo penso ancora.'
            ],
            effetti: [{ memoria: 'Il re stava a Roma, e non mi fecero mai passare.' }, { archivio: 'c9_arch_roma' }] }
        ],
        prossimo: 'c9_mappa'
      },

      // ------------------------------------------ c9_ep_processo, «Alzatevi»
      c9_aula: {
        tipo: 'narrazione', luogo: 'Potenza, Corte d\'assise', anno: 'agosto 1872', titolo: 'La terza volta a Potenza',
        immagine: vignetta('c9_aula'),
        testo: [
          'Nel settanta gli italiani si presero Roma, e con Roma presero pure me: stavo a Paliano, in un carcere del papa. Due anni dopo ero a Potenza, in Corte d\'assise, dove si fanno i processi per i delitti più gravi. Oltre ai giudici ci sono i giurati: gente che giudice non è, e che alla fine deve dire se sei colpevole.',
          'Da Potenza ero partito soldato, e ci ero tornato nel sessanta con quelli che cacciavano i Borbone. La terza volta ci entrai in mezzo ai carabinieri, e la gente era venuta apposta per vedermi.',
          'Il cancelliere si mise a leggere le accuse. Ogni tanto diceva il nome di un paese, e io, invece di ascoltare, pensavo alla strada per arrivarci.'
        ],
        prossimo: 'c9_alzatevi'
      },

      c9_alzatevi: {
        tipo: 'ordine_ricevuto', da: 'c9_presidente', luogo: 'Potenza, Corte d\'assise', anno: 'agosto 1872', titolo: 'Alzatevi',
        immagine: vignetta('c9_aula'),
        testo: [
          'Quando il cancelliere finì aveva la voce roca. Il presidente gli fece portare da bere. Non gridava, il presidente. Mi indicò con la penna.'
        ],
        ordine: 'Alzatevi. E dite ai giurati chi comandava.',
        esecuzioni: [
          { id: 'io', fatto: 'obbedito', etichetta: 'Mi alzo. «Comandavo io.»',
            testo: ['Mi uscì forte, più di quanto volevo. Erano otto anni che non lo dicevo a nessuno. Mi fece piacere dirlo, e credo che si vide.'],
            effetti: [{ qualita: ['paura', 1] }] },
          { id: 'guardo', fatto: 'a_modo_tuo', se: { qualita: ['paura', '>=', 10] }, etichetta: 'Mi alzo e guardo i giurati, uno per uno',
            testo: ['Non dissi niente. Li guardai dal primo all\'ultimo, e il terzo si mise a cercare qualcosa in tasca. Il presidente disse di scrivere che l\'imputato si era alzato. La gente dietro aveva smesso di parlare.'],
            effetti: [{ qualita: ['paura', 1] }] },
          { id: 'chi_voleva', fatto: 'a_modo_tuo', etichetta: 'Mi alzo. «Io comandavo i miei. Gli altri avevano i loro capi.»',
            testo: ['Era pure vero: le bande erano tante, e ognuna girava per conto suo. Il presidente fece segno al cancelliere di scriverlo come l\'avevo detto. «Tutto», disse. «Anche *i miei*.»'],
            effetti: [{ qualita: ['testa', 1] }] },
          { id: 'seduto', fatto: 'disobbedito', etichetta: 'Resto seduto',
            testo: ['Ci pensarono i carabinieri, uno per braccio. In piedi ci stetti lo stesso, ma non mi ero alzato io. In fondo qualcuno rise.'],
            effetti: [{ qualita: ['paura', -1] }, { legame: ['c9_presidente', -1] }] }
        ],
        rapporto: {
          domanda: 'E gli ordini di uccidere, chi li dava?',
          risposte: [
            { id: 'vero', detto: 'verita', etichetta: '«Io.»',
              testo: ['Il mio avvocato si mise una mano sulla fronte. Con lui eravamo rimasti d\'accordo diversamente. Il presidente non fece commenti: aspettò che lo scrivessero, e se lo fece rileggere.'],
              effetti: [{ qualita: ['banda', 1] }, { legame: ['c9_presidente', 2] }, { memoria: '«Io», dissi a Potenza. L\'avvocato si mise una mano sulla fronte.' }] },
            { id: 'altri', detto: 'mezza', etichetta: '«Io ero il capo. Ma a uccidere erano gli altri.»',
              testo: [
                'Era quello che avevamo deciso con l\'avvocato. «Gli altri chi?», disse il presidente. Dissi Ninco Nanco, che era stato il mio luogotenente. Era morto da otto anni, e non poteva venire a dire la sua.',
                { se: { qualita: ['banda', '>=', 10] }, testo: 'Tra la gente c\'era uno che era stato con noi. Si mise il cappello e uscì.' }
              ],
              effetti: [{ qualita: ['banda', -1] }, { memoria: 'A Potenza feci il nome di Ninco Nanco. Era morto da otto anni.' }] },
            { id: 'nessuno', detto: 'bugia', etichetta: '«Nessuno. Ognuno faceva da sé.»',
              testo: [
                { se: { tratto: 'mentire' }, testo: 'Lo dissi bene, con gli occhi fermi, come sapevo fare da ragazzo. Uno dei giurati fece pure sì con la testa.' },
                { se: { flag: 'c7_paura' }, testo: 'Chi era stato con me sapeva che non era vero. A chi faceva di testa sua, da noi, gliela facevo passare io.' },
                'Il presidente cercò tra le carte, adagio, e ne tirò fuori una. Non la lesse. Me la fece vedere da lontano e la rimise a posto.'
              ],
              effetti: [{ qualita: ['banda', -1] }, { legame: ['c9_presidente', -2] }, { memoria: '«Ognuno faceva da sé», dissi. Il presidente aveva una carta in mano.' }] }
          ]
        },
        prossimo: 'c9_ruvo'
      },

      c9_ruvo: {
        tipo: 'scelta', luogo: 'Portoferraio, il carcere', anno: 'primi anni del Novecento', titolo: 'Due donne di Ruvo',
        testo: [
          'Poi il presidente passò ai morti, uno alla volta. Di quasi tutti diceva il nome, il paese e il giorno. A un certo punto disse: Grazia D\'Alessio e Maria Nicola Suozzi, uccise a Ruvo il 21 dicembre 1862.',
          'Il signore mi ferma. «A Ruvo che cosa successe?»',
          '«Si fece quello che si faceva», dico.',
          'Lo scrive così, parola per parola. «E lei dov\'era?»'
        ],
        opzioni: [
          { id: 'non_cero', etichetta: '«Io non c\'ero. Lo seppi dopo.»',
            testo: ['Gli dico che stavo da un\'altra parte, con la neve, e che quando me lo raccontarono mi arrabbiai. La neve mi viene bene. Il signore chiede chi me lo raccontò. Il nome non mi viene.'],
            effetti: [{ qualita: ['ombra', 1] }, { memoria: '«A Ruvo non c\'ero», gli ho detto. Ci ho messo pure la neve.' }] },
          { id: 'no', etichetta: '«Come si chiamavano lo seppi in tribunale.»',
            testo: ['Dopo dieci anni, dal presidente. Non le conoscevo. Il signore ripete i nomi e mi chiede se li ha scritti giusti. Che ne so, gli dico. Allora li ricopia dalla sentenza, per intero.'],
            effetti: [{ memoria: 'Grazia D\'Alessio e Maria Nicola Suozzi. I nomi li seppi in tribunale.' }] },
          { id: 'tanti', etichetta: '«Ne sono morti tanti. Pure dei miei.»',
            testo: ['Lo dissi anche al presidente. «Dei vostri si parlerà», disse lui. «Adesso si parla di queste due.» E ripeté i nomi, più piano.'],
            effetti: [{ qualita: ['banda', 1] }, { memoria: 'Il presidente ripeté i nomi, più piano.' }] }
        ],
        prossimo: 'c9_carte_processo'
      },

      c9_carte_processo: {
        tipo: 'carte', titolo: 'Chi dava gli ordini', anno: '1872', immagine: vignetta('carte'),
        intro: ['Il signore si è fatto copiare la sentenza. La mette vicino a quello che ho scritto io.'],
        voci: [
          { chi: 'Carmine Crocco', fonte: 'Autobiografia, 1903', tono: 'indulgente', etichetta: 'controverso',
            testo: ['Si difende così: «io agii sotto l\'impulso d\'una forza maggiore, e che se gli uomini non mi avessero bersagliato sarei non dico un personaggio, ma un onesto pastore o contadino».'] },
          { chi: 'La sentenza', fonte: 'Corte d\'assise di Potenza, 11 settembre 1872, da una trascrizione in rete', tono: 'accusatorio', etichetta: 'documentato',
            testo: ['Lo dichiara colpevole anche come mandante. Dà la pena di morte, tra l\'altro, per Vito, Giuseppe e Donato Nodola, tre fratelli, e per Grazia D\'Alessio e Maria Nicola Suozzi.'] },
          { chi: 'Basilide Del Zio, medico e suo avversario', fonte: 'Il brigante Crocco e la sua autobiografia, 1903', tono: 'accusatorio', etichetta: 'controverso',
            testo: ['Riferisce che il presidente gli disse: «Carmine Crocco, sentite - O voi siete stato un gran birbante, o siete un grande sventurato.»'] },
          { chi: 'Cinnella e Pinto, storici', fonte: 'E. Cinnella, Carmine Crocco, 2010; C. Pinto, Il brigante e il generale, 2022', tono: 'neutro', etichetta: 'controverso',
            testo: ['Hanno letto tutti e due gli atti stampati. Per Cinnella certi testimoni lo scagionarono, e la condanna era già decisa. Per Pinto Crocco scaricò le stragi sui suoi uomini.'] },
          { chi: 'Carmine Crocco, trent\'anni dopo', fonte: 'Intervista a Portoferraio, in R. Ribolla, 1903', tono: 'popolare', etichetta: 'controverso',
            testo: ['«Perché io ero il capo e davo gli ordini di ammazzare, ma non uccidevo di mia mano.»'] },
          { chi: 'Questa partita', tono: 'neutro', etichetta: 'inventato',
            testo: [
              { se: { detto: ['c9_alzatevi', 'verita'] }, testo: 'Al presidente ha risposto che gli ordini di uccidere li dava lui.' },
              { se: { detto: ['c9_alzatevi', 'mezza'] }, testo: 'Al presidente ha risposto che uccidevano gli altri, e ha fatto il nome di un morto.' },
              { se: { detto: ['c9_alzatevi', 'bugia'] }, testo: 'Al presidente ha risposto che ordini non ne dava nessuno.' },
              { se: { scelto: ['c9_ruvo', 'non_cero'] }, testo: 'Al signore ha detto che a Ruvo non c\'era. La sentenza, per quelle due donne, lo condanna a morte.' }
            ] }
        ],
        sblocca: ['c9_arch_processo', 'c9_arch_vittime'], prossimo: 'c9_mappa'
      },

      // -------------------------------------------- c9_ep_foglio, «La chiave»
      c9_sentenza: {
        tipo: 'narrazione', luogo: 'Potenza', anno: '1872–1874', titolo: 'Undici settembre',
        immagine: vignetta('c9_attesa'),
        testo: [
          'L\'undici settembre mi fecero alzare un\'altra volta. La frase è corta, poi l\'ho vista anche stampata: «La Corte Condanna Carmine Crocco Donatelli alla pena di morte.»',
          'Michele Nardozza, uno di Rapolla processato con me, la sua pena l\'aveva già fatta aspettando, e poteva andare. Mi passò davanti e non sapeva che faccia fare.',
          'Io pensavo che mi venissero a prendere il giorno dopo. Invece niente. La mattina, quando sentivo girare la chiave, mi mettevo seduto e mi abbottonavo. Ed era il pane.',
          'Andò avanti così due anni.'
        ],
        effetti: [{ memoria: 'La chiave la mattina, e poi era il pane.' }],
        prossimo: 'c9_firma'
      },

      c9_firma: {
        tipo: 'ordine_ricevuto', da: 'c9_guardia', luogo: 'In carcere', anno: 'settembre 1874', titolo: 'Il foglio del re',
        immagine: vignetta('c9_firma'),
        testo: [
          'Una mattina di settembre la guardia entrò senza il pane. Aveva un foglio e me lo lesse in piedi. Il re mi aveva commutato la pena: non mi ammazzavano più, e in cambio restavo dentro finché campavo. Lavori forzati a vita.',
          'Il re era Vittorio Emanuele. Nel sessanta avevo preso il fucile dalla parte sua, nel sessantuno contro. In mezzo ci sono otto mesi.',
          'La guardia posò il foglio sulla panca, con la penna sopra.'
        ],
        ordine: 'Firma qua, che te l\'ho letto.',
        esecuzioni: [
          { id: 'firmo', fatto: 'obbedito', etichetta: 'Firmo',
            testo: ['Crocco Carmine, per intero. Mi tremò la mano e mi dispiacque, perché di solito scrivo bene. «Hai capito che c\'è scritto?», disse. Che devo morire in galera. «Meglio che domattina», disse lui.'],
            effetti: [{ qualita: ['paura', -1] }, { memoria: '«Meglio che domattina», disse la guardia.' }] },
          { id: 'leggo', fatto: 'a_modo_tuo', etichetta: 'Prima lo leggo io, poi firmo',
            testo: ['Lo lessi tutto, anche il timbro. Ci misi tanto che la guardia si appoggiò al muro. Cercavo il punto dove spiegavano perché. Non c\'era. Allora firmai.'],
            effetti: [{ qualita: ['testa', 1] }, { legame: ['c9_guardia', 1] }, { memoria: 'Cercavo il punto dove spiegavano perché.' }] },
          { id: 'non_firmo', fatto: 'disobbedito', etichetta: 'Non firmo',
            testo: ['Gli dissi che io al re non avevo chiesto niente. La guardia non se la prese. Scrisse lui, sotto, che me l\'aveva letto, e ci mise la firma sua. Andava bene uguale.'],
            effetti: [{ qualita: ['paura', 1] }, { legame: ['c9_guardia', -1] }, { memoria: 'Non firmai. Andava bene uguale.' }] }
        ],
        prossimo: 'c9_dopo_firma'
      },

      c9_dopo_firma: {
        tipo: 'narrazione', luogo: 'In carcere', anno: 'settembre 1874', titolo: 'Fino a sera',
        effetti: [{ archivio: 'c9_arch_commutazione' }],
        testo: [
          'Quando stavo nei boschi dicevo che era meglio una fucilata che la galera a vita. Alla guardia non lo dissi. Aspettai che uscisse e mi misi a dormire. Dormii fino a sera.'
        ],
        prossimo: 'c9_mappa'
      },

      // -------------------------------------------- c9_ep_dottore, «Il metro»
      c9_metro: {
        tipo: 'scelta', luogo: 'Santo Stefano, il carcere', anno: '1886', titolo: 'Il dottore col metro',
        immagine: vignetta('c9_metro'),
        testo: [
          'A Santo Stefano, un altro carcere, nel 1886 venne a vedermi un dottore giovane, Pasquale Penta. C\'era allora un professore, Lombroso, che diceva che delinquenti si nasce, e che si vede dalla testa. Penta veniva da quella scuola, e mi misurò la testa.',
          'Cinquantacinque centimetri. Rifece la misura. Secondo me se l\'aspettava più grossa.',
          'Si segnò il rosario e gli amuleti che portavo addosso, mi fece mettere di profilo e mi disegnò. Poi posò la matita e mi domandò di mia madre: di che cosa era morta.'
        ],
        opzioni: [
          { id: 'aversa', etichetta: '«È morta pazza, nel manicomio di Aversa.»',
            testo: ['Scrisse subito, e scrisse parecchio. Come c\'era finita, in manicomio, non me lo chiese. E io non glielo dissi.'],
            effetti: [{ qualita: ['cuore', -1] }, { memoria: 'Il dottore scrisse *Aversa* e non chiese altro.' }, { archivio: 'c9_arch_penta' }, { archivio: 'arch_madre' }] },
          { id: 'signore', etichetta: '«È morta per colpa di un signore.»',
            testo: ['Gli raccontai del cane, del calcio, di mio padre portato via con le mani legate. Parlai un\'ora. Lui ascoltava bene, faceva sì con la testa, e alla fine scrisse due righe.'],
            effetti: [{ qualita: ['cuore', 1] }, { memoria: 'Un\'ora a parlare di mia madre, e lui scrisse due righe.' }, { archivio: 'c9_arch_penta' }, { archivio: 'arch_madre' }] },
          { id: 'febbre', etichetta: '«Di febbre, come tutti.»',
            testo: ['Per la prima volta mi guardò in faccia. Il giorno dopo sapeva già del manicomio di Aversa: stava scritto nelle mie carte, disse. Era un po\' offeso.'],
            effetti: [{ qualita: ['testa', -1] }, { memoria: '«Di febbre», gli dissi. Il giorno dopo sapeva tutto.' }, { archivio: 'c9_arch_penta' }, { archivio: 'arch_madre' }] }
        ],
        prossimo: 'c9_mappa'
      },

      // ---------------------------------------- c9_ep_capitano, «Come parlo»
      c9_scrivere: {
        tipo: 'scelta', luogo: 'In carcere', anno: 'dal 1889', titolo: 'Come parlo',
        immagine: vignetta('portoferraio'),
        testo: [
          'Scrivevano tutti di me, e nessuno mi faceva leggere che cosa. Così nel 1889 cominciai a scrivere io.',
          'I fogli li ho dati al capitano Massa, un ufficiale dell\'esercito. Pensate un po\': dell\'esercito. Lui li ha messi a posto e li fa stampare.',
          'Io scrivo come parlo, e me ne vergognavo. Quando glieli diedi gli dissi una cosa sola.'
        ],
        opzioni: [
          { id: 'correggete', etichetta: '«Correggete tutto. Voi avete studiato.»',
            testo: ['E ha corretto. Ho trovato parole che in vita mia non ho mai detto. Però ci faccio bella figura. Certe le ho imparate, e adesso mi vengono, e non so più se sono mie o sue.'],
            effetti: [{ qualita: ['testa', -1] }, { memoria: 'Parole che non ho mai detto, e ci faccio bella figura.' }] },
          { id: 'parole', etichetta: '«Correggete le parole. I fatti lasciateli stare.»',
            testo: ['Mi disse di stare tranquillo. I fatti in effetti ci sono, ho controllato. Solo che dove io avevo scritto di corsa, perché di quella cosa non mi andava di parlare, adesso si legge così bene che uno ci si ferma.'],
            effetti: [{ qualita: ['testa', 1] }, { memoria: 'Dove avevo scritto di corsa, adesso si legge bene.' }] },
          { id: 'cosi', etichetta: '«Lasciateli come sono.»',
            testo: ['Mi disse che così non mi capiva nessuno. Mi mise davanti una riga mia e una riga sua, con dentro le stesse cose. La sua era più bella. Gli dissi di fare lui. La mia però me la sono tenuta.'],
            effetti: [{ qualita: ['cuore', 1] }, { memoria: 'Una riga mia e una riga sua. La sua era più bella.' }] }
        ],
        prossimo: 'c9_carte_mano'
      },

      c9_carte_mano: {
        tipo: 'carte', titolo: 'Chi l\'ha scritta', anno: '1889–1907', immagine: vignetta('carte'),
        intro: [
          'Il signore mi fa vedere il titolo del libro di Massa. I nomi sono due: il mio, e quello di Giuseppe Caruso, che era stato dei miei e poi portò i soldati a cercarmi.',
          '«Vi hanno messi insieme», dice. Ho visto.'
        ],
        voci: [
          { chi: 'Dizionario Biografico degli Italiani', fonte: 'Voce di L. Agnello, 1985', tono: 'neutro', etichetta: 'documentato',
            testo: ['Dice che Massa, con il consenso dell\'autore, corresse la lingua dialettale in modo pignolo.'] },
          { chi: 'Un altro manoscritto', fonte: 'In F. Cascella, Il brigantaggio, 1907', tono: 'popolare', etichetta: 'controverso',
            testo: ['Ne uscirono dei pezzi quattro anni dopo, senza correzioni. È ancora la vita di Crocco, ma molte cose vanno in un altro modo.'] },
          { chi: 'Basilide Del Zio, medico e suo avversario', fonte: 'Il brigante Crocco e la sua autobiografia, 1903', tono: 'accusatorio', etichetta: 'controverso',
            testo: ['Racconta che a Melfi molti non credevano che l\'avesse scritta lui. Del Zio invece ci crede, per come Crocco conosce i luoghi e le persone. Però avverte: «Mentisce in molti punti, esagera in altri».'] },
          { chi: 'Cinnella e Pinto, storici', fonte: 'E. Cinnella, Carmine Crocco, 2010; C. Pinto, Il brigante e il generale, 2022', tono: 'neutro', etichetta: 'controverso',
            testo: ['Per Cinnella la bella lingua è di un altro, ma la testa è quella di Crocco. Per Pinto il capitano «ripulì le storie», e il libro dice soprattutto come Crocco voleva essere ricordato.'] },
          { chi: 'Questa partita', tono: 'neutro', etichetta: 'inventato',
            testo: [
              { se: { scelto: ['c9_scrivere', 'correggete'] }, testo: 'Ha detto al capitano di correggere tutto.' },
              { se: { scelto: ['c9_scrivere', 'parole'] }, testo: 'Ha detto al capitano di correggere le parole e non i fatti.' },
              { se: { scelto: ['c9_scrivere', 'cosi'] }, testo: 'Ha detto al capitano di non toccare niente. Poi ha cambiato idea.' }
            ] }
        ],
        sblocca: ['c9_arch_massa', 'c9_arch_visitatori', 'arch_autobiografia'], prossimo: 'c9_mappa'
      },

      // ------------------------------------------ c9_ep_parente, «Il parente»
      c9_parente: {
        tipo: 'scelta', luogo: 'Portoferraio, il carcere', anno: 'primi anni del Novecento', titolo: 'Un parente',
        testo: [
          'L\'altro giorno il signore mi ha detto che la sua famiglia è delle parti mie, e che un parente suo morì in quegli anni. Da che parte stava, non l\'ha mai saputo. Io non dissi niente, e lui riprese a scrivere.',
          'Stanotte mi è tornato in mente. Di solito, quando uno moriva, il nome non lo chiedevo.'
        ],
        opzioni: [
          { id: 'nome', etichetta: '«Come si chiamava, quel vostro parente?»',
            testo: ['Me lo dice. Ci penso, ci penso per davvero, e non lo conosco. «È sicuro?» Sono sicuro. Ma questo vuol dire poco, gli dico. Lui lo sapeva già.'],
            effetti: [{ qualita: ['cuore', 1] }, { legame: ['c9_signore', 1] }, { memoria: 'Gli chiesi il nome del parente. Non lo conoscevo.' }] },
          { id: 'scrivete', etichetta: '«Quel parente vostro, scrivetelo nel quaderno.»',
            testo: ['Dice che non c\'entra, che il quaderno è la vita mia. «E se c\'entra?», gli dico. Resta un momento con la penna in aria. Poi scrive un nome piccolo, al margine.'],
            effetti: [{ qualita: ['cuore', 1] }, { legame: ['c9_signore', 2] }, { memoria: 'Il nome del suo parente, piccolo, al margine.' }] },
          { id: 'zitto', etichetta: 'Non dico niente neanche oggi',
            testo: ['Mi guarda, e secondo me aspetta. Gli chiedo se fuori fa caldo. Dice di sì, che fa caldo.'],
            effetti: [{ qualita: ['cuore', -1] }, { legame: ['c9_signore', -1] }] }
        ],
        prossimo: 'c9_mappa'
      },

      // --------------------- c9_ep_ombra, «Quello sul muro» (solo con molta ombra)
      c9_ombra: {
        tipo: 'scelta', luogo: 'Portoferraio, il carcere', anno: 'primi anni del Novecento', titolo: 'Quello sul muro',
        testo: [
          'La sera la guardia accende il lume nel corridoio, e sul muro della cella viene uno grande, con le spalle larghe. Se alzo un braccio lo alza pure lui, e il suo arriva al soffitto.',
          'Di giorno racconto al signore, e la notte quello mi corregge. Dice che a cavallo ci stava meglio, che la gente gridava di più. Certe cose che ho detto in questi giorni non so se le ho fatte io o se le ha fatte lui.',
          'Al signore lo dico. Lui sfoglia le carte che ha portato e ne mette da parte cinque o sei. «In queste», dice, «quello del muro non c\'è.» Poi mi chiede di chi deve scrivere.'
        ],
        opzioni: [
          { id: 'lui', etichetta: '«Scrivete di lui. È venuto meglio.»',
            testo: ['Il signore bagna la penna. Scrive per un pezzo, e io detto senza fermarmi. Quando finisce la pagina lui rimette le sue carte nella cartella e la lega.'],
            effetti: [{ memoria: 'Gli ho detto di scrivere di quello sul muro.' }] },
          { id: 'me', etichetta: '«Quello non sono io.»',
            testo: ['«E allora queste pagine?», dice. Non lo so. Gli chiedo di lasciarmi vedere il quaderno, prima di andare via. Non dice né sì né no.'],
            effetti: [{ memoria: 'Quello sul muro non sono io. Gliel\'ho detto.' }] }
        ],
        prossimo: 'c9_mappa'
      },

      // ------------------ c9_ep_elenchi, «Due elenchi» (se l'ombra non è molta)
      c9_elenchi: {
        tipo: 'scelta', luogo: 'Portoferraio, il carcere', anno: 'primi anni del Novecento', titolo: 'Due elenchi',
        testo: [
          'Il signore ha fatto due elenchi, su due fogli. In uno ci sono gli uomini miei, quelli che ho nominato. Nell\'altro ci sono i nomi della sentenza. Il secondo è più lungo.',
          'Dei miei ne ha messi pochi. Certi li ho chiamati solo *uno*: uno con la barba, uno di Rapolla. Mi ricordo le mani, i cavalli. Le facce si sono consumate.',
          '«Ho posto per un foglio solo», dice.'
        ],
        opzioni: [
          { id: 'miei', etichetta: '«Metteteci i miei.»',
            testo: ['Ninco Nanco, Coppa, Schiavone. Poi vado avanti coi soprannomi, e ogni tanto me ne viene uno che non sentivo da quarant\'anni. Il signore riempie il foglio e scrive anche dietro. L\'altro lo piega.'],
            effetti: [{ qualita: ['banda', 1] }, { memoria: 'Ho dettato i nomi dei miei. Certi avevano solo il soprannome.' }] },
          { id: 'loro', etichetta: '«Metteteci quelli della sentenza.»',
            testo: ['Li legge mentre li ricopia. Salvatore Mongelli. Vito, Giuseppe e Donato Nodola. A Lavello sei in un giorno: Mauro Sciarra, Saverio Ghionna, Domenico Petrone, Antonio D\'Elia, Nicola di Ruvo, Mauro Petrilli. Gli chiedo di leggere più piano.'],
            effetti: [{ memoria: 'I nomi della sentenza, letti piano.' }] },
          { id: 'nessuno', etichetta: '«Nessuno dei due.»',
            testo: ['Li infila tutti e due nella cartella. La pagina dove dovevano andare resta com\'è.'],
            effetti: [{ qualita: ['banda', -1] }, { memoria: 'Due elenchi, e una pagina rimasta vuota.' }] }
        ],
        prossimo: 'c9_mappa'
      },

      // ------------------------------------------------------- si tirano le somme
      c9_numero: {
        tipo: 'ordine_ricevuto', da: 'c9_signore', luogo: 'Portoferraio, il carcere', anno: 'primi anni del Novecento', titolo: 'Un numero',
        effetti: [{ archivio: 'c9_arch_intervista' }],
        testo: [
          'Il signore volta il quaderno e lo apre dal fondo. Sull\'ultima pagina c\'è una riga sola, con l\'inchiostro già vecchio. L\'aveva scritta prima di venire qui la prima volta.'
        ],
        ordine: 'Mi dica quanti ne ha uccisi. Un numero, per piacere.',
        esecuzioni: [
          { id: 'due', fatto: 'obbedito', etichetta: '«Due.»',
            testo: ['Lo scrive in cifra. Poi resta con la penna sul foglio, e intorno al due si allarga una macchia.'],
            effetti: [{ memoria: '«Due», dissi. Venne una macchia.' }] },
          { id: 'mano', fatto: 'a_modo_tuo', etichetta: '«Di mano mia, o in tutto?»',
            testo: ['«Me lo dica lei.» Di mano mia, due. In tutto non lo so. A Potenza ne avevano contati una sessantina, e quelli erano solo i morti con un nome e qualcuno che era andato a denunciare.'],
            effetti: [{ memoria: 'Di mano mia, due. In tutto non lo so.' }] },
          { id: 'contateli', fatto: 'disobbedito', etichetta: '«Le carte le avete voi. Contateli.»',
            testo: ['«Le carte dicono sessantadue», fa lui, «e sessantasette. Dipende da chi conta.»', '«E voi scriveteli tutti e due.»'],
            effetti: [{ qualita: ['paura', 1] }, { legame: ['c9_signore', -1] }, { memoria: 'Sessantadue, o sessantasette. Dipende da chi conta.' }] }
        ],
        rapporto: {
          domanda: 'E gli altri? Gli ordini chi li dava?',
          risposte: [
            { id: 'io', detto: 'verita', etichetta: '«Io. Ero il capo.»',
              testo: [
                'Scrive. Quattro parole, le ho contate.',
                { se: { detto: ['c9_alzatevi', 'verita'] }, testo: 'È quello che dissi pure a Potenza, quando mi poteva costare la testa. Adesso non mi costa niente.' },
                { se: { uno: [{ detto: ['c9_alzatevi', 'mezza'] }, { detto: ['c9_alzatevi', 'bugia'] }] }, testo: 'A Potenza avevo risposto un\'altra cosa. Lui lo sa, è scritto poche pagine prima, e non me lo fa notare.' }
              ],
              effetti: [{ legame: ['c9_signore', 1] }] },
            { id: 'guerra', detto: 'mezza', etichetta: '«C\'era la guerra.»',
              testo: ['«Questo lo scrivo», dice. «Ma io le avevo chiesto un\'altra cosa.»', 'Lo so che cosa mi aveva chiesto.'] },
            { id: 'ognuno', detto: 'bugia', etichetta: '«E che ne so. Ognuno faceva da sé.»',
              testo: [
                { se: { flag: 'c5_non_ho_chiesto' }, testo: 'Una volta è stato vero: non lo sapevo perché non avevo voluto chiedere. Gliel\'ho raccontato io, e adesso se lo ricorda.' },
                { se: { detto: ['c9_alzatevi', 'bugia'] }, testo: 'Mi è venuta uguale a come la dissi a Potenza, trent\'anni fa.' },
                'Posa la penna. Versa un po\' d\'acqua nel bicchiere e me lo mette davanti. Bevo. Quando ho finito, la penna sta ancora lì.'
              ],
              effetti: [{ qualita: ['ombra', 1] }, { legame: ['c9_signore', -2] }] }
          ]
        },
        prossimo: 'c9_quaderno'
      },

      c9_quaderno: {
        tipo: 'scelta', luogo: 'Portoferraio, il carcere', anno: 'primi anni del Novecento', titolo: 'Fatemelo leggere',
        immagine: vignetta('c9_quaderno'),
        testo: [
          'Asciuga l\'ultima pagina e fa per chiudere. «Fatemelo leggere», dico.',
          'Guarda la guardia, e la guardia guarda il soffitto. Allora gira il quaderno verso di me e lo tiene fermo con un dito.',
          'Scrive piccolo. All\'inizio c\'è il mio nome, poi le due stanze nere di fumo, mio padre, mia madre. *Eravamo poveri e contenti.* Sotto *contenti* ha fatto una riga.',
          { se: { scelto: ['chi_entro', 'corda_vero'] }, testo: 'Alla pagina del fiume, al margine, ci sono Rocco e Nunzio. Credevo che li avesse levati.' },
          { se: { scelto: ['chi_entro', 'altro_vero'] }, testo: 'Alla pagina del fiume, al margine, c\'è il nome di chi entrò in acqua. Credevo che l\'avesse levato.' },
          { se: { flag: 'racconto_falso' }, testo: 'Alla pagina del fiume c\'è scritto che in acqua entrai io. Lo leggo due volte e volto pagina.' },
          { se: { flag: 'c2_versione_onore' }, testo: 'Dove lascio l\'esercito ci sono mia sorella e il coltello, come gliel\'ho raccontata.' },
          { se: { flag: 'c2_versione_gendarmi' }, testo: 'Dove lascio l\'esercito ci sono i due gendarmi, come gliel\'ho raccontata.' },
          { se: { flag: 'c2_versione_furti' }, testo: 'Dove lascio l\'esercito ci sono i furti. Quella pagina nel libro del capitano non c\'è.' },
          { se: { flag: 'c4_taciuto' }, testo: 'All\'inizio del sessantuno ha lasciato mezza pagina bianca. Di Cerignola non gli avevo detto niente, e lui lo ha capito.' },
          { se: { qualita: ['paura', '>=', 10] }, testo: 'Nelle pagine in mezzo, quando entro io, la gente smette di parlare. L\'ha scritto tante volte che alla fine ha messo solo *idem*.' },
          { se: { qualita: ['banda', '>=', 10] }, testo: 'I miei ci sono, uno per uno, e quasi sempre stanno in fila prima di me.' },
          { se: { qualita: ['testa', '>=', 10] }, testo: 'Le date tornano, le strade pure.' },
          { se: { qualita: ['cuore', '>=', 10] }, testo: 'Ogni tanto c\'è una riga che non mi ricordavo di aver detto: un ragazzo, una donna, uno lasciato andare.' },
          { se: { qualita: ['ombra', '>=', 10] }, testo: 'Al margine è pieno di segni piccoli, uno per ogni cosa che nelle sue carte non c\'è. Certe pagine ne hanno più di quante righe hanno.' },
          { se: { scelto: ['c9_roma', 'ricevette'] }, testo: 'C\'è il re Francesco che si alza in piedi, con il segno accanto.' },
          { se: { scelto: ['c9_roma', 'mai'] }, testo: 'Sotto *Roma* c\'è una riga corta: il re non lo vide.' },
          { se: { scelto: ['c9_parente', 'scrivete'] }, testo: 'Verso la fine, al margine, c\'è il suo parente.' },
          { se: { scelto: ['c9_elenchi', 'loro'] }, testo: 'C\'è un foglio cucito in mezzo, con i nomi della sentenza.' },
          { se: { scelto: ['c9_elenchi', 'miei'] }, testo: 'C\'è un foglio cucito in mezzo, con i soprannomi dei miei.' },
          'Poi trovo Ruvo. *Si fece quello che si faceva.* L\'ho detto oggi.',
          { se: { scelto: ['c9_ruvo', 'non_cero'] }, testo: 'Sotto ha scritto che io non c\'ero.' },
          { se: { scelto: ['c9_ruvo', 'no'] }, testo: 'Sotto ci sono i due nomi, per intero.' },
          '«C\'è da correggere?», e mi dà la penna.'
        ],
        opzioni: [
          { id: 'niente', etichetta: 'Gli ridò la penna. Va bene così',
            testo: ['«Niente?», dice. Niente. Gli errori che ci sono li ho fatti io parlando. Gli dico solo che scrive troppo piccolo.'],
            effetti: [{ memoria: 'Lessi il quaderno e non toccai niente.' }] },
          { id: 'leggenda', etichetta: 'Cancello i segni al margine',
            se: { uno: [
              { qualita: ['ombra', '>=', 10] },
              { tutti: [{ scelto: ['c9_roma', 'ricevette'] }, { scelto: ['c9_ruvo', 'non_cero'] }, { detto: ['c9_numero', 'bugia'] }] }
            ] },
            testo: ['Li passo uno per uno, con la penna sua. Dove aveva dubitato lui adesso c\'è una macchia tonda. Il signore mi lascia fare. «Tanto le carte non le ho cancellate», dice.'],
            effetti: [{ memoria: 'Ho cancellato i segni al margine. Le carte no, quelle le ha lui.' }] },
          { id: 'feci', etichetta: 'Cancello *si fece* e ci scrivo *feci*',
            se: { tutti: [
              { uno: [{ detto: ['c9_numero', 'verita'] }, { scelto: ['c9_elenchi', 'loro'] }, { scelto: ['c9_ombra', 'me'] }, { qualita: ['cuore', '>=', 10] }] },
              { non: { scelto: ['c9_ombra', 'lui'] } }
            ] },
            testo: [
              'Ci metto poco. La penna è buona, non gratta.',
              { se: { scelto: ['c9_ruvo', 'non_cero'] }, testo: 'Sotto, dove c\'è scritto che non c\'ero, tiro una riga.' },
              'Lui legge al contrario, dalla parte sua del tavolo, e non dice niente. Soffia sull\'inchiostro, che non sbavi.'
            ],
            effetti: [{ memoria: 'Due parole cancellate, e una scritta sopra.' }] },
          { id: 'rileggo', etichetta: 'Torno alla prima pagina e lo correggo tutto',
            se: { uno: [{ qualita: ['testa', '>=', 10] }, { scelto: ['c9_scrivere', 'parole'] }, { scelto: ['c9_scrivere', 'cosi'] }] },
            testo: ['Comincio da *contenti*, e ci passo la penna sopra. «Non eravate contenti?», mi chiede. Gli dico che non mi ricordo. È una cosa che ho sempre detto, e a furia di dirla non ci pensavo più. Poi volto pagina. Si fa sera, e la guardia porta il lume.'],
            effetti: [{ memoria: 'Eravamo poveri. L\'altra parola l\'ho cancellata.' }] },
          { id: 'bianche', etichetta: 'Gli dico di lasciare bianche le pagine bianche',
            se: { uno: [
              { non: { episodio: 'c9_ep_papa' } }, { non: { episodio: 'c9_ep_dottore' } }, { non: { episodio: 'c9_ep_parente' } },
              { scelto: ['c9_elenchi', 'nessuno'] }
            ] },
            testo: ['Le trovo passando il dito. «Queste pensavo di riempirle io», dice, «con le carte.» Gli chiedo di no. Se c\'è una cosa che non ho detto, si deve vedere che non l\'ho detta.'],
            effetti: [{ memoria: 'Le pagine bianche restano bianche.' }] }
        ],
        prossimo: 'c9_gancio'
      },

      c9_gancio: {
        tipo: 'narrazione', luogo: 'Portoferraio, il carcere', anno: 'primi anni del Novecento', titolo: 'Il gancio',
        immagine: vignetta('c9_gancio'),
        testo: [
          'Si mette il cappello. È già in piedi quando mi chiede che cosa vorrei, adesso.',
          '«Di morire dove sono nato.»',
          'Non lo scrive, il quaderno l\'ha già in borsa. Mi dà la mano. Poi esce, e la guardia chiude.',
          'A casa nostra la porta aveva un gancio, e un giorno che mio padre partiva disse a me di metterlo.',
          { se: { fatto: ['porta', 'obbedito'] }, testo: 'Lo misi, e il cane entrò lo stesso.' },
          { se: { detto: ['porta', 'bugia'] }, testo: 'Non lo misi, e gli dissi di sì.' },
          { se: { tutti: [{ non: { fatto: ['porta', 'obbedito'] } }, { detto: ['porta', 'verita'] }] }, testo: 'Non lo misi, e glielo dissi.' },
          'Qui il gancio sta di fuori, e ci pensano loro. Aspetto che i passi siano lontani. Poi mi alzo, vado alla porta e provo con due dita se tiene.',
          'Tiene.'
        ],
        effetti: [{ archivio: 'arch_porta' }],
        prossimo: 'c9_carte_dopo'
      },

      // ------------------------------------------------------------- dopo
      c9_carte_dopo: {
        tipo: 'carte', titolo: 'Che cosa ne hanno fatto gli altri', anno: 'dal 1863 a oggi', immagine: vignetta('carte'),
        intro: ['Crocco morì a Portoferraio il 18 giugno 1905. Di lui avevano cominciato a scrivere quando era ancora nei boschi, e non hanno smesso.'],
        voci: [
          { chi: 'Giuseppe Massari, deputato', fonte: 'Relazione alla Camera sul brigantaggio, 1863', tono: 'neutro', etichetta: 'controverso',
            testo: ['Scrive che dove le leggi non danno giustizia la gente povera la aspetta dal brigante, e «il masnadiere è trasformato in eroe».'] },
          { chi: 'Molfese e Hobsbawm, storici', fonte: 'Molfese, 1964; Hobsbawm, Bandits, 1969. Riportati da altri', tono: 'indulgente', etichetta: 'controverso',
            testo: ['Per Molfese quella delle bande fu una guerriglia di contadini, e Crocco un capo partigiano. Hobsbawm lo mette tra i banditi sociali, i fuorilegge che la loro gente non considera criminali.'] },
          { chi: 'Alianello e Pino Aprile, scrittori', fonte: 'La conquista del Sud, 1972; Terroni, 2010. Riportati da altri', tono: 'indulgente', etichetta: 'controverso',
            testo: ['Raccontano l\'Unità d\'Italia come una conquista, e mettono davanti gli eccidi dell\'esercito. È la lettura che si chiama neoborbonica, dalla parte del regno caduto nel 1860.'] },
          { chi: 'Indro Montanelli, giornalista', fonte: 'Storia d\'Italia, vol. VI, 1979', tono: 'popolare', etichetta: 'controverso',
            testo: ['Racconta la storia del cane come un fatto, e ne fa l\'origine di tutto: da allora in Crocco ci fu soltanto la vendetta. Così la versione del vecchio è entrata nelle case, senza il nome di chi l\'aveva detta.'] },
          { chi: 'Un film', fonte: 'Li chiamarono… briganti!, di Squitieri, 1999', tono: 'popolare', etichetta: 'controverso',
            testo: ['Qui Crocco è un eroe, un Robin Hood del Sud.'] },
          { chi: 'Cinnella, storico', fonte: 'E. Cinnella, Carmine Crocco, 2010', tono: 'accusatorio', etichetta: 'controverso',
            testo: ['Sostiene che il capo partigiano e il bandito sociale siano luoghi comuni. Nemmeno al delitto d\'onore crede: per lui è una storia senza fondamento. La colpa di quella guerra, però, la divide con i nuovi governanti.'] },
          { chi: 'Carmine Pinto, storico', fonte: 'Il brigante e il generale, 2022', tono: 'neutro', etichetta: 'controverso',
            testo: ['Ci vede prima di tutto una guerra tra meridionali, chi per l\'Italia unita e chi per i Borbone. Crocco, dentro quella guerra, è per lui il capo di una grande impresa criminale.'] },
          { chi: 'Salvatore Lupo, storico', fonte: 'Libro del 2011. Riportato da altri', tono: 'neutro', etichetta: 'controverso',
            testo: ['Anche lui parla di una guerra tra italiani del Sud.'] },
          { chi: 'Uno spettacolo in Basilicata', fonte: 'La storia bandita, parco della Grancia, Brindisi di Montagna', tono: 'popolare', etichetta: 'documentato',
            testo: ['Alla Grancia trecento figuranti raccontano il brigantaggio dalla parte dei vinti.'] },
          { chi: 'Questa partita', tono: 'neutro', etichetta: 'inventato',
            testo: [
              { se: { detto: ['c9_numero', 'verita'] }, testo: 'Al signore col quaderno, trent\'anni dopo: «Io. Ero il capo.»' },
              { se: { detto: ['c9_numero', 'mezza'] }, testo: 'Al signore col quaderno, trent\'anni dopo: «C\'era la guerra.»' },
              { se: { detto: ['c9_numero', 'bugia'] }, testo: 'Al signore col quaderno, trent\'anni dopo: «E che ne so.»' },
              { se: { scelto: ['c9_quaderno', 'niente'] }, testo: 'Lesse il quaderno e non corresse niente.' },
              { se: { scelto: ['c9_quaderno', 'leggenda'] }, testo: 'Lesse il quaderno e cancellò i dubbi del signore, non le proprie parole.' },
              { se: { scelto: ['c9_quaderno', 'feci'] }, testo: 'Lesse il quaderno e corresse una riga. Adesso dice: *Feci quello che si faceva.*' },
              { se: { scelto: ['c9_quaderno', 'rileggo'] }, testo: 'Lesse il quaderno e lo corresse dalla prima pagina, finché ci fu luce.' },
              { se: { scelto: ['c9_quaderno', 'bianche'] }, testo: 'Lesse il quaderno e chiese di lasciare bianche le pagine bianche.' }
            ] }
        ],
        sblocca: ['c9_arch_morte', 'c9_arch_memoria', 'c9_arch_cifre', 'c9_arch_scene', 'arch_ritratto'],
        prossimo: [
          { se: { scelto: ['c9_quaderno', 'feci'] }, vai: 'c9_fine_feci' },
          { se: { scelto: ['c9_quaderno', 'rileggo'] }, vai: 'c9_fine_corretto' },
          { se: { scelto: ['c9_quaderno', 'bianche'] }, vai: 'c9_fine_bianche' },
          { se: { uno: [{ scelto: ['c9_quaderno', 'leggenda'] }, { qualita: ['ombra', '>=', 10] }] }, vai: 'c9_fine_leggenda' },
          { vai: 'c9_fine_niente' }
        ]
      },

      // ------------------------------------------------------------- finali
      // La leggenda: il signore se la porta via senza crederci.
      c9_fine_leggenda: {
        tipo: 'fine', luogo: 'Portoferraio, il carcere', anno: 'primi anni del Novecento', titolo: 'Quello a cavallo',
        immagine: vignetta('portoferraio'),
        testo: [
          'Stamattina la guardia mi ha detto che il signore, uscendo, gli ha chiesto se io racconto sempre così. Lui ha risposto che conta i detenuti, le storie non sono affare suo.',
          'Il quaderno se l\'è portato via lo stesso. Dentro c\'è uno a cavallo che arriva sempre in tempo, e quando non arriva è perché l\'hanno tradito. Il signore non ci crede. Glielo leggevo in faccia mentre legava la borsa.',
          { se: { scelto: ['c9_roma', 'ricevette'] }, testo: 'Dal re ci va di notte, e il re si alza in piedi.' },
          { se: { qualita: ['paura', '>=', 10] }, testo: 'Dove passa lui la gente chiude le finestre. Questo era vero, e nel quaderno pare la cosa più bella.' },
          'Le carte che ha nella cartella parlano di un altro: un pastore di Rionero che dava gli ordini di uccidere, condannato a morte e poi graziato. Stanno nella stessa borsa, il quaderno e le carte.',
          'Stasera, quando accendono il lume, quello del muro torna. Di me resta più lui che io. Gli faccio posto sul tavolaccio.'
        ]
      },

      // La confessione.
      c9_fine_feci: {
        tipo: 'fine', luogo: 'Portoferraio, il carcere', anno: 'primi anni del Novecento', titolo: 'L\'inchiostro',
        immagine: vignetta('portoferraio'),
        testo: [
          'Ho ancora l\'inchiostro sul dito. Ho provato a levarlo con la saliva e non viene.',
          'Era una parola sola. A Potenza la sentenza ne aveva scritte tante pagine, trent\'anni fa, e diceva già che ero stato io, e che dove non ero stato io avevo dato l\'ordine. Le carte non hanno imparato niente di nuovo.',
          { se: { scelto: ['c9_elenchi', 'loro'] }, testo: 'Stanotte ho provato a ripetere i nomi del foglio. Sono arrivato a sette, poi ho ricominciato.' },
          { se: { qualita: ['cuore', '>=', 10] }, testo: 'Mi è tornata in mente una che teneva le mani nel grembiule. Non so di che paese era.' },
          { se: { qualita: ['ombra', '>=', 10] }, testo: 'Il resto del quaderno è pieno di quell\'altro, quello grande. Una pagina no.' },
          'La sera sul muro l\'ombra ci viene ancora. È lunga come me.',
          'Lo sgabello è rimasto qui. Lo sposto vicino alla finestra e mi ci siedo io.'
        ]
      },

      // Il quaderno riletto e corretto.
      c9_fine_corretto: {
        tipo: 'fine', luogo: 'Portoferraio, il carcere', anno: 'primi anni del Novecento', titolo: 'In bella copia',
        immagine: vignetta('portoferraio'),
        testo: [
          'Ieri si è fatto buio prima che arrivassi in fondo. Il signore è andato via con il quaderno mezzo corretto, e la penna l\'ha dimenticata sul tavolo. O forse me l\'ha lasciata.',
          'Dove mi ero fatto troppo grande ci ho passato una riga. Ma lui dice che le righe cancellate non le toglie, e sotto si legge tutto. Quello che mi ero inventato resta lì, con lo sbaglio sopra.',
          { se: { qualita: ['testa', '>=', 10] }, testo: 'Tre date le ho corrette a memoria. Lui le ha cercate nelle carte ed erano giuste. Mi ha fatto più piacere di tutto il resto.' },
          { se: { scelto: ['c9_scrivere', 'cosi'] }, testo: 'Stavolta la riga mia non l\'ha cambiata nessuno.' },
          'Con le carte non andiamo d\'accordo neanche adesso. Loro dicono sessantadue da una parte e sessantasette dall\'altra, io ho lasciato quello che avevo detto.',
          'Mi viene in mente il pane di casa, che sapeva di pecora perché mia madre aveva l\'olio della lana sulle mani. Forse *contenti* lo potevo lasciare.',
          'La penna la nascondo sotto il pagliericcio. Carta non ne ho.'
        ]
      },

      // Le pagine bianche.
      c9_fine_bianche: {
        tipo: 'fine', luogo: 'Portoferraio, il carcere', anno: 'primi anni del Novecento', titolo: 'Le pagine bianche',
        immagine: vignetta('portoferraio'),
        testo: [
          'Prima di uscire il signore le ha contate, le pagine bianche. Non mi ha detto quante. Ha scritto in cima a ognuna il titolo, piccolo, e sotto niente.',
          'Chi legge penserà che non mi ricordavo. Per qualcuna è vero.',
          { se: { flag: 'c4_taciuto' }, testo: 'Per Cerignola no. Quella me la ricordo.' },
          { se: { qualita: ['banda', '>=', 10] }, testo: 'In altre c\'erano dei nomi, gente che forse ha figli e nipoti. Quelli non li ha da me.' },
          { se: { scelto: ['c9_elenchi', 'nessuno'] }, testo: 'Una era per i due elenchi. Adesso ci può mettere le mani chiunque, e scriverci quello che vuole.' },
          'Le carte non si fermano dove mi fermo io. Hanno i giorni, i paesi, i nomi dei morti, e quello che non ho detto lo dicono loro. L\'ombra mia invece comincia proprio lì, dove non c\'è scritto niente: ognuno se la farà della misura che gli serve.',
          'Ho sete. Batto sulla porta e chiedo l\'acqua.'
        ]
      },

      // Sempre raggiungibile.
      c9_fine_niente: {
        tipo: 'fine', luogo: 'Portoferraio, il carcere', anno: 'primi anni del Novecento', titolo: 'La mattina dopo',
        immagine: vignetta('portoferraio'),
        testo: [
          'Lo sgabello è rimasto qui. Nessuno è venuto a riprenderlo.',
          'Mi sono messo alla finestra, che era un pezzo che non lo facevo. Il mare si vede a strisce, tra un ferro e l\'altro. C\'è una vela, e per vederla tutta bisogna spostare la testa.',
          'Mi vengono in mente due o tre cose che potevo raccontare meglio. Il quaderno ormai è partito.',
          { se: { scelto: ['c9_parente', 'scrivete'] }, testo: 'Dentro c\'è pure uno che non conoscevo, al margine.' },
          'Quello che ero a cavallo, lì dentro, c\'è e non c\'è: un po\' più grande di me, ma non tanto. Le carte del signore dicono che ero il capo e che gli ordini li davo io.',
          'Ho sete. Batto sulla porta e chiedo l\'acqua.'
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
