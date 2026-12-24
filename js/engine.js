// Motore di gioco puro: nessun DOM, nessuna dipendenza. Contratto in docs/SPEC.md.
(function (root) {
  'use strict';
  var B = (root.BRIGANTI = root.BRIGANTI || {});

  var VERSIONE = 2; // la 1 (un solo capitolo) resta leggibile: stessi nodi, stessi campi
  var IO = 'io';

  // Le qualità (v2.2): come il vecchio si vede. Id fissi, valori interi.
  var QUALITA = ['paura', 'banda', 'testa', 'cuore', 'ombra'];
  var QUALITA_MAX = 20;

  // Fase in cui si trova un nodo appena vi si entra.
  var FASE_INIZIALE = {
    narrazione: 'narrazione',
    scelta: 'scelta',
    ordine_ricevuto: 'ordine',
    ordine_dato: 'componi',
    carte: 'carte',
    mappa: 'mappa',
    fine: 'fine'
  };

  // ---------------------------------------------------------------- utilità

  function errore(messaggio) {
    throw new Error(messaggio);
  }

  function copia(valore) {
    return JSON.parse(JSON.stringify(valore));
  }

  function ha(oggetto, chiave) {
    return !!oggetto && Object.prototype.hasOwnProperty.call(oggetto, chiave);
  }

  function aggiungi(lista, valore) {
    if (lista.indexOf(valore) < 0) lista.push(valore);
  }

  function trova(lista, id) {
    return (lista || []).filter(function (voce) { return voce.id === id; })[0];
  }

  // Prende una voce del contenuto o segnala il riferimento rotto.
  function prendi(content, sezione, id) {
    if (!ha(content[sezione], id)) errore('Il contenuto non ha «' + id + '» in «' + sezione + '».');
    return content[sezione][id];
  }

  function trovaCapitolo(content, id) {
    return trova(content.meta.capitoli, id);
  }

  // Una partita salvata può non conoscere persone arrivate con capitoli nuovi.
  function legame(content, stato, persona) {
    var iniziale = prendi(content, 'persone', persona).legame_iniziale || 0;
    return ha(stato.legami, persona) ? stato.legami[persona] : iniziale;
  }

  // Le partite salvate prima delle mappe non hanno `episodi`.
  function episodioFatto(stato, id) {
    return (stato.episodi || []).indexOf(id) >= 0;
  }

  // Zero se manca o non è un numero: le partite salvate prima delle qualità non hanno il
  // campo, e una caricata da fuori può contenere qualunque cosa.
  function qualita(stato, id) {
    if (QUALITA.indexOf(id) < 0) errore('Qualità sconosciuta: «' + id + '».');
    var valore = ha(stato.qualita, id) ? stato.qualita[id] : 0;
    return Number.isInteger(valore) ? Math.max(0, Math.min(QUALITA_MAX, valore)) : 0;
  }

  function tutteLeQualita(stato) {
    var valori = {};
    QUALITA.forEach(function (id) { valori[id] = qualita(stato, id); });
    return valori;
  }

  // Le soglie crescono col numero del capitolo: vedi SPEC, «Le qualità».
  function livelloQualita(valore, numero) {
    if (valore >= numero + 1) return 'alta';
    if (valore <= Math.floor((numero - 1) / 2)) return 'bassa';
    return 'media';
  }

  // ------------------------------------------------------------- condizioni

  function confronta(a, op, b) {
    switch (op) {
      case '>=': return a >= b;
      case '<=': return a <= b;
      case '>': return a > b;
      case '<': return a < b;
      case '==': return a === b;
      default: return errore('Operatore sconosciuto: «' + op + '».');
    }
  }

  // Vero se ogni persona elencata ha quel valore ('compito' o 'modo') nell'ordine corrente.
  function combacia(content, stato, attesi, campo) {
    if (prendi(content, 'nodi', stato.nodo).tipo !== 'ordine_dato') {
      errore('Nodo «' + stato.nodo + '»: «assegna» e «modo» valgono solo in un ordine_dato.');
    }
    var ordine = stato.ordini[stato.nodo];
    return Object.keys(attesi).every(function (persona) {
      return ha(ordine, persona) && ordine[persona][campo] === attesi[persona];
    });
  }

  function vale(content, stato, cond) {
    if (!cond) return true;
    function valuta(c) { return vale(content, stato, c); }
    function registrato(dove, coppia) {
      return ha(stato[dove], coppia[0]) && stato[dove][coppia[0]] === coppia[1];
    }

    if (ha(cond, 'flag')) return ha(stato.flags, cond.flag);
    if (ha(cond, 'tratto')) return stato.tratti.indexOf(cond.tratto) >= 0;
    if (ha(cond, 'legame')) {
      return confronta(legame(content, stato, cond.legame[0]), cond.legame[1], cond.legame[2]);
    }
    if (ha(cond, 'qualita')) {
      return confronta(qualita(stato, cond.qualita[0]), cond.qualita[1], cond.qualita[2]);
    }
    if (ha(cond, 'fatto')) return registrato('fatti', cond.fatto);
    if (ha(cond, 'detto')) return registrato('detti', cond.detto);
    if (ha(cond, 'scelto')) return registrato('scelte', cond.scelto);
    if (ha(cond, 'ordinato')) {
      var ordine = ha(stato.ordini, cond.ordinato[0]) && stato.ordini[cond.ordinato[0]];
      return ha(ordine, cond.ordinato[1]) && ordine[cond.ordinato[1]].compito === cond.ordinato[2];
    }
    if (ha(cond, 'episodio')) return episodioFatto(stato, cond.episodio);
    if (ha(cond, 'assegna')) return combacia(content, stato, cond.assegna, 'compito');
    if (ha(cond, 'modo')) return combacia(content, stato, cond.modo, 'modo');
    if (ha(cond, 'non')) return !valuta(cond.non);
    if (ha(cond, 'tutti')) return cond.tutti.every(valuta);
    if (ha(cond, 'uno')) return cond.uno.some(valuta);
    return errore('Condizione sconosciuta: ' + JSON.stringify(cond));
  }

  // Risolve un Testo in un elenco di paragrafi.
  function risolvi(content, stato, testo) {
    return [].concat(testo || []).filter(function (blocco) {
      return typeof blocco === 'string' || vale(content, stato, blocco.se);
    }).map(function (blocco) {
      return typeof blocco === 'string' ? blocco : blocco.testo;
    });
  }

  // ---------------------------------------------------------------- effetti

  // Le funzioni di questa sezione modificano `stato`: ricevono sempre una copia.

  function incontra(content, stato, persona) {
    if (persona === IO) return;
    prendi(content, 'persone', persona);
    aggiungi(stato.incontrati, persona);
  }

  function applica(content, stato, effetti) {
    (effetti || []).forEach(function (e) {
      if (ha(e, 'flag')) stato.flags[e.flag] = true;
      else if (ha(e, 'togli_flag')) delete stato.flags[e.togli_flag];
      else if (ha(e, 'tratto')) {
        prendi(content, 'tratti', e.tratto);
        aggiungi(stato.tratti, e.tratto);
      } else if (ha(e, 'legame')) {
        stato.legami[e.legame[0]] = legame(content, stato, e.legame[0]) + e.legame[1];
      } else if (ha(e, 'qualita')) {
        var valore = qualita(stato, e.qualita[0]) + e.qualita[1];
        stato.qualita[e.qualita[0]] = Math.max(0, Math.min(QUALITA_MAX, valore));
      } else if (ha(e, 'incontra')) incontra(content, stato, e.incontra);
      else if (ha(e, 'archivio')) {
        prendi(content, 'archivio', e.archivio);
        aggiungi(stato.archivio, e.archivio);
      } else if (ha(e, 'memoria')) aggiungi(stato.memorie, e.memoria);
      else errore('Effetto sconosciuto: ' + JSON.stringify(e));
    });
  }

  function entra(content, stato, nodoId) {
    var nodo = prendi(content, 'nodi', nodoId);
    if (!ha(FASE_INIZIALE, nodo.tipo)) errore('Nodo «' + nodoId + '»: tipo sconosciuto «' + nodo.tipo + '».');
    stato.nodo = nodoId;
    stato.fase = FASE_INIZIALE[nodo.tipo];
    stato.ultimo = null;
    if (nodo.tipo === 'ordine_ricevuto') incontra(content, stato, nodo.da);
    if (nodo.tipo === 'ordine_dato') {
      delete stato.ordini[nodoId]; // se si ripassa di qui, l'ordine vecchio non conta più
      nodo.persone.forEach(function (persona) { incontra(content, stato, persona); });
    }
    // A una mappa si torna dopo ogni episodio: i suoi effetti valgono solo la prima volta.
    var ritorno = nodo.tipo === 'mappa' && nodo.episodi.some(function (e) { return episodioFatto(stato, e.id); });
    if (!ritorno) applica(content, stato, nodo.effetti);
    if (nodo.tipo === 'carte') {
      applica(content, stato, (nodo.sblocca || []).map(function (id) { return { archivio: id }; }));
    }
  }

  // Passa al nodo seguente; `preferito` è il prossimo dell'opzione o dell'esito, se c'è.
  function avanti(content, stato, preferito) {
    var prossimo = preferito || prendi(content, 'nodi', stato.nodo).prossimo;
    if (Array.isArray(prossimo)) {
      var ramo = prossimo.filter(function (r) { return vale(content, stato, r.se); })[0];
      prossimo = ramo && ramo.vai;
    }
    if (!prossimo) errore('Dal nodo «' + stato.nodo + '» non si va da nessuna parte: manca un «prossimo» valido.');
    entra(content, stato, prossimo);
  }

  // ----------------------------------------------------------------- azioni

  // Le opzioni della fase corrente così come sono nel contenuto, o null se non si sceglie.
  function opzioniDellaFase(nodo, fase) {
    if (fase === 'scelta') return nodo.opzioni;
    if (fase === 'ordine') return nodo.esecuzioni;
    if (fase === 'rapporto') return nodo.rapporto.risposte;
    return null;
  }

  function scegli(content, stato, nodo, id) {
    var opzioni = opzioniDellaFase(nodo, stato.fase);
    if (!opzioni) errore('In questa fase («' + stato.fase + '») non c\'è niente da scegliere.');
    var opzione = trova(opzioni, id);
    if (!opzione) errore('L\'opzione «' + id + '» non esiste nel nodo «' + stato.nodo + '».');
    if (!vale(content, stato, opzione.se)) errore('L\'opzione «' + id + '» non è disponibile.');

    var fase = stato.fase;
    if (fase === 'scelta') stato.scelte[stato.nodo] = id;
    if (fase === 'ordine') stato.fatti[stato.nodo] = opzione.fatto;
    if (fase === 'rapporto') stato.detti[stato.nodo] = opzione.detto;
    applica(content, stato, opzione.effetti);

    if (fase === 'scelta' && !(opzione.testo && opzione.testo.length)) {
      avanti(content, stato, opzione.prossimo);
      return;
    }
    stato.fase = fase === 'rapporto' ? 'risposta' : 'esito';
    stato.ultimo = { opzione: id };
  }

  function controllaOrdine(nodo, assegnazioni) {
    if (!assegnazioni || typeof assegnazioni !== 'object') errore('L\'ordine non ha assegnazioni.');
    Object.keys(assegnazioni).forEach(function (persona) {
      if (nodo.persone.indexOf(persona) < 0) errore('«' + persona + '» non è tra le persone a cui dare ordini.');
    });

    var quanti = {};
    nodo.persone.forEach(function (persona) {
      var dato = ha(assegnazioni, persona) && assegnazioni[persona];
      if (!dato || !dato.compito) errore('Ordine incompleto: «' + persona + '» non ha un compito.');
      var compito = trova(nodo.compiti, dato.compito);
      if (!compito) errore('Il compito «' + dato.compito + '» non esiste.');
      if (compito.solo && compito.solo.indexOf(persona) < 0) {
        errore('Il compito «' + compito.id + '» non può toccare a «' + persona + '».');
      }
      if (persona === IO && !compito.frase_io) {
        errore('Il compito «' + compito.id + '» non ha «frase_io»: non può toccare a «io».');
      }
      if (dato.modo && !trova(nodo.modi, dato.modo)) errore('Il modo «' + dato.modo + '» non esiste.');
      quanti[compito.id] = (quanti[compito.id] || 0) + 1;
      if (compito.unico && quanti[compito.id] > 1) {
        errore('Il compito «' + compito.id + '» può toccare a una persona sola.');
      }
    });

    (nodo.obbligatori || []).forEach(function (id) {
      if (!quanti[id]) errore('Il compito «' + id + '» deve toccare a qualcuno.');
    });
  }

  function ordina(content, stato, nodo, assegnazioni) {
    if (stato.fase !== 'componi') errore('In questa fase («' + stato.fase + '») non si danno ordini.');
    controllaOrdine(nodo, assegnazioni);

    var ordine = {};
    nodo.persone.forEach(function (persona) {
      ordine[persona] = { compito: assegnazioni[persona].compito };
      if (assegnazioni[persona].modo) ordine[persona].modo = assegnazioni[persona].modo;
    });
    stato.ordini[stato.nodo] = ordine;

    // L'esito si fissa prima di applicarne gli effetti, che potrebbero cambiare le condizioni.
    var indice = nodo.esiti.findIndex(function (esito) { return vale(content, stato, esito.se); });
    if (indice < 0) errore('Nodo «' + stato.nodo + '»: nessun esito vale per questo ordine.');
    applica(content, stato, nodo.esiti[indice].effetti);
    stato.fase = 'esito';
    stato.ultimo = { esito: indice };
  }

  function continua(content, stato, nodo) {
    switch (stato.fase) {
      case 'narrazione':
      case 'carte':
      case 'risposta':
        avanti(content, stato);
        return;
      case 'esito':
        if (nodo.tipo === 'ordine_ricevuto' && nodo.rapporto) {
          stato.fase = 'rapporto';
          stato.ultimo = null;
        } else if (nodo.tipo === 'ordine_dato') {
          avanti(content, stato, nodo.esiti[stato.ultimo.esito].prossimo);
        } else if (nodo.tipo === 'scelta') {
          avanti(content, stato, trova(nodo.opzioni, stato.ultimo.opzione).prossimo);
        } else {
          avanti(content, stato);
        }
        return;
      case 'fine':
        errore('Il capitolo è finito: non si può continuare.');
        return;
      default:
        errore('In questa fase («' + stato.fase + '») bisogna decidere, non si può continuare.');
    }
  }

  // Gli episodi che esistono in questa partita, col loro stato. Uno già fatto resta anche
  // se poi la sua `se` non vale più; un `dopo` che qui non esiste non blocca nessuno.
  function episodiDellaMappa(content, stato, nodo) {
    var presenti = nodo.episodi.filter(function (e) {
      return episodioFatto(stato, e.id) || vale(content, stato, e.se);
    });
    return presenti.map(function (e) {
      var dopo = (e.dopo || []).filter(function (id) { return !!trova(presenti, id); });
      var aperto = dopo.every(function (id) { return episodioFatto(stato, id); });
      var voce = { id: e.id, titolo: e.titolo };
      if (e.nota) voce.nota = e.nota;
      voce.stato = episodioFatto(stato, e.id) ? 'fatto' : aperto ? 'aperto' : 'chiuso';
      voce.obbligato = !!e.obbligato;
      voce.dopo = dopo;
      return voce;
    });
  }

  function puoUscire(episodi) {
    return episodi.every(function (e) { return !e.obbligato || e.stato === 'fatto'; });
  }

  function episodio(content, stato, nodo, id) {
    if (stato.fase !== 'mappa') errore('In questa fase («' + stato.fase + '») non ci sono episodi da raccontare.');
    var voce = trova(episodiDellaMappa(content, stato, nodo), id);
    if (!voce) errore('L\'episodio «' + id + '» non c\'è nella mappa «' + stato.nodo + '».');
    if (voce.stato === 'fatto') errore('L\'episodio «' + id + '» è già stato raccontato.');
    if (voce.stato === 'chiuso') errore('L\'episodio «' + id + '» non è ancora aperto.');
    stato.episodi.push(id);
    entra(content, stato, trova(nodo.episodi, id).vai);
  }

  function esci(content, stato, nodo) {
    if (stato.fase !== 'mappa') errore('In questa fase («' + stato.fase + '») non c\'è una mappa da cui uscire.');
    if (!puoUscire(episodiDellaMappa(content, stato, nodo))) {
      errore('Non si può uscire dalla mappa «' + stato.nodo + '»: mancano episodi obbligati.');
    }
    avanti(content, stato);
  }

  function vaiCapitolo(content, stato, nodo, id) {
    if (stato.fase !== 'fine') errore('Si cambia capitolo solo alla fine di un capitolo.');
    if (!id || nodo.capitolo_successivo !== id) errore('Da qui non si va al capitolo «' + id + '».');
    var capitolo = trovaCapitolo(content, id);
    if (!capitolo) errore('Il capitolo «' + id + '» non c\'è ancora.');
    entra(content, stato, capitolo.inizio);
  }

  // Ricorda in `ultimo` le voci d'archivio sbloccate da questa azione, per mostrarle una volta.
  function segnaSbloccate(stato, prima) {
    var nuove = stato.archivio.filter(function (id) { return prima.indexOf(id) < 0; });
    if (nuove.length) {
      stato.ultimo = stato.ultimo || {};
      stato.ultimo.sbloccate = nuove;
    }
  }

  // Come sopra per le qualità: conta il netto dell'azione, prima quelle mosse di più.
  function segnaSpostamenti(stato, prima) {
    var mosse = QUALITA.map(function (id) {
      return { id: id, delta: qualita(stato, id) - qualita(prima, id) };
    }).filter(function (m) { return m.delta; });
    if (!mosse.length) return;
    mosse.sort(function (a, b) { return Math.abs(b.delta) - Math.abs(a.delta); });
    stato.ultimo = stato.ultimo || {};
    stato.ultimo.spostamenti = mosse.map(function (m) {
      return { id: m.id, verso: m.delta > 0 ? 'su' : 'giu' };
    });
  }

  function nodoCorrente(content, stato) {
    if (!stato || (stato.v !== 1 && stato.v !== VERSIONE)) errore('Stato di partita non valido o di un\'altra versione.');
    return prendi(content, 'nodi', stato.nodo);
  }

  // opzioni.capitolo: da quale capitolo cominciare, con lo stato vuoto (predefinito: il primo).
  function nuovaPartita(content, opzioni) {
    if (!content.meta.capitoli.length) errore('Nessun capitolo registrato.');
    var scelto = opzioni && opzioni.capitolo;
    var capitolo = scelto ? trovaCapitolo(content, scelto) : content.meta.capitoli[0];
    if (!capitolo) errore('Il capitolo «' + scelto + '» non esiste.');
    var stato = {
      v: VERSIONE, nodo: null, fase: null, flags: {}, tratti: [], legami: {}, incontrati: [],
      fatti: {}, detti: {}, scelte: {}, ordini: {}, archivio: [], memorie: [],
      episodi: [], qualita: tutteLeQualita({}), ultimo: null
    };
    Object.keys(content.persone).forEach(function (id) {
      stato.legami[id] = content.persone[id].legame_iniziale || 0;
    });
    entra(content, stato, capitolo.inizio);
    segnaSbloccate(stato, []);
    return stato;
  }

  function agisci(content, stato, azione) {
    var nodo = nodoCorrente(content, stato);
    var nuovo = copia(stato);
    nuovo.v = VERSIONE;
    if (!nuovo.episodi) nuovo.episodi = [];
    nuovo.qualita = tutteLeQualita(nuovo);
    var tipo = azione && azione.tipo;
    if (tipo === 'continua') continua(content, nuovo, nodo);
    else if (tipo === 'scegli') scegli(content, nuovo, nodo, azione.id);
    else if (tipo === 'ordina') ordina(content, nuovo, nodo, azione.assegnazioni);
    else if (tipo === 'episodio') episodio(content, nuovo, nodo, azione.id);
    else if (tipo === 'esci') esci(content, nuovo, nodo);
    else if (tipo === 'vai_capitolo') vaiCapitolo(content, nuovo, nodo, azione.id);
    else errore('Azione sconosciuta: ' + JSON.stringify(azione));
    segnaSbloccate(nuovo, stato.archivio);
    segnaSpostamenti(nuovo, stato);
    return nuovo;
  }

  // ------------------------------------------------------------------ vista

  function componiBattuta(content, nodo, persona, dato) {
    var compito = trova(nodo.compiti, dato.compito);
    if (persona === IO) return '«Io ' + compito.frase_io + '.»';
    var modo = dato.modo ? ' — ' + trova(nodo.modi, dato.modo).frase : '';
    return '«' + prendi(content, 'persone', persona).chiamata + ', tu ' + compito.frase + modo + '.»';
  }

  function repliche(content, nodo, ordine) {
    return nodo.persone.filter(function (persona) {
      return ha(nodo.repliche, persona) && ha(nodo.repliche[persona], ordine[persona].compito);
    }).map(function (persona) {
      return {
        persona: persona,
        nome: persona === IO ? 'Io' : prendi(content, 'persone', persona).nome,
        testo: nodo.repliche[persona][ordine[persona].compito]
      };
    });
  }

  function vistaComponi(content, nodo) {
    return {
      persone: nodo.persone.map(function (id) {
        if (id === IO) return { id: IO, nome: 'Io', chiamata: 'Io' };
        var persona = prendi(content, 'persone', id);
        return { id: id, nome: persona.nome, chiamata: persona.chiamata };
      }),
      compiti: nodo.compiti.map(function (c) {
        var voce = { id: c.id, etichetta: c.etichetta, frase: c.frase };
        if (c.frase_io) voce.frase_io = c.frase_io;
        if (c.solo) voce.solo = c.solo.slice();
        if (c.unico) voce.unico = true;
        return voce;
      }),
      modi: (nodo.modi || []).map(function (m) { return { id: m.id, etichetta: m.etichetta, frase: m.frase }; }),
      obbligatori: (nodo.obbligatori || []).slice()
    };
  }

  function impressione(persona, legame) {
    if (legame <= -2) return persona.impressioni.bassa;
    if (legame >= 2) return persona.impressioni.alta;
    return persona.impressioni.media;
  }

  // ------------------------------------------------------------ avanzamento

  // Tutti i nodi verso cui un nodo può portare, condizioni ignorate. Di una mappa conta
  // solo l'uscita: i suoi episodi sono deviazioni che tornano indietro (vedi `interni`).
  function successori(nodo) {
    return [nodo].concat(nodo.opzioni || [], nodo.esiti || []).reduce(function (ids, voce) {
      return ids.concat([].concat(voce.prossimo || []).map(function (ramo) {
        return typeof ramo === 'string' ? ramo : ramo.vai;
      }));
    }, []);
  }

  // Mappa di un capitolo, percorso dal suo inizio (i `fine` lo chiudono): per ogni nodo,
  // quanti passi conta il percorso più lungo fino a un finale, compreso; 0 se non ci si arriva.
  // Ogni nodo vale un passo, una mappa uno più uno per episodio. In `interni` ci sono i nodi
  // degli episodi, che non hanno distanza propria: ciascuno con la mappa a cui torna.
  function mappaCapitolo(content, capitolo) {
    var distanze = {};
    var aperti = {};
    var ciclo = false;
    var interni = {};
    var mappe = [];
    function visita(id) {
      if (ha(aperti, id)) { ciclo = true; return 0; }
      if (ha(distanze, id)) return distanze[id];
      if (!ha(content.nodi, id)) return 0;
      var nodo = content.nodi[id];
      if (nodo.tipo === 'fine') return (distanze[id] = 1);
      aperti[id] = true;
      var resto = successori(nodo).reduce(function (max, s) { return Math.max(max, visita(s)); }, 0);
      delete aperti[id];
      var episodi = 0;
      if (nodo.tipo === 'mappa') { episodi = nodo.episodi.length; mappe.push(id); }
      return (distanze[id] = resto ? resto + 1 + episodi : 0);
    }
    visita(capitolo.inizio);
    mappe.forEach(function (mappaId) {
      var coda = content.nodi[mappaId].episodi.map(function (e) { return e.vai; });
      while (coda.length) {
        var id = coda.pop();
        if (ha(distanze, id) || ha(interni, id) || !ha(content.nodi, id)) continue;
        interni[id] = mappaId;
        if (content.nodi[id].tipo !== 'fine') coda = coda.concat(successori(content.nodi[id]));
      }
    });
    return { capitolo: capitolo, distanze: distanze, interni: interni, ciclo: ciclo };
  }

  // Fuori dallo stato: dipende solo dal grafo. Si rifà se nel frattempo arriva un capitolo.
  var mappePerContenuto = new WeakMap();

  function mappaDelNodo(content, nodoId) {
    var capitoli = content.meta.capitoli;
    var mappe = mappePerContenuto.get(content);
    if (!mappe || mappe.length !== capitoli.length) {
      mappe = capitoli.map(function (c) { return mappaCapitolo(content, c); });
      mappePerContenuto.set(content, mappe);
    }
    return mappe.filter(function (m) { return ha(m.distanze, nodoId) || ha(m.interni, nodoId); })[0];
  }

  // Sulla mappa, e dentro un episodio, si avanza di un passo per ogni episodio cominciato.
  function avanzamento(content, mappa, stato) {
    var passi = mappa.distanze[mappa.capitolo.inizio];
    if (mappa.ciclo || !passi) return null;
    var interno = ha(mappa.interni, stato.nodo);
    if (interno && content.nodi[stato.nodo].tipo === 'fine') return { passo: passi, passi: passi };
    var punto = interno ? mappa.interni[stato.nodo] : stato.nodo;
    if (!mappa.distanze[punto]) return null;
    var fatti = (content.nodi[punto].episodi || []).filter(function (e) { return episodioFatto(stato, e.id); }).length;
    return { passo: passi - mappa.distanze[punto] + 1 + fatti, passi: passi };
  }

  function vistaCapitolo(capitolo) {
    return { id: capitolo.id, numero: capitolo.numero, titolo: capitolo.titolo, periodo: capitolo.periodo };
  }

  function schedaQualita(content, stato, numero) {
    var definite = content.meta.qualita || {};
    return QUALITA.filter(function (id) { return ha(definite, id); }).map(function (id) {
      var valore = qualita(stato, id);
      var livello = livelloQualita(valore, numero);
      return { id: id, nome: definite[id].nome, valore: valore, livello: livello, descrizione: definite[id].livelli[livello] };
    });
  }

  // `numero`: il capitolo in corso, da cui dipendono i livelli delle qualità.
  function scheda(content, stato, numero) {
    return {
      qualita: schedaQualita(content, stato, numero),
      tratti: stato.tratti.map(function (id) {
        var t = prendi(content, 'tratti', id);
        return { id: id, nome: t.nome, descrizione: t.descrizione };
      }),
      persone: stato.incontrati.map(function (id) {
        var p = prendi(content, 'persone', id);
        var l = legame(content, stato, id);
        return { id: id, nome: p.nome, ruolo: p.ruolo, legame: l, impressione: impressione(p, l) };
      }),
      memorie: stato.memorie.slice(),
      archivio: stato.archivio.map(function (id) {
        var a = prendi(content, 'archivio', id);
        var voce = {
          id: id, titolo: a.titolo, etichetta: a.etichetta,
          testo: risolvi(content, stato, a.testo), fonti: (a.fonti || []).slice()
        };
        if (a.immagine) voce.immagine = copia(a.immagine);
        return voce;
      })
    };
  }

  function vista(content, stato) {
    var nodo = nodoCorrente(content, stato);
    var fase = stato.fase;
    var ultimo = stato.ultimo || {};
    var v = { nodo: stato.nodo, tipo: nodo.tipo, fase: fase };
    ['luogo', 'anno', 'titolo'].forEach(function (campo) {
      if (nodo[campo]) v[campo] = nodo[campo];
    });
    if (nodo.immagine) v.immagine = copia(nodo.immagine);
    function testo(t) { return risolvi(content, stato, t); }

    var opzioni = opzioniDellaFase(nodo, fase);
    if (opzioni) {
      v.opzioni = opzioni.filter(function (o) { return vale(content, stato, o.se); })
        .map(function (o) {
          var voce = { id: o.id, etichetta: o.etichetta };
          if (o.storia) voce.storia = o.storia;
          if (o.storia_nota) voce.storia_nota = o.storia_nota;
          return voce;
        });
    } else if (fase === 'componi') v.componi = vistaComponi(content, nodo);
    else if (fase === 'mappa') {
      v.episodi = episodiDellaMappa(content, stato, nodo);
      v.puo_uscire = puoUscire(v.episodi);
      v.esci = nodo.esci;
      v.saltati = v.episodi.filter(function (e) { return e.stato !== 'fatto'; })
        .map(function (e) { return e.titolo; });
    } else if (fase === 'fine') v.fine = true;
    else v.continua = true;

    if (fase === 'ordine' || fase === 'rapporto') {
      v.parlante = { id: nodo.da, nome: prendi(content, 'persone', nodo.da).nome };
      v.battuta = fase === 'ordine' ? nodo.ordine : nodo.rapporto.domanda;
    }

    if (fase === 'rapporto') v.testo = [];
    else if (fase === 'risposta') v.testo = testo(trova(nodo.rapporto.risposte, ultimo.opzione).testo);
    else if (fase === 'carte') {
      v.testo = testo(nodo.intro);
      v.voci = nodo.voci.map(function (voce) {
        var riga = { chi: voce.chi, tono: voce.tono, etichetta: voce.etichetta, testo: testo(voce.testo) };
        if (voce.fonte) riga.fonte = voce.fonte;
        return riga;
      });
    } else if (fase === 'esito' && nodo.tipo === 'ordine_dato') {
      var ordine = stato.ordini[stato.nodo];
      v.testo = testo(nodo.esiti[ultimo.esito].testo);
      v.ordini_detti = nodo.persone.map(function (persona) {
        return componiBattuta(content, nodo, persona, ordine[persona]);
      });
      v.repliche = repliche(content, nodo, ordine);
    } else if (fase === 'esito') {
      v.testo = testo(trova(nodo.tipo === 'scelta' ? nodo.opzioni : nodo.esecuzioni, ultimo.opzione).testo);
    } else v.testo = testo(nodo.testo);

    if (ultimo.sbloccate) {
      v.sbloccate = ultimo.sbloccate.map(function (id) {
        var a = prendi(content, 'archivio', id);
        return { id: id, titolo: a.titolo, etichetta: a.etichetta };
      });
    }
    if (ultimo.spostamenti) {
      v.spostamenti = ultimo.spostamenti.map(function (m) {
        var definita = (content.meta.qualita || {})[m.id];
        return { id: m.id, nome: definita ? definita.nome : m.id, verso: m.verso };
      });
    }
    var prossimo = fase === 'fine' && nodo.capitolo_successivo && trovaCapitolo(content, nodo.capitolo_successivo);
    if (prossimo) v.prossimo_capitolo = vistaCapitolo(prossimo);
    var mappa = mappaDelNodo(content, stato.nodo);
    if (mappa) {
      v.capitolo = vistaCapitolo(mappa.capitolo);
      if (mappa.capitolo.orme) v.orme = mappa.capitolo.orme;
      var punto = avanzamento(content, mappa, stato);
      if (punto) v.avanzamento = punto;
    }
    v.capitoli = content.meta.capitoli.map(vistaCapitolo);
    v.scheda = scheda(content, stato, mappa ? mappa.capitolo.numero : 1);
    v.schede = copia(content.schede || {});
    return v;
  }

  B.Engine = { nuovaPartita: nuovaPartita, vista: vista, agisci: agisci };
  if (typeof module !== 'undefined' && module.exports) module.exports = B.Engine;
})(typeof window !== 'undefined' ? window : globalThis);
