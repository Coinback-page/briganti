// Interfaccia: disegna Engine.vista() e manda azioni a Engine.agisci().
// Nessuna regola di gioco qui. Il testo entra sempre come nodi di testo.
(function () {
  'use strict';
  var B = window.BRIGANTI || {};
  var CHIAVE = 'briganti.v2';          // la partita
  var CHIAVE_V1 = 'briganti.v1';       // partite di quando c'era un capitolo solo
  var CHIAVE_INIZIO = 'briganti.inizio.v2'; // com'era all'inizio del capitolo
  var CHIAVE_FINITI = 'briganti.finiti.v1'; // capitoli arrivati in fondo
  var CHIAVE_SCHEDE = 'briganti.schede.v1';
  var CHIAVE_PAGINA = 'briganti.pagina.v1'; // la pagina del taccuino guardata per ultima
  var content = B.content;
  var Engine = B.Engine;
  var stato = null;
  var vistaCorrente = null;
  var vociNuove = {}; // id d'archivio sbloccati e non ancora guardati
  var contoNuovo = false; // una qualità ha cambiato livello da quando si è guardato il conto

  var $ = function (id) { return document.getElementById(id); };

  // ---------- costruzione DOM ----------

  function el(tag, attr) {
    var n = document.createElement(tag);
    for (var k in attr || {}) {
      if (attr[k] == null || attr[k] === false) continue;
      if (k === 'classe') n.className = attr[k];
      else n.setAttribute(k, attr[k] === true ? '' : attr[k]);
    }
    for (var i = 2; i < arguments.length; i++) aggiungi(n, arguments[i]);
    return n;
  }

  function aggiungi(n, figlio) {
    if (figlio == null || figlio === false) return;
    if (Array.isArray(figlio)) figlio.forEach(function (f) { aggiungi(n, f); });
    else n.appendChild(typeof figlio === 'string' ? document.createTextNode(figlio) : figlio);
  }

  // *corsivo* diventa <em>; tutto il resto resta testo.
  function ricco(s) {
    return String(s).split(/(\*[^*]+\*)/).filter(Boolean).map(function (pezzo) {
      if (pezzo.length > 2 && pezzo.charAt(0) === '*' && pezzo.charAt(pezzo.length - 1) === '*') {
        return el('em', null, pezzo.slice(1, -1));
      }
      return document.createTextNode(pezzo);
    });
  }

  function paragrafi(lista) {
    return (lista || []).map(function (t) { return el('p', null, ricco(t)); });
  }

  function caporali(s) {
    return /^\s*«/.test(s) ? s : '«' + s + '»';
  }

  var ETICHETTE = {
    documentato: 'Documentato',
    controverso: 'Controverso',
    inventato: 'Inventato'
  };

  function etichetta(e) {
    return el('span', { classe: 'etichetta etichetta-' + e },
      el('span', { classe: 'segno', 'aria-hidden': 'true' }), ETICHETTE[e] || e);
  }

  function elenco(nomi) {
    if (nomi.length < 2) return nomi.join('');
    return nomi.slice(0, -1).join(', ') + ' e ' + nomi[nomi.length - 1];
  }

  // ---------- immagini ----------

  var immaginiRotte = {}; // src che non si sono caricati
  var figuraScena = null; // { chiave, nodo } riusata tra le fasi dello stesso nodo

  // La cornice riserva lo spazio prima del caricamento (vedi CSS);
  // l'immagine vi sta sempre intera.
  function figura(im, classe) {
    if (!im || !im.src || immaginiRotte[im.src]) return null;
    var vignetta = /^img\/vignette\//.test(im.src);
    var img = el('img', { alt: im.alt || '' });
    var f = el('figure', { classe: classe + (vignetta ? ' vignetta' : ' epoca') },
      el('div', { classe: 'cornice' }, img),
      im.didascalia || im.credito ? el('figcaption', null,
        im.didascalia ? el('span', { classe: 'didascalia' }, ricco(im.didascalia)) : null,
        im.credito ? el('span', { classe: 'credito' }, ricco(im.credito)) : null) : null);
    img.addEventListener('error', function () {
      immaginiRotte[im.src] = true;
      f.remove();
    });
    img.src = im.src;
    return f;
  }

  function figuraDelNodo(v) {
    var im = v.immagine;
    if (!im || immaginiRotte[im.src]) return null;
    var chiave = v.nodo + ' ' + im.src;
    if (!figuraScena || figuraScena.chiave !== chiave) {
      figuraScena = { chiave: chiave, nodo: figura(im, 'figura figura-scena') };
    }
    return figuraScena.nodo;
  }

  // ---------- schede dei nomi ----------

  var aperte = leggiAperte(); // id delle schede guardate (non è stato di gioco)
  var origine = null;         // il nome da cui si è aperto il cartellino
  var TIPI = { persona: 'persona', luogo: 'luogo', cosa: 'cosa' };
  var PAROLA = /[\p{L}\p{M}\p{N}_]/u;

  function leggiAperte() {
    try {
      var a = JSON.parse(localStorage.getItem(CHIAVE_SCHEDE));
      return Array.isArray(a) ? a : [];
    } catch (e) { return []; }
  }

  function salvaAperte() {
    try { localStorage.setItem(CHIAVE_SCHEDE, JSON.stringify(aperte)); } catch (e) { /* resta in memoria */ }
  }

  function schede() {
    return (vistaCorrente && vistaCorrente.schede) || {};
  }

  // Tutte le comparse dei nomi in una stringa: solo parole intere (lettere
  // accentate comprese; l'apostrofo separa, così «l'Ofanto» collega «Ofanto»).
  // Fra forme sovrapposte vince la più lunga, dovunque cominci.
  function trovaNomi(testo) {
    var trovate = [], tutte = schede();
    Object.keys(tutte).forEach(function (id) {
      (tutte[id].nomi || []).forEach(function (forma) {
        if (!forma) return;
        var modello = forma.replace(/[.*+?^${}()|[\]\\]/g, '\\$&').replace(/['’]/g, "['’]").replace(/\s+/g, '\\s+');
        var re = new RegExp(modello, 'gu'), m;
        while ((m = re.exec(testo))) {
          var fine = m.index + m[0].length;
          var prima = Array.from(testo.slice(Math.max(0, m.index - 2), m.index)).pop() || '';
          var dopo = fine < testo.length ? String.fromCodePoint(testo.codePointAt(fine)) : '';
          if (!(PAROLA.test(prima) && PAROLA.test(m[0].charAt(0))) &&
              !(PAROLA.test(dopo) && PAROLA.test(m[0].charAt(m[0].length - 1)))) {
            trovate.push({ id: id, da: m.index, a: fine });
          }
          re.lastIndex = m.index + 1;
        }
      });
    });
    trovate.sort(function (x, y) { return (y.a - y.da) - (x.a - x.da) || x.da - y.da; });
    var scelte = [];
    trovate.forEach(function (t) {
      if (scelte.every(function (s) { return t.a <= s.da || t.da >= s.a; })) scelte.push(t);
    });
    return scelte.sort(function (x, y) { return x.da - y.da; });
  }

  function nomeCliccabile(id, testo) {
    var n = el('span', { classe: 'nome', role: 'button', tabindex: '0', 'data-scheda': id,
      'aria-haspopup': 'dialog', 'aria-label': testo + ', apri la scheda' }, testo);
    n.addEventListener('click', function () { apriCartellino(id, n); });
    n.addEventListener('keydown', function (e) {
      if (e.key !== 'Enter' && e.key !== ' ') return;
      e.preventDefault();
      apriCartellino(id, n);
    });
    return n;
  }

  // Passa sui nodi di testo dei contenitori, in ordine di lettura, e collega la
  // prima comparsa di ogni scheda non ancora in «visti». Il corsivo resta com'è.
  function collegaNomi(radice, selettore, visti) {
    radice.querySelectorAll(selettore).forEach(function (blocco) {
      var giro = document.createTreeWalker(blocco, NodeFilter.SHOW_TEXT), nodi = [], n;
      while ((n = giro.nextNode())) {
        if (!n.parentNode.closest('button, .nome')) nodi.push(n);
      }
      nodi.forEach(function (nodo) {
        var testo = nodo.nodeValue, pezzi = [], fatto = 0;
        trovaNomi(testo).forEach(function (t) {
          if (visti[t.id]) return;
          visti[t.id] = true;
          pezzi.push(testo.slice(fatto, t.da), nomeCliccabile(t.id, testo.slice(t.da, t.a)));
          fatto = t.a;
        });
        if (!pezzi.length) return;
        pezzi.push(testo.slice(fatto));
        var parti = document.createDocumentFragment();
        pezzi.forEach(function (p) { if (p !== '') aggiungi(parti, p); });
        nodo.parentNode.replaceChild(parti, nodo);
      });
    });
  }

  function apriCartellino(id, da) {
    var s = schede()[id];
    if (!s) return;
    var carta = $('cartellino');
    if (!carta.open) origine = da; // da una scheda all'altra si torna al primo nome
    var corpo = $('cartellino-corpo');
    corpo.textContent = '';
    aggiungi(corpo, [
      figura(s.immagine, 'figura figura-nome'),
      el('div', { classe: 'cartellino-testo' },
        el('h2', { id: 'cartellino-nome', tabindex: '-1' }, ricco(s.nome)),
        el('p', { classe: 'cartellino-tipo' }, TIPI[s.tipo] || s.tipo, ' ', etichetta(s.etichetta)),
        paragrafi(s.testo))
    ]);
    var visti = {};
    visti[id] = true;
    collegaNomi(corpo, '.cartellino-testo > p:not(.cartellino-tipo)', visti);
    if (!carta.open) carta.showModal();
    corpo.scrollTop = 0;
    sistemaCartellino();
    $('cartellino-nome').focus({ preventScroll: true });

    if (aperte.indexOf(id) < 0) {
      aperte.push(id);
      salvaAperte();
      if ($('scheda').open) disegnaScheda();
    }
  }

  // Su schermo largo il cartellino sta sotto il nome, o sopra: mai sulla sua
  // riga e mai fuori dallo schermo. Su quello stretto ci pensa il CSS (foglio
  // che sale dal basso).
  function sistemaCartellino() {
    var carta = $('cartellino');
    if (!carta.open) return;
    carta.removeAttribute('style');
    if (!window.matchMedia('(min-width: 40rem)').matches || !origine || !origine.isConnected) return;
    var r = origine.getClientRects()[0];
    if (!r) return;
    var largo = document.documentElement.clientWidth, alto = window.innerHeight;
    var sotto = alto - r.bottom - 20, sopra = r.top - 20;
    var h = carta.offsetHeight, w = carta.offsetWidth;
    var inBasso = h <= sotto || sotto >= sopra;
    var max = Math.max(inBasso ? sotto : sopra, 160);
    h = Math.min(h, max);
    carta.style.maxHeight = max + 'px';
    carta.style.margin = '0';
    carta.style.left = Math.max(12, Math.min(r.left + r.width / 2 - w / 2, largo - w - 12)) + 'px';
    carta.style.top = (inBasso ? r.bottom + 10 : r.top - 10 - h) + 'px';
    carta.style.bottom = 'auto';
    carta.style.right = 'auto';
  }

  function chiudiCartellino() {
    if ($('cartellino').open) $('cartellino').close();
  }

  // ---------- avanzamento nel capitolo ----------

  // Un'orma per ogni passo fatto, su «passi» posizioni da un margine all'altro,
  // sinistro e destro alternati. Gli scarti dipendono solo dalla posizione,
  // così a ogni ridisegno ogni orma resta dov'era.
  function segnaOrme(passo, passi, tipo, subito) {
    var c = $('cursore');
    var forma = tipo === 'scarpa' || tipo === 'cavallo' ? tipo : 'scalzo';
    var chiave = passi + ' ' + forma + ' ' + capitoloCorrente().id;
    if (c.getAttribute('data-orme') !== chiave) subito = true; // capitolo nuovo: nessuna dissolvenza
    var orme = c.querySelectorAll('.orma');
    if (c.getAttribute('data-orme') !== chiave) {
      orme.forEach(function (o) { o.remove(); });
      c.setAttribute('data-orme', chiave);
      orme = c.querySelectorAll('.orma');
    }
    var quante = Math.min(passo, passi);
    for (var i = orme.length - 1; i >= quante; i--) orme[i].remove();
    for (var k = orme.length; k < quante; k++) {
      var o = el('span', { classe: 'orma orma-' + forma + (k % 2 ? ' destra' : ' sinistra') + (subito ? '' : ' nuova'), 'aria-hidden': 'true' });
      o.style.setProperty('--t', passi > 1 ? k / (passi - 1) : 0);
      o.style.setProperty('--dx', (((k * 53) % 7) - 3) * 0.3 + 'px');
      o.style.setProperty('--dy', (((k * 29) % 5) - 2) * 0.3 + 'px');
      o.style.setProperty('--giro', (((k * 37) % 11) - 5) * 1.6 + 'deg');
      c.appendChild(o);
    }
    c.querySelectorAll('.orma').forEach(function (x, n, tutte) {
      x.classList.toggle('ultima', n === tutte.length - 1);
    });
  }

  // Il posto è sempre riservato; senza «avanzamento» non si disegna niente.
  function segnaAvanzamento(a, tipo) {
    var c = $('cursore');
    var c_e = !!(a && a.passi >= 1 && a.passo >= 1);
    var appare = c_e && $('testata').classList.contains('senza-cursore');
    $('testata').classList.toggle('senza-cursore', !c_e);
    if (!c_e) return;
    var q = a.passi > 1 ? Math.min(1, (a.passo - 1) / (a.passi - 1)) : 1;
    segnaOrme(a.passo, a.passi, tipo, appare); // al caricamento niente dissolvenza
    c.setAttribute('aria-valuemax', a.passi);
    c.setAttribute('aria-valuenow', a.passo);
    c.setAttribute('aria-valuetext',
      q === 0 ? 'All’inizio del capitolo' :
      q < 0.35 ? 'Nella prima parte del capitolo' :
      q < 0.65 ? 'Verso la metà del capitolo' :
      q < 0.85 ? 'Nella seconda parte del capitolo' :
      q < 1 ? 'Quasi alla fine del capitolo' : 'Fine del capitolo');
  }

  // ---------- capitoli ----------

  var ORDINALI = ['primo', 'secondo', 'terzo', 'quarto', 'quinto', 'sesto', 'settimo', 'ottavo', 'nono'];

  function capitoli() {
    return (vistaCorrente && vistaCorrente.capitoli) || (content.meta && content.meta.capitoli) || [];
  }

  function capitoloCorrente() {
    return (vistaCorrente && vistaCorrente.capitolo) || {};
  }

  function nomeCapitolo(c) {
    return 'Capitolo ' + (ORDINALI[c.numero - 1] || c.numero);
  }

  function capitoloIntero(id) {
    return ((content.meta && content.meta.capitoli) || []).filter(function (c) { return c.id === id; })[0] || {};
  }

  // Il prefisso cN_ dice di quale capitolo è una voce; senza, è del primo.
  function numeroDi(id) {
    var m = /^c(\d+)_/.exec(id);
    return m ? Number(m[1]) : 1;
  }

  function leggi(chiave) {
    try { return JSON.parse(localStorage.getItem(chiave)); } catch (e) { return null; }
  }

  function scrivi(chiave, valore) {
    try { localStorage.setItem(chiave, JSON.stringify(valore)); } catch (e) { /* senza memoria si gioca lo stesso */ }
  }

  var finiti = (function () { var a = leggi(CHIAVE_FINITI); return Array.isArray(a) ? a : []; })();

  function segnaFinito(id) {
    if (!id || finiti.indexOf(id) >= 0) return;
    finiti.push(id);
    scrivi(CHIAVE_FINITI, finiti);
  }

  function ormeFerme(forma) {
    var f = forma === 'scarpa' || forma === 'cavallo' ? forma : 'scalzo';
    var riga = el('span', { classe: 'orme-mini', 'aria-hidden': 'true' });
    for (var k = 0; k < 4; k++) {
      var o = el('span', { classe: 'orma orma-' + f + (k % 2 ? ' destra' : ' sinistra') });
      o.style.setProperty('--t', k / 3);
      o.style.setProperty('--dx', '0px');
      o.style.setProperty('--dy', '0px');
      o.style.setProperty('--giro', '0deg');
      riga.appendChild(o);
    }
    return riga;
  }

  // ---------- indice ----------

  function intestazione(inGioco) {
    var c = capitoloCorrente();
    $('capitolo').textContent = inGioco && c.titolo ? nomeCapitolo(c) + ': ' + c.titolo : ((content.meta || {}).sottotitolo || '');
    $('apri-indice').hidden = !inGioco;
    $('ricomincia').hidden = !inGioco;
    $('apri-scheda').hidden = !stato;
  }

  function disegnaIndice(sposta) {
    chiudiCartellino();
    vistaCorrente = stato ? Engine.vista(content, stato) : null;
    segnaAvanzamento(null);
    intestazione(false);
    var qui = capitoloCorrente().id;
    var scena = $('scena');
    scena.textContent = '';
    scena.className = 'scena tipo-indice';

    var torna = null;
    if (stato) {
      torna = el('button', { type: 'button', classe: 'bottone', id: 'riprendi' }, 'Torna alla partita');
      torna.addEventListener('click', function () { disegna(true); });
    }

    aggiungi(scena, [
      el('h1', null, 'Indice'),
      el('p', { classe: 'nota-indice' }, 'Puoi cominciare da qualunque capitolo. Se salti avanti, però, il vecchio non ricorda le scelte dei capitoli che non hai letto.'),
      torna ? el('p', { classe: 'avanti' }, torna) : null,
      sezionePartita(),
      el('ol', { classe: 'indice' }, capitoli().map(function (c) {
        var corrente = c.id === qui, finito = finiti.indexOf(c.id) >= 0;
        var b = el('button', { type: 'button', classe: 'bottone voce-indice', 'data-capitolo': c.id },
          corrente ? 'Riprendi' : (!stato && c.numero === 1 ? 'Comincia' : 'Comincia da qui'));
        b.setAttribute('aria-label', b.textContent + ': ' + nomeCapitolo(c) + ', ' + c.titolo);
        b.addEventListener('click', function () {
          if (corrente) disegna(true); else chiediCapitolo(c);
        });
        return el('li', { classe: corrente ? 'qui' : null },
          el('p', { classe: 'indice-numero' }, nomeCapitolo(c), ormeFerme(capitoloIntero(c.id).orme)),
          el('h2', null, ricco(c.titolo || '')),
          c.periodo ? el('p', { classe: 'periodo' }, c.periodo) : null,
          corrente || finito ? el('p', { classe: 'segni-indice' },
            corrente ? el('span', { classe: 'sei-qui' }, 'Sei qui') : null,
            finito ? el('span', { classe: 'finito' }, '✓ Finito') : null) : null,
          b);
      })),
      el('p', { classe: 'le-fonti' }, el('a', { href: 'fonti.html' }, 'Le fonti: i libri d’epoca da scaricare'))
    ]);
    if (sposta) {
      window.scrollTo(0, 0);
      scena.focus({ preventScroll: true });
    }
  }

  // C'è qualcosa da perdere? Sì, se la partita non è più quella appena aperta.
  function partitaAvviata() {
    if (!stato) return false;
    try {
      return JSON.stringify(stato) !== JSON.stringify(partitaDa(capitoloCorrente().id));
    } catch (e) {
      return true;
    }
  }

  function partitaDa(id) {
    return id ? Engine.nuovaPartita(content, { capitolo: id }) : Engine.nuovaPartita(content);
  }

  function chiediCapitolo(c) {
    if (!partitaAvviata()) return comincia(partitaDa(c.id), true);
    chiedi('Cominciare da ' + nomeCapitolo(c).toLowerCase() + '?',
      'Perderai la partita in corso.' + (c.numero > 1 ? ' Cominciando da qui, il vecchio non ricorda le scelte dei capitoli saltati.' : ''),
      [{ testo: 'Comincia da qui', fai: function () { comincia(partitaDa(c.id), true); } }]);
  }

  function chiedi(titolo, testo, azioni) {
    $('conferma-titolo').textContent = titolo;
    $('conferma-testo').textContent = testo;
    var riga = $('conferma-azioni');
    riga.textContent = '';
    var no = el('button', { type: 'button', classe: 'bottone secondario', id: 'conferma-no' }, stato ? 'Continua la partita' : 'Annulla');
    no.addEventListener('click', function () { $('conferma').close(); });
    aggiungi(riga, no);
    azioni.forEach(function (a, i) {
      var b = el('button', { type: 'button', classe: 'bottone', id: i ? 'conferma-' + i : 'conferma-si' }, a.testo);
      b.addEventListener('click', function () { $('conferma').close(); a.fai(); });
      aggiungi(riga, b);
    });
    $('conferma').showModal();
    no.focus();
  }

  // Il capitolo com'era quando ci sei entrato, con quel che ti portavi dietro.
  function inizioDelCapitolo() {
    var salvato = leggi(CHIAVE_INIZIO);
    try {
      if (valido(salvato) && Engine.vista(content, salvato).capitolo.id === capitoloCorrente().id) return salvato;
    } catch (e) { /* contenuto senza capitoli o salvataggio d'altri */ }
    return partitaDa(capitoloCorrente().id);
  }

  // ---------- scena ----------

  function battutaDetta(chi, testo, classe) {
    return el('figure', { classe: 'voce-detta ' + (classe || '') },
      el('figcaption', null, chi),
      el('blockquote', null, el('p', null, ricco(caporali(testo)))));
  }

  function disegna(sposta) {
    var v = vistaCorrente = Engine.vista(content, stato);
    intestazione(true);
    segnaAvanzamento(v.avanzamento, v.orme);
    if (v.fine && v.capitolo) segnaFinito(v.capitolo.id);
    var scena = $('scena');
    scena.textContent = '';
    scena.className = 'scena tipo-' + v.tipo + ' fase-' + v.fase;

    // La prima scena di un capitolo lo annuncia in testa, senza un clic in più.
    var cap = v.capitolo;
    if (cap && capitoloIntero(cap.id).inizio === v.nodo) {
      aggiungi(scena, el('div', { classe: 'apertura-capitolo' },
        el('p', { classe: 'apertura-numero' }, nomeCapitolo(cap)),
        el('p', { classe: 'apertura-titolo' }, ricco(cap.titolo || '')),
        cap.periodo ? el('p', { classe: 'periodo' }, cap.periodo) : null));
    }

    var dove = [v.luogo, v.anno].filter(Boolean).join(', ');
    if (dove) aggiungi(scena, el('p', { classe: 'dove' }, dove));
    // Tornando a una mappa la vignetta si è già vista: senza, l'albero è subito sotto gli occhi.
    var ritorno = v.episodi && v.episodi.some(function (e) { return e.stato === 'fatto'; });
    if (!ritorno) aggiungi(scena, figuraDelNodo(v));
    if (v.titolo) aggiungi(scena, el('h1', null, ricco(v.titolo)));
    else aggiungi(scena, el('h1', { classe: 'solo-lettore' }, dove || (content.meta && content.meta.titolo) || 'Briganti'));

    // Ordini detti e repliche precedono il racconto di quel che accade.
    if (v.ordini_detti && v.ordini_detti.length) {
      aggiungi(scena, el('figure', { classe: 'voce-detta tua' },
        el('figcaption', null, 'Tu dici'),
        el('blockquote', null, paragrafi(v.ordini_detti))));
    }
    (v.repliche || []).forEach(function (r) {
      aggiungi(scena, battutaDetta(r.nome, r.testo, 'replica'));
    });

    if (v.testo && v.testo.length) {
      var capolettera = (v.tipo === 'narrazione' || v.tipo === 'fine') && /^[A-ZÀ-Ý]/.test(v.testo[0]);
      aggiungi(scena, el('div', { classe: 'racconto' + (capolettera ? ' con-capolettera' : '') }, paragrafi(v.testo)));
    }

    aggiungi(scena, disegnaSpostamenti(v.spostamenti));

    if (v.battuta) {
      var nome = v.parlante ? v.parlante.nome : '';
      var fa = v.fase === 'rapporto' ? ' ti chiede conto' : ' ti dà un ordine';
      // «Francesco, tuo padre, ti dà…» ma «Michele ti dà…»
      var inciso = nome.indexOf(',') >= 0 ? ',' : '';
      aggiungi(scena, battutaDetta(nome ? nome + inciso + fa : 'Ti dicono', v.battuta, 'comando'));
    }

    if (v.voci) aggiungi(scena, disegnaVoci(v.voci));
    if (v.sbloccate && v.sbloccate.length) aggiungi(scena, disegnaSbloccate(v.sbloccate));

    if (v.componi) {
      aggiungi(scena, disegnaComponi(v.componi));
    } else if (v.opzioni) {
      var titoloScelte = v.fase === 'rapporto' ? 'Che cosa rispondi?' : 'Che cosa fai?';
      aggiungi(scena, el('section', { classe: 'scelte', 'aria-label': titoloScelte },
        el('h2', null, titoloScelte),
        v.opzioni.map(function (o) {
          var b = el('button', { type: 'button', classe: 'scelta', 'data-id': o.id }, ricco(o.etichetta));
          b.addEventListener('click', function () { agisci({ tipo: 'scegli', id: o.id }); });
          return b;
        })));
    } else if (v.episodi) {
      aggiungi(scena, disegnaMappa(v));
    } else if (v.continua) {
      var c = el('button', { type: 'button', classe: 'bottone', id: 'continua' }, 'Continua');
      c.addEventListener('click', function () { agisci({ tipo: 'continua' }); });
      aggiungi(scena, el('p', { classe: 'avanti' }, c));
    } else if (v.fine) {
      aggiungi(scena, disegnaFine(v));
    }

    collegaNomi(scena, '.racconto, .voce-detta blockquote, .carta > p:not([class])', {});

    segnaNovita();
    if ($('scheda').open) disegnaScheda();
    if (sposta) {
      window.scrollTo(0, 0);
      scena.focus({ preventScroll: true });
    }
  }

  // Che cosa ha spostato l'ultima scelta: due righe al massimo, con le parole del vecchio.
  function disegnaSpostamenti(mosse) {
    var qualita = (content.meta || {}).qualita || {};
    var frasi = (mosse || []).map(function (m) { return (qualita[m.id] || {})[m.verso]; }).filter(Boolean).slice(0, 2);
    return frasi.length ? el('div', { classe: 'spostamenti' }, paragrafi(frasi)) : null;
  }

  function disegnaFine(v) {
    var prossimo = v.prossimo_capitolo;
    var indice = el('button', { type: 'button', classe: 'bottone' + (prossimo ? ' secondario' : ''), id: 'vai-indice' }, 'Torna all’indice');
    indice.addEventListener('click', function () { disegnaIndice(true); });
    if (prossimo) {
      var avanti = el('button', { type: 'button', classe: 'bottone', id: 'prossimo-capitolo' },
        nomeCapitolo(prossimo) + ': ' + prossimo.titolo);
      avanti.addEventListener('click', function () {
        agisci({ tipo: 'vai_capitolo', id: prossimo.id });
        scrivi(CHIAVE_INIZIO, stato);
      });
      return el('div', { classe: 'avanti fine-capitolo' }, avanti, indice, promemoria());
    }
    var r = el('button', { type: 'button', classe: 'bottone secondario', id: 'ricomincia-fine' }, 'Ricomincia');
    r.addEventListener('click', chiediRicomincia);
    var tac = el('button', { type: 'button', classe: 'bottone secondario', id: 'taccuino-fine' }, 'Rileggi il taccuino');
    tac.addEventListener('click', function () { apriScheda(); });
    var tutti = capitoli().every(function (c) { return finiti.indexOf(c.id) !== -1; });
    return el('div', { classe: 'avanti fine-capitolo fine-gioco' },
      el('p', { classe: 'la-fine' }, 'Fine'),
      el('p', { classe: 'invito' }, tutti
        ? 'Hai letto tutti i capitoli. Dall’indice puoi rifarne uno e scegliere diversamente.'
        : 'Questo era l’ultimo capitolo. Dall’indice puoi leggere gli altri.'),
      indice, tac, r, promemoria());
  }

  function disegnaVoci(voci) {
    var TONI = { indulgente: 'indulgente', accusatorio: 'accusatorio', neutro: 'neutro', popolare: 'popolare' };
    return el('div', { classe: 'carte' }, voci.map(function (v) {
      return el('article', { classe: 'carta carta-' + v.etichetta },
        el('header', null,
          etichetta(v.etichetta),
          el('h2', null, ricco(v.chi)),
          v.fonte ? el('p', { classe: 'fonte' }, ricco(v.fonte)) : null,
          el('p', { classe: 'tono' }, 'Tono ' + (TONI[v.tono] || v.tono))),
        paragrafi(v.testo));
    }));
  }

  function disegnaSbloccate(lista) {
    var b = el('button', { type: 'button', classe: 'collegamento' }, 'Leggi nel taccuino');
    b.addEventListener('click', function () { apriScheda(lista[0].id); });
    return el('aside', { classe: 'sbloccate' },
      el('h2', null, 'Nuove carte in archivio'),
      el('ul', null, lista.map(function (a) {
        return el('li', null, el('span', null, ricco(a.titolo)), ' ', etichetta(a.etichetta));
      })),
      b);
  }

  // ---------- mappa degli episodi ----------

  var COLONNE = 5; // quante ne stanno affiancate su schermo largo

  // L'albero segue `dopo`: ogni episodio pende dal primo dei suoi. Il CSS lo disegna a
  // rientri; su schermo largo affianca i figli di un gruppo «in-riga».
  function disegnaMappa(v) {
    var perId = {}, figli = {}, radici = [];
    v.episodi.forEach(function (e) { perId[e.id] = e; });
    v.episodi.forEach(function (e) {
      if (e.dopo.length) (figli[e.dopo[0]] = figli[e.dopo[0]] || []).push(e);
      else radici.push(e);
    });

    // Dall'alto in basso, un gruppo si affianca finché le colonne bastano.
    function gruppo(lista) {
      return { inRiga: false, rami: lista.map(function (e) {
        return { episodio: e, sotto: figli[e.id] ? gruppo(figli[e.id]) : null };
      }) };
    }
    function colonne(g) {
      if (!g || !g.inRiga) return 1;
      return g.rami.reduce(function (n, r) { return n + colonne(r.sotto); }, 0);
    }
    var cima = gruppo(radici), coda = [cima];
    while (coda.length) {
      var g = coda.shift();
      g.inRiga = true;
      if (colonne(cima) > COLONNE) { g.inRiga = false; continue; } // da qui in giù, a rientri
      g.rami.forEach(function (r) { if (r.sotto) coda.push(r.sotto); });
    }

    function nomi(ids) {
      return elenco(ids.map(function (id) { return '«' + perId[id].titolo.replace(/\*/g, '') + '»'; }));
    }

    function bottone(e) {
      var mancano = e.dopo.filter(function (id) { return perId[id].stato !== 'fatto'; });
      // Quel che i tratti non dicono: l'episodio aspetta anche un altro ramo.
      var altrove = e.stato === 'chiuso' && mancano.some(function (id) { return id !== e.dopo[0]; });
      var b = el('button', { type: 'button', classe: 'episodio ' + e.stato, 'data-id': e.id, disabled: e.stato !== 'aperto' },
        el('span', { classe: 'episodio-titolo' },
          e.stato === 'fatto' ? el('span', { classe: 'spunta', 'aria-hidden': 'true' }, '✓') : null,
          ricco(e.titolo),
          e.obbligato && e.stato !== 'fatto' ? el('span', { classe: 'asterisco', 'aria-hidden': 'true' }, '*') : null),
        e.nota ? el('span', { classe: 'episodio-nota' }, ricco(e.nota)) : null,
        altrove ? el('span', { classe: 'episodio-nota' }, 'Prima racconta ' + nomi(mancano)) : null,
        el('span', { classe: 'solo-lettore' },
          e.stato === 'fatto' ? ' (già raccontato)' : '',
          e.stato === 'chiuso' && !altrove ? ' (prima racconta ' + nomi(mancano) + ')' : '',
          e.obbligato && e.stato !== 'fatto' ? ' (da raccontare per forza)' : ''));
      b.addEventListener('click', function () { agisci({ tipo: 'episodio', id: e.id }); });
      return b;
    }

    function lista(g, prima) {
      return el('ul', { classe: (prima ? 'albero' : 'rami') + (g.inRiga ? ' in-riga' : '') + (prima && g.rami.length < 2 ? ' radice-sola' : '') },
        g.rami.map(function (r) {
          var li = el('li', null, bottone(r.episodio), r.sotto ? lista(r.sotto, false) : null);
          li.style.setProperty('--colonne', colonne(r.sotto));
          return li;
        }));
    }

    var avviso = '';
    if (!v.puo_uscire) avviso = 'Quelli con l’asterisco vanno raccontati prima di chiudere.';
    else if (v.saltati.length) {
      var titoli = v.saltati.map(function (t) { return '«' + t + '»'; });
      avviso = titoli.length === 1 ? 'Se ti fermi qui, ' + titoli[0] + ' resta una pagina bianca.'
        : titoli.length <= 3 ? 'Se ti fermi qui, restano pagine bianche: ' + elenco(titoli) + '.'
        : 'Se ti fermi qui, nel quaderno restano parecchie pagine bianche.';
    }
    var via = el('button', { type: 'button', classe: 'bottone', id: 'esci-mappa', disabled: !v.puo_uscire,
      'aria-describedby': avviso ? 'avviso-mappa' : null }, ricco(v.esci || 'Continua'));
    via.addEventListener('click', function () { agisci({ tipo: 'esci' }); });

    var restano = v.episodi.some(function (e) { return e.stato === 'aperto'; });
    var domanda = restano ? 'Che cosa racconti?' : 'Quel che hai raccontato';
    return el('section', { classe: 'mappa', 'aria-label': domanda },
      el('h2', null, domanda),
      v.episodi.length ? lista(cima, true) : null,
      el('div', { classe: 'uscita-mappa' },
        avviso ? el('p', { classe: 'avviso-mappa', id: 'avviso-mappa' }, ricco(avviso)) : null,
        el('p', { classe: 'avanti' }, via)));
  }

  // ---------- dare gli ordini ----------

  function disegnaComponi(c) {
    var scelte = {}; // persona -> { compito, modo }
    c.persone.forEach(function (p) { scelte[p.id] = {}; });
    var bottoni = []; // { persona, campo, voce, nodo, nota }

    function nomeDi(id) {
      var p = c.persone.filter(function (x) { return x.id === id; })[0];
      if (id === 'io') return 'te';
      return p ? p.chiamata : ((content.persone[id] || {}).chiamata || id);
    }
    function voceDi(lista, id) {
      return lista.filter(function (y) { return y.id === id; })[0] || {};
    }
    // Il verbo coniugato: seconda persona per gli altri, prima per «io».
    function verbo(persona, compito) {
      return persona === 'io' ? compito.frase_io : compito.frase;
    }

    function bottone(persona, campo, voce, testo) {
      var nota = el('span', { classe: 'nota' });
      var n = el('button', { type: 'button', classe: 'gettone', 'aria-pressed': 'false', 'data-persona': persona, 'data-campo': campo, 'data-id': voce.id },
        el('span', { classe: 'testo' }, ricco(testo)), nota);
      n.addEventListener('click', function () {
        if (scelte[persona][campo] === voce.id) delete scelte[persona][campo];
        else scelte[persona][campo] = voce.id;
        aggiorna();
      });
      // Chi può ricevere una nota le tiene il posto da subito: niente si sposta.
      if (campo === 'compito' && ((voce.unico && c.persone.length > 1) || (voce.solo && voce.solo.indexOf(persona) < 0))) {
        n.className += ' con-nota';
      }
      bottoni.push({ persona: persona, campo: campo, voce: voce, nodo: n, nota: nota });
      return n;
    }

    var righe = c.persone.map(function (p) {
      var io = p.id === 'io';
      return el('fieldset', { classe: 'persona' + (io ? ' persona-io' : '') },
        el('legend', null, io ? 'La tua parte' : p.nome),
        el('p', { classe: 'domanda' }, io ? 'Io…' : p.chiamata + ', tu…'),
        el('div', { classe: 'gettoni', role: 'group', 'aria-label': io ? 'Che cosa fai tu' : 'Che cosa fa ' + p.chiamata },
          c.compiti.filter(function (k) { return verbo(p.id, k); })
            .map(function (k) { return bottone(p.id, 'compito', k, verbo(p.id, k)); })),
        !io && c.modi && c.modi.length ? [
          el('p', { classe: 'domanda come' }, 'Vuoi aggiungere qualcosa?'),
          el('div', { classe: 'gettoni modi', role: 'group', 'aria-label': 'Che cosa aggiungi per ' + p.chiamata },
            c.modi.map(function (m) { return bottone(p.id, 'modo', m, m.frase); }))
        ] : null);
    });

    var frase = el('div', { classe: 'frase' });
    var manca = el('p', { classe: 'manca', id: 'manca', role: 'status' });
    var dai = el('button', { type: 'button', classe: 'bottone', id: 'ordina', 'aria-describedby': 'manca' }, 'Dai gli ordini');
    dai.addEventListener('click', function () {
      if (!mancanze().length) agisci({ tipo: 'ordina', assegnazioni: assegnazioni() });
    });

    function assegnazioni() {
      var a = {};
      c.persone.forEach(function (p) {
        var s = scelte[p.id];
        a[p.id] = { compito: s.compito };
        if (s.modo) a[p.id].modo = s.modo;
      });
      return a;
    }

    function chiHa(compito, tranne) {
      return c.persone.filter(function (p) { return p.id !== tranne && scelte[p.id].compito === compito; })[0];
    }

    function mancanze() {
      var m = [];
      var senza = c.persone.filter(function (p) { return !scelte[p.id].compito; });
      var altri = senza.filter(function (p) { return p.id !== 'io'; }).map(function (p) { return p.chiamata; });
      if (altri.length) m.push('Non hai ancora detto niente a ' + elenco(altri.map(function (n, i) { return i ? 'a ' + n : n; })) + '.');
      if (altri.length < senza.length) m.push('E tu che cosa fai?');
      (c.obbligatori || []).forEach(function (id) {
        if (!chiHa(id)) m.push('Qualcuno deve ' + voceDi(c.compiti, id).etichetta.replace(/\*/g, '') + '.');
      });
      return m;
    }

    // La frase esatta la compone il motore: a ordine completo si prova
    // l'azione (che non muta lo stato) e si leggono le battute risultanti.
    function frasiDelMotore() {
      try {
        var prova = Engine.agisci(content, stato, { tipo: 'ordina', assegnazioni: assegnazioni() });
        return Engine.vista(content, prova).ordini_detti || null;
      } catch (e) {
        return null;
      }
    }

    function aggiorna() {
      bottoni.forEach(function (b) {
        var premuto = scelte[b.persona][b.campo] === b.voce.id;
        var motivo = '';
        if (b.campo === 'compito') {
          if (b.voce.solo && b.voce.solo.indexOf(b.persona) < 0) {
            motivo = 'tocca solo a ' + b.voce.solo.map(nomeDi).join(' o a ');
          } else if (b.voce.unico && !premuto) {
            var altro = chiHa(b.voce.id, b.persona);
            if (altro) motivo = altro.id === 'io' ? 'ci pensi già tu' : 'ci pensa già ' + altro.chiamata;
          }
        }
        b.nodo.setAttribute('aria-pressed', premuto ? 'true' : 'false');
        b.nodo.disabled = !!motivo;
        b.nota.textContent = motivo;
      });

      var m = mancanze();
      var frasi = m.length ? null : frasiDelMotore();
      if (!frasi) {
        frasi = c.persone.filter(function (p) { return scelte[p.id].compito; }).map(function (p) {
          var s = scelte[p.id];
          var testo = (p.id === 'io' ? 'Io ' : p.chiamata + ', tu ') + verbo(p.id, voceDi(c.compiti, s.compito));
          if (s.modo) testo += ' — ' + voceDi(c.modi, s.modo).frase;
          return caporali(testo + '…');
        });
      }
      frase.textContent = '';
      aggiungi(frase, frasi.length ? paragrafi(frasi) : el('p', { classe: 'vuota' }, 'Non hai ancora detto niente.'));
      manca.textContent = m.length ? m.join(' ') : 'Hai dato un compito a tutti.';
      dai.disabled = !!m.length;
      // Il riquadro dell'anteprima può crescere ma non restringersi: a fondo
      // pagina, accorciandosi farebbe scorrere tutto sotto il dito.
      if (proclama.offsetHeight) proclama.style.minHeight = proclama.offsetHeight + 'px';
    }

    // Tutto ciò che cambia altezza sta sotto i pulsanti.
    var proclama = el('div', { classe: 'proclama' }, el('h2', null, 'Stai per dire'), frase, manca);
    var sezione = el('section', { classe: 'componi', 'aria-label': 'I tuoi ordini' },
      el('p', { classe: 'istruzione' }, 'Dai a ciascuno il suo compito. Se ci ripensi, tocca di nuovo la stessa voce.'),
      righe,
      el('p', { classe: 'avanti' }, dai),
      proclama);
    aggiorna();
    return sezione;
  }

  // ---------- taccuino ----------

  function blocco(titolo, vuoto, figli) {
    return el('section', null, el('h3', null, titolo), figli || el('p', { classe: 'vuota' }, vuoto));
  }

  // Raccoglie le voci per capitolo in gruppi richiudibili; aperto quello in corso.
  function perCapitolo(sezione, voci, idDi, disegnaUna, stati) {
    var gruppi = {};
    voci.forEach(function (v) { (gruppi[numeroDi(idDi(v))] = gruppi[numeroDi(idDi(v))] || []).push(v); });
    var qui = capitoloCorrente().numero || 1;
    return Object.keys(gruppi).map(Number).sort(function (a, b) { return a - b; }).map(function (n) {
      var c = capitoli().filter(function (x) { return x.numero === n; })[0] || { numero: n };
      var chiave = sezione + '-' + n;
      var nuove = gruppi[n].some(function (v) { return vociNuove[idDi(v)]; });
      return el('details', { classe: 'gruppo', 'data-id': chiave, 'data-capitolo': n,
          open: chiave in stati ? stati[chiave] : n === qui },
        el('summary', null, nomeCapitolo(c) + (c.titolo ? ': ' + c.titolo : ''),
          nuove ? el('span', { classe: 'segnale-nuova' }, ' novità') : null),
        gruppi[n].map(disegnaUna));
    });
  }

  // Una riga di conto: quanto hai di quanto c'è, con un tratto che si allunga.
  function riga(nome, ho, tutto) {
    return el('div', { classe: 'conto-riga' },
      el('span', { classe: 'conto-nome' }, nome),
      el('span', { classe: 'conto-numero' }, ho + ' di ' + tutto),
      el('span', { classe: 'barra', 'aria-hidden': 'true', style: '--v:' + (tutto ? Math.min(1, ho / tutto) : 0) }));
  }

  var LIVELLI = {
    altre: { bassa: 'poco', media: 'a metà', alta: 'molto' },
    ombra: { bassa: 'non più lunga di lui', media: 'più lunga di lui', alta: 'molto più grande di lui' }
  };

  // Da 0 a 1. All'inizio si muove molto e poi sempre meno: i primi passi si devono vedere
  // già nel primo capitolo, e i valori arrivano a 20 solo in teoria.
  function allungo(valore) {
    return Math.sqrt(Math.min(20, Math.max(0, valore)) / 20);
  }

  function svg(tag, attr) {
    var n = document.createElementNS('http://www.w3.org/2000/svg', tag);
    for (var k in attr) n.setAttribute(k, attr[k]);
    for (var i = 2; i < arguments.length; i++) aggiungi(n, arguments[i]);
    return n;
  }

  // Un uomo col cappello e il mantello, coi piedi in (0,0), alto 52.
  var SAGOMA = 'M-6 0 L-5 -14 L-10 -13 C-10 -24 -9 -33 -4.5 -37 L-3 -39 C-4.5 -41 -4.3 -44 -3.5 -45.5' +
    ' L-9 -45 C-7 -47 -5 -47 -3.8 -47.5 L-2.5 -52 L3 -52 L4 -47.5 C6 -47 8 -47 9.5 -45.2 L3.8 -45.5' +
    ' C4.5 -43 4.3 -41 3 -39 L5 -37 C9 -33 10 -24 11 -12 L5.5 -13.5 L6 0 L1.5 0 L.5 -13 L-1.5 0 Z';

  // L'ombra è la stessa sagoma, stesa a terra e tirata in lungo.
  function disegnoOmbra(q) {
    var lunga = 18 + 228 * allungo(q.valore);
    return svg('svg', { viewBox: '0 0 300 88', 'class': 'uomo-ombra', role: 'img',
        'aria-label': 'Un uomo in piedi e la sua ombra a terra, ' + LIVELLI.ombra[q.livello] },
      svg('defs', {},
        svg('filter', { id: 'carboncino', x: '-5%', y: '-20%', width: '110%', height: '140%' },
          svg('feTurbulence', { type: 'fractalNoise', baseFrequency: '.35', numOctaves: '2', seed: '3', result: 'g' }),
          svg('feDisplacementMap', { 'in': 'SourceGraphic', in2: 'g', scale: '2.2', result: 'd' }),
          svg('feColorMatrix', { 'in': 'g', values: '0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 -4 3.5', result: 'grana' }),
          svg('feComposite', { 'in': 'd', in2: 'grana', operator: 'in' }))),
      svg('path', { 'class': 'terra', d: 'M4 60.5 C70 59 140 62 210 60 S280 61 296 60', filter: 'url(#carboncino)' }),
      svg('g', { filter: 'url(#carboncino)' },
        svg('path', { 'class': 'ombra-stesa', d: SAGOMA,
          transform: 'matrix(.4 .75 ' + (-lunga / 52).toFixed(3) + ' -.22 32 61)' })),
      svg('g', { filter: 'url(#carboncino)' }, svg('path', { d: SAGOMA, transform: 'translate(30 61) scale(1.08)' })));
  }

  // Le qualità come le vede il vecchio: l'ombra è una figura, le altre quattro un tratto.
  function paginaOmbra(s) {
    var tutte = s.qualita || [];
    if (!tutte.length) return null;
    var ombra = tutte.filter(function (q) { return q.id === 'ombra'; })[0];
    return el('section', { classe: 'ombra' }, el('h3', null, 'L’ombra'),
      ombra ? el('div', { classe: 'ombra-figura' }, disegnoOmbra(ombra), el('p', null, ricco(ombra.descrizione))) : null,
      el('dl', null, tutte.filter(function (q) { return q !== ombra; }).map(function (q) {
        return el('div', { classe: 'qualita' },
          el('dt', null, ricco(q.nome)),
          el('dd', null,
            el('span', { classe: 'barra', role: 'img', 'aria-label': 'Livello: ' + LIVELLI.altre[q.livello], style: '--v:' + allungo(q.valore).toFixed(3) }),
            ricco(q.descrizione)));
      })));
  }

  // Il conto della partita: capitoli, carte, nomi, persone, quel che sai fare.
  function conto(s) {
    var nomi = aperte.filter(function (id) { return schede()[id]; }).length;
    return el('section', { classe: 'conto' }, el('h3', null, 'Il conto'),
      riga('Capitoli finiti', capitoli().filter(function (c) { return finiti.indexOf(c.id) >= 0; }).length, capitoli().length),
      riga('Carte d’archivio', (s.archivio || []).length, Object.keys(content.archivio).length),
      riga('Nomi che conosci', nomi, Object.keys(schede()).length),
      riga('Persone incontrate', (s.persone || []).length, Object.keys(content.persone).length),
      riga('Cose che sai fare', (s.tratti || []).length, Object.keys(content.tratti).length));
  }

  // Dove sta il legame con una persona, da nemico (sinistra) a fidato (destra).
  function segnoLegame(l) {
    var v = (Math.max(-5, Math.min(5, l || 0)) + 5) / 10;
    var parola = l <= -2 ? 'contro di te' : l >= 2 ? 'dalla tua parte' : 'né con te né contro';
    return el('span', { classe: 'legame', role: 'img', 'aria-label': 'Legame: ' + parola, title: parola, style: '--v:' + v });
  }

  // Le pagine dell'agenda, nell'ordine dei segnaposti.
  var PAGINE = [
    { id: 'conto', nome: 'Il conto', fai: function (s) { return [paginaOmbra(s), conto(s), rigaSalva()]; } },
    { id: 'te', nome: 'Di te', fai: paginaDiTe },
    { id: 'persone', nome: 'Chi hai incontrato', fai: paginaPersone },
    { id: 'nomi', nome: 'Nomi', fai: paginaNomi },
    { id: 'ricordi', nome: 'Quel che ricordi', fai: paginaRicordi },
    { id: 'archivio', nome: 'Archivio', fai: paginaArchivio }
  ];
  var pagina = leggi(CHIAVE_PAGINA); // l'ultima guardata
  if (!PAGINE.some(function (p) { return p.id === pagina; })) pagina = PAGINE[0].id;

  function rigaSalva() {
    var via = el('button', { type: 'button', classe: 'collegamento', id: 'partita-dal-taccuino' }, 'Salva la partita');
    via.addEventListener('click', function () { $('scheda').close(); apriPorta(); });
    return el('p', { classe: 'partita-taccuino' }, via);
  }

  function paginaDiTe(s) {
    return blocco('Di te', 'Per ora non hai niente di particolare.',
      s.tratti && s.tratti.length ? el('dl', null, s.tratti.map(function (t) {
        return [el('dt', null, ricco(t.nome)), el('dd', null, ricco(t.descrizione))];
      })) : null);
  }

  function paginaPersone(s) {
    return blocco('Chi hai incontrato', 'Non hai ancora incontrato nessuno.',
      s.persone && s.persone.length ? el('dl', null, s.persone.map(function (p) {
        return [el('dt', null, p.nome, p.ruolo ? el('span', { classe: 'ruolo' }, ' ' + p.ruolo) : null),
                el('dd', null, segnoLegame(p.legame), ricco(p.impressione || ''))];
      })) : null);
  }

  function paginaNomi(s, spiegate) {
    var nomi = aperte.filter(function (id) { return schede()[id]; });
    return blocco('Nomi', 'Per ora non hai guardato nessun nome. Nei testi sono sottolineati: toccane uno.',
      nomi.length ? perCapitolo('nomi', nomi, function (id) { return id; }, function (id) {
        return el('p', { classe: 'nome-visto' }, nomeCliccabile(id, schede()[id].nome));
      }, spiegate) : null);
  }

  function paginaRicordi(s) {
    return blocco('Quel che ricordi', 'Per ora non hai ricordi da parte.',
      s.memorie && s.memorie.length ? el('ul', { classe: 'memorie' }, s.memorie.map(function (m) {
        return el('li', null, ricco(m));
      })) : null);
  }

  function paginaArchivio(s, spiegate) {
    // Poche novità si aprono da sole; tante resterebbero un muro di testo.
    var poche = Object.keys(vociNuove).length <= 4;
    return blocco('Archivio', 'In archivio non c’è ancora niente.',
      s.archivio && s.archivio.length ? [
        el('p', { classe: 'legenda' }, etichetta('documentato'), ' lo attestano le fonti. ',
          etichetta('controverso'), ' le fonti non concordano. ',
          etichetta('inventato'), ' è inventato dal gioco.'),
        perCapitolo('archivio', s.archivio, function (a) { return a.id; }, function (a) {
          var nuova = vociNuove[a.id];
          var voce = el('details', { classe: 'voce-archivio', 'data-id': a.id,
              open: spiegate[a.id] || (nuova && poche) },
            el('summary', null, el('span', { classe: 'voce-titolo' }, ricco(a.titolo)), ' ', etichetta(a.etichetta),
              nuova ? el('span', { classe: 'segnale-nuova' }, ' nuova') : null));
          voce.riempi = function () {
            if (voce.piena) return;
            voce.piena = true;
            aggiungi(voce, [figura(a.immagine, 'figura figura-archivio'), paragrafi(a.testo),
              a.fonti && a.fonti.length ? el('div', { classe: 'fonti' }, el('p', null, 'Fonti'),
                el('ul', null, a.fonti.map(function (f) { return el('li', null, ricco(f)); }))) : null]);
            // Ogni voce d'archivio si legge da sé: la prima comparsa vale voce per voce.
            collegaNomi(voce, ':scope > p', {});
          };
          voce.addEventListener('toggle', function () { if (voce.open) voce.riempi(); });
          if (voce.open) voce.riempi();
          return voce;
        }, spiegate)
      ] : null);
  }

  // Rifà tutte le pagine; se ne vede una. Chi ridisegna ad agenda aperta resta dov'era.
  function disegnaScheda() {
    var s = vistaCorrente.scheda || {};
    var corpo = $('scheda-corpo'), linguette = $('segnaposti');
    var altezza = corpo.scrollTop;
    var spiegate = {};
    corpo.querySelectorAll('details').forEach(function (d) { spiegate[d.getAttribute('data-id')] = d.open; });
    if (!linguette.firstChild) {
      aggiungi(linguette, PAGINE.map(function (p) {
        var b = el('button', { type: 'button', role: 'tab', classe: 'segnaposto', id: 'segna-' + p.id, 'aria-controls': 'pagina-' + p.id },
          el('span', null, p.nome));
        b.addEventListener('click', function () { voltaPagina(p.id); });
        return b;
      }));
    }
    corpo.textContent = '';
    aggiungi(corpo, PAGINE.map(function (p) {
      return el('div', { role: 'tabpanel', classe: 'pagina', id: 'pagina-' + p.id, 'aria-labelledby': 'segna-' + p.id, tabindex: '0' },
        p.fai(s, spiegate));
    }));
    mostraPagina();
    corpo.scrollTop = altezza;
  }

  function mostraPagina() {
    PAGINE.forEach(function (p) {
      var qui = p.id === pagina, b = $('segna-' + p.id);
      $('pagina-' + p.id).hidden = !qui;
      b.setAttribute('aria-selected', qui ? 'true' : 'false');
      b.tabIndex = qui ? 0 : -1;
      var segno = b.querySelector('.segno-novita');
      var nuovo = !qui && novita(p.id);
      if (nuovo && !segno) aggiungi(b, el('span', { classe: 'segno-novita' }, el('span', { classe: 'solo-lettore' }, ', novità')));
      if (!nuovo && segno) segno.remove();
    });
  }

  function voltaPagina(id) {
    pagina = id;
    scrivi(CHIAVE_PAGINA, pagina);
    mostraPagina();
    $('scheda-corpo').scrollTop = 0;
    guardate();
  }

  function novita(id) {
    if (id === 'archivio') return Object.keys(vociNuove).length > 0;
    return id === 'conto' && contoNuovo;
  }

  function segnaNovita() {
    $('novita').hidden = !novita('archivio') && !novita('conto');
  }

  // Una novità smette di esserlo quando si guarda la sua pagina.
  function guardate() {
    if (pagina === 'archivio') vociNuove = {};
    if (pagina === 'conto') contoNuovo = false;
    segnaNovita();
  }

  function tastiSegnaposti(e) {
    var passo = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[e.key];
    var qui = PAGINE.map(function (p) { return p.id; }).indexOf(pagina), n = PAGINE.length;
    if (e.ctrlKey || e.altKey || e.metaKey) return;
    if (e.key === 'Home') qui = 0;
    else if (e.key === 'End') qui = n - 1;
    else if (passo) qui = (qui + passo + n) % n;
    else return;
    e.preventDefault();
    voltaPagina(PAGINE[qui].id);
    $('segna-' + pagina).focus();
  }

  function apriScheda(idVoce) {
    if (typeof idVoce === 'string') pagina = 'archivio';
    disegnaScheda();
    $('segnaposti').setAttribute('aria-orientation', window.matchMedia('(min-width: 48rem)').matches ? 'vertical' : 'horizontal');
    $('scheda').showModal();
    var voce = typeof idVoce === 'string' &&
      $('scheda-corpo').querySelector('details[data-id="' + idVoce + '"]');
    if (voce) {
      voce.riempi();
      voce.open = true;
      voce.parentNode.open = true;
      voce.querySelector('summary').focus();
      voce.scrollIntoView({ block: 'start' });
    } else {
      $('scheda-corpo').scrollTop = 0;
      $('segna-' + pagina).focus();
    }
    scrivi(CHIAVE_PAGINA, pagina);
    guardate();
  }

  // ---------- portare la partita altrove ----------

  // Il pacchetto contiene tutto ciò che l'interfaccia salva. Il testo da incollare
  // è lo stesso pacchetto, compresso se il browser sa farlo, fra due segni che
  // permettono di ritrovarlo dentro una mail e di accorgersi se è tagliato.
  var FORMATO = 1;
  var LIMITE = 2 * 1024 * 1024;       // quel che si accetta in entrata
  var LIMITE_APERTO = 4 * 1024 * 1024; // quel che può diventare dopo averlo aperto

  function pacchetto() {
    var inizio = leggi(CHIAVE_INIZIO);
    return {
      gioco: 'briganti',
      formato: FORMATO,
      titolo: (content.meta || {}).titolo || 'Briganti',
      salvata: new Date().toISOString(),
      partita: stato,
      inizio: valido(inizio) ? inizio : null,
      finiti: finiti.slice(),
      nomi: aperte.slice()
    };
  }

  function inBase64(byte) {
    var s = '';
    for (var i = 0; i < byte.length; i += 0x8000) s += String.fromCharCode.apply(null, byte.subarray(i, i + 0x8000));
    return btoa(s);
  }

  // Fa passare i byte in una (de)compressione, fermandosi se diventano troppi.
  function passa(byte, flusso) {
    var lettore = new Blob([byte]).stream().pipeThrough(flusso).getReader();
    var pezzi = [], totale = 0;
    function avanti() {
      return lettore.read().then(function (r) {
        if (r.done) return new Blob(pezzi).arrayBuffer().then(function (a) { return new Uint8Array(a); });
        totale += r.value.length;
        if (totale > LIMITE_APERTO) { lettore.cancel(); throw new Error('troppo grande'); }
        pezzi.push(r.value);
        return avanti();
      });
    }
    return avanti();
  }

  function inTesto(json) {
    var byte = new TextEncoder().encode(json);
    var semplice = function () { return 'BRIGANTI.' + FORMATO + '.' + inBase64(byte) + '.FINE'; };
    if (!window.CompressionStream) return Promise.resolve(semplice());
    try {
      return passa(byte, new CompressionStream('gzip')).then(function (z) {
        return 'BRIGANTI.' + FORMATO + 'z.' + inBase64(z) + '.FINE';
      }, semplice);
    } catch (e) {
      return Promise.resolve(semplice());
    }
  }

  // Un problema da dire al lettore, con le sue parole.
  function guaio(messaggio) {
    var e = new Error(messaggio);
    e.perLettore = true;
    return e;
  }

  var NON_PARTITA = 'Questa non sembra una partita di Briganti.';
  var ROVINATA = 'La partita è rovinata o incompleta: non si riesce a leggerla. Prova a copiarla di nuovo, tutta, o usa il file.';
  var ALTRA_VERSIONE = 'Questa partita viene da una versione diversa del gioco, e qui non si può riprendere.';

  // Dal testo di un file o di una casella al pacchetto. Il contenuto è un dato
  // qualunque: si legge solo con JSON.parse e si controlla voce per voce.
  function apriTesto(testo) {
    return new Promise(function (risolvi) {
      testo = String(testo).replace(/^\uFEFF/, '').trim();
      if (!testo) throw guaio('Non c’è niente da leggere: scegli un file o incolla il testo.');
      if (testo.length > LIMITE) throw guaio('È troppo grande per essere una partita.');
      if (testo.charAt(0) === '{') return risolvi(testo);
      var inizio = /BRIGANTI\.(\d{1,4})(z?)\./.exec(testo);
      if (!inizio) throw guaio(NON_PARTITA);
      if (Number(inizio[1]) !== FORMATO) throw guaio(ALTRA_VERSIONE);
      var resto = testo.slice(inizio.index + inizio[0].length);
      var fine = resto.indexOf('.FINE');
      if (fine < 0) throw guaio('Il testo è tagliato: manca la parte finale. Copialo di nuovo, tutto.');
      // Mail e chat vanno a capo e citano con «>»: non fanno parte del testo.
      var dati = resto.slice(0, fine).replace(/[\s>\u200B]+/g, '');
      var byte;
      try {
        byte = Uint8Array.from(atob(dati), function (c) { return c.charCodeAt(0); });
      } catch (e) { throw guaio(ROVINATA); }
      var chiaro = function (b) {
        try { return new TextDecoder('utf-8', { fatal: true }).decode(b); } catch (e) { throw guaio(ROVINATA); }
      };
      if (!inizio[2]) return risolvi(chiaro(byte));
      if (!window.DecompressionStream) throw guaio('Questo browser non riesce a leggere il testo. Usa il file.');
      risolvi(passa(byte, new DecompressionStream('gzip')).then(chiaro, function () { throw guaio(ROVINATA); }));
    }).then(function (json) {
      var p;
      try { p = JSON.parse(json); } catch (e) { throw guaio(ROVINATA); }
      return controlla(p);
    });
  }

  function mio(o, chiave) {
    return Object.prototype.hasOwnProperty.call(o, chiave);
  }

  function oggetto(x) {
    return !!x && typeof x === 'object' && !Array.isArray(x);
  }

  // Lo stato è buono se ha la forma di uno stato nuovo e il motore sa mostrarlo
  // e portarlo avanti. Niente viene scritto: agisci() lavora su una copia.
  function statoBuono(s) {
    if (!oggetto(s) || (s.v !== 1 && s.v !== 2)) return null;
    if (typeof s.nodo !== 'string' || !mio(content.nodi, s.nodo) || typeof s.fase !== 'string') return null;
    var modello = Engine.nuovaPartita(content);
    var storto = Object.keys(modello).some(function (k) {
      if (k === 'ultimo' || !mio(s, k)) return false;
      if (Array.isArray(modello[k])) {
        return !Array.isArray(s[k]) || !s[k].every(function (x) { return typeof x === 'string'; });
      }
      return oggetto(modello[k]) && !oggetto(s[k]);
    });
    if (storto || (s.ultimo != null && !oggetto(s.ultimo))) return null;
    try {
      var v = Engine.vista(content, s);
      if (!!v.fine !== (content.nodi[s.nodo].tipo === 'fine')) return null;
      if (v.opzioni) Engine.agisci(content, s, { tipo: 'scegli', id: v.opzioni[0].id });
      else if (v.continua) Engine.agisci(content, s, { tipo: 'continua' });
      else if (v.episodi) {
        var aperto = v.episodi.filter(function (e) { return e.stato === 'aperto'; })[0];
        Engine.agisci(content, s, aperto ? { tipo: 'episodio', id: aperto.id } : { tipo: 'esci' });
      } else if (!v.componi && !v.fine) return null;
      return v;
    } catch (e) {
      return null;
    }
  }

  function controlla(p) {
    if (!oggetto(p) || p.gioco !== 'briganti') throw guaio(NON_PARTITA);
    if (p.formato !== FORMATO) throw guaio(ALTRA_VERSIONE);
    if (!oggetto(p.partita) || typeof p.partita.nodo !== 'string') throw guaio(ROVINATA);
    if (p.partita.v !== 1 && p.partita.v !== 2) throw guaio(ALTRA_VERSIONE);
    if (!mio(content.nodi, p.partita.nodo)) {
      throw guaio('La scena in cui eri non c’è più in questa versione del gioco: la partita non si può riprendere.');
    }
    var vista = statoBuono(p.partita);
    if (!vista) throw guaio('Il gioco non riesce a riprendere da questa partita: è rovinata, o viene da una versione diversa.');
    var soli = function (lista, buono) {
      return (Array.isArray(lista) ? lista : []).filter(function (x, i, tutti) {
        return typeof x === 'string' && tutti.indexOf(x) === i && buono(x);
      });
    };
    var data = typeof p.salvata === 'string' ? new Date(p.salvata) : null;
    return {
      vista: vista,
      partita: p.partita,
      inizio: statoBuono(p.inizio) ? p.inizio : null,
      finiti: soli(p.finiti, function (id) { return capitoli().some(function (c) { return c.id === id; }); }),
      nomi: soli(p.nomi, function (id) { return mio(content.schede || {}, id); }),
      data: data && !isNaN(data) ? data : null
    };
  }

  function dove(v) {
    var c = v.capitolo, scena = v.titolo || v.luogo;
    return (c ? nomeCapitolo(c) + ', ' + c.titolo : 'una scena') + (scena ? ' — «' + scena + '»' : '');
  }

  function pannello(titolo, figli) {
    var d = $('partita');
    $('partita-titolo').textContent = titolo;
    var corpo = $('partita-corpo');
    corpo.textContent = '';
    aggiungi(corpo, figli);
    if (!d.open) d.showModal();
    d.scrollTop = 0;
  }

  function tasto(testo, id, fai, secondario) {
    var b = el('button', { type: 'button', classe: 'bottone' + (secondario ? ' secondario' : ''), id: id }, testo);
    b.addEventListener('click', fai);
    return b;
  }

  // La casella col testo e sotto, sempre visibile, quel che si può farne.
  function apriPorta() {
    if (!stato) return;
    var p = pacchetto();
    var json = JSON.stringify(p);
    // Si prepara tutto prima: copiare e condividere vogliono il gesto ancora «caldo».
    inTesto(json).then(function (testo) {
      var g = new Date();
      var giorno = g.getFullYear() + '-' + ('0' + (g.getMonth() + 1)).slice(-2) + '-' + ('0' + g.getDate()).slice(-2);
      var nome = 'briganti-partita-' + giorno;
      var esito = el('p', { classe: 'esito-partita', role: 'status' });
      var casella = el('textarea', { id: 'testo-partita', rows: 4, readonly: true, spellcheck: 'false',
        'aria-label': 'La partita, scritta' });
      casella.value = testo;
      casella.addEventListener('focus', function () { casella.select(); });
      var scegli = function () {
        casella.focus();
        casella.select();
        var fatto = false;
        try { fatto = document.execCommand('copy'); } catch (e) { /* si copia a mano */ }
        esito.textContent = fatto ? 'Copiato. Incollalo dove vuoi ritrovarlo.'
          : 'Il testo è selezionato qui sotto: copialo a mano.';
      };
      var scarica = tasto('Scarica il file', 'scarica-partita', function () {
        try {
          var url = URL.createObjectURL(new Blob([json], { type: 'application/json' }));
          var a = el('a', { href: url, download: nome + '.json' });
          $('partita').appendChild(a);
          a.click();
          a.remove();
          setTimeout(function () { URL.revokeObjectURL(url); }, 60000);
          esito.textContent = 'Il file si chiama ' + nome + '.json. Se non lo trovi, copia il testo.';
        } catch (e) {
          esito.textContent = 'Qui il file non si può scaricare: copia il testo.';
        }
      });
      var copia = tasto('Copia il testo', 'copia-partita', function () {
        if (!navigator.clipboard || !navigator.clipboard.writeText) return scegli();
        navigator.clipboard.writeText(testo).then(function () {
          esito.textContent = 'Copiato. Incollalo dove vuoi ritrovarlo.';
        }, scegli);
      });
      var condividi = null;
      try {
        var file = new File([testo], nome + '.txt', { type: 'text/plain' });
        if (navigator.share && navigator.canShare && navigator.canShare({ files: [file] })) {
          condividi = tasto('Condividi', 'condividi-partita', function () {
            navigator.share({ files: [file] }).catch(function (e) {
              if (e && e.name !== 'AbortError') esito.textContent = 'Non si riesce a condividere: scarica il file o copia il testo.';
            });
          });
        }
      } catch (e) { condividi = null; }
      pannello('Salva la partita', [
        el('p', null, 'Sei a: ' + dove(Engine.vista(content, p.partita)) + '.'),
        el('p', null, 'Tieni il file, oppure mandati il testo in una chat o in una mail. Sull’altro dispositivo apri il gioco e scegli «Carica una partita».'),
        el('div', { classe: 'azioni-partita' }, condividi, scarica, copia),
        esito,
        casella
      ]);
    });
  }

  function apriRiprendi() {
    var errore = el('p', { classe: 'errore-partita', role: 'alert', id: 'errore-partita' });
    var file = el('input', { type: 'file', id: 'file-partita', classe: 'solo-lettore', tabindex: '-1', 'aria-hidden': 'true', accept: '.json,.txt,application/json,text/plain' });
    var casella = el('textarea', { id: 'incolla-partita', rows: 4, spellcheck: 'false', autocomplete: 'off' });
    var prova = function (testo) {
      errore.textContent = '';
      apriTesto(testo).then(chiediRiprendi).catch(function (e) {
        if (!e.perLettore) console.warn(e);
        errore.textContent = (e.perLettore ? e.message : NON_PARTITA) + (stato ? ' La partita in corso è rimasta com’era.' : '');
      });
    };
    file.addEventListener('change', function () {
      var f = file.files[0];
      file.value = ''; // lo stesso file si può scegliere di nuovo
      if (!f) return;
      if (f.size > LIMITE) { errore.textContent = 'È troppo grande per essere una partita.'; return; }
      var lettore = new FileReader();
      lettore.onload = function () { prova(lettore.result); };
      lettore.onerror = function () { errore.textContent = 'Il file non si riesce a leggere.'; };
      lettore.readAsText(f);
    });
    pannello('Carica una partita', [
      el('p', null, 'Scegli il file che hai salvato, oppure incolla il testo. Prima di cambiare qualcosa vedrai che cosa stai per caricare.'),
      el('div', { classe: 'azioni-partita' }, tasto('Scegli il file', 'scegli-file', function () { file.click(); }), file),
      el('label', { 'for': 'incolla-partita' }, 'Oppure incolla qui il testo'),
      casella,
      el('div', { classe: 'azioni-partita' }, tasto('Leggi il testo', 'leggi-partita', function () { prova(casella.value); })),
      errore
    ]);
  }

  function chiediRiprendi(n) {
    if (!$('partita').open) return; // nel frattempo si è chiuso tutto
    var titoli = capitoli().filter(function (c) { return n.finiti.indexOf(c.id) >= 0; })
      .map(function (c) { return c.titolo; });
    var quando = n.data
      ? n.data.toLocaleDateString('it-IT', { day: 'numeric', month: 'long', year: 'numeric' }) + ', ' +
        n.data.toLocaleTimeString('it-IT', { hour: '2-digit', minute: '2-digit' })
      : 'non si sa quando';
    var no = tasto('Lascia stare', 'riprendi-no', function () { $('partita').close(); }, true);
    pannello('Riprendere questa partita?', [
      el('dl', null,
        el('dt', null, 'Eri a'), el('dd', null, dove(n.vista)),
        el('dt', null, 'Salvata'), el('dd', null, quando),
        el('dt', null, 'Capitoli finiti'), el('dd', null, titoli.length ? titoli.join(', ') : 'nessuno')),
      el('p', { classe: 'si-perde' }, stato
        ? 'Perderai la partita di questo browser: ' + dove(Engine.vista(content, stato)) + ', con i suoi capitoli finiti e i nomi nel taccuino.'
        : 'In questo browser non c’è ancora una partita: non perdi niente.'),
      el('div', { classe: 'azioni-partita' }, no,
        tasto('Riprendi questa', 'riprendi-si', function () { riprendi(n); }))
    ]);
    no.focus();
  }

  function riprendi(n) {
    $('partita').close();
    chiudiCartellino();
    stato = n.partita;
    finiti = n.finiti;
    aperte = n.nomi;
    vociNuove = {};
    contoNuovo = false;
    salva();
    if (n.inizio) scrivi(CHIAVE_INIZIO, n.inizio);
    else try { localStorage.removeItem(CHIAVE_INIZIO); } catch (e) { /* non c'è memoria */ }
    scrivi(CHIAVE_FINITI, finiti);
    salvaAperte();
    segnaNuove();
    disegna(true);
  }

  function sezionePartita() {
    var porta = stato ? tasto('Salva la partita', 'porta-via', apriPorta, true) : null;
    return el('section', { classe: 'la-tua-partita', 'aria-labelledby': 'la-tua-partita' },
      el('h2', { id: 'la-tua-partita' }, 'La tua partita'),
      el('p', null, stato ? 'È salvata solo in questo browser.' : 'Ne hai una salvata su file? Puoi caricarla qui.'),
      el('div', { classe: 'azioni-partita' }, porta, tasto('Carica una partita', 'riprendi-partita', apriRiprendi, true)));
  }

  function promemoria() {
    var b = el('button', { type: 'button', classe: 'collegamento', id: 'portala-via' }, 'Salvala su file');
    b.addEventListener('click', apriPorta);
    return el('p', { classe: 'promemoria' }, 'La partita è salvata solo in questo browser. ', b);
  }

  // ---------- stato ----------

  function salva() {
    scrivi(CHIAVE, stato);
  }

  // Un salvataggio che il motore non sa leggere (o di un altro contenuto) si ignora.
  function valido(s) {
    try {
      if (!s || typeof s !== 'object' || !content.nodi[s.nodo]) return false;
      var v = Engine.vista(content, s);
      return !!(v && (v.opzioni || v.continua || v.componi || v.episodi || v.fine));
    } catch (e) {
      return false;
    }
  }

  function segnaNuove() {
    var v = Engine.vista(content, stato);
    (v.sbloccate || []).forEach(function (a) { vociNuove[a.id] = true; });
  }

  function livelli() {
    return (Engine.vista(content, stato).scheda.qualita || []).map(function (q) { return q.livello; }).join();
  }

  function agisci(azione) {
    var prima = livelli();
    try {
      stato = Engine.agisci(content, stato, azione);
    } catch (e) {
      console.warn(e); // azione non più valida: si ridisegna quello che c'è
      disegna(true);
      return;
    }
    salva();
    segnaNuove();
    if (livelli() !== prima) contoNuovo = true;
    disegna(true);
  }

  // Apre una partita già pronta. «daCapo» azzera anche i nomi guardati.
  function comincia(nuovo, daCapo) {
    chiudiCartellino();
    if (daCapo) {
      aperte = [];
      salvaAperte();
    }
    stato = nuovo;
    vociNuove = {};
    contoNuovo = false;
    salva();
    scrivi(CHIAVE_INIZIO, stato);
    segnaNuove();
    disegna(true);
  }

  function chiediRicomincia() {
    chiedi('Ricominciare?', 'Il capitolo riparte da com’era quando ci sei entrato. Tutto il gioco riparte dal primo capitolo, e il vecchio dimentica tutto.', [
      { testo: 'Ricomincia il capitolo', fai: function () { comincia(inizioDelCapitolo(), false); } },
      { testo: 'Ricomincia tutto il gioco', fai: function () {
        finiti = [];
        scrivi(CHIAVE_FINITI, finiti);
        comincia(Engine.nuovaPartita(content), true);
      } }
    ]);
  }

  function avvia(dati) {
    var candidati = [dati, leggi(CHIAVE) || leggi(CHIAVE_V1)];
    for (var i = 0; i < candidati.length; i++) {
      if (!valido(candidati[i])) continue;
      stato = candidati[i];
      try {
        segnaNuove();
        disegna(false);
        return;
      } catch (e) {
        console.warn(e);
      }
    }
    stato = null;
    disegnaIndice(false);
  }

  function prepara() {
    if (!Engine || !content || !content.meta || !content.meta.inizio) {
      aggiungi($('scena'), el('p', null, 'Il gioco non si è caricato. Ricarica la pagina.'));
      return;
    }
    var meta = content.meta || {};
    $('titolo-gioco').textContent = meta.titolo || 'Briganti';

    var carta = $('cartellino');
    $('chiudi-cartellino').addEventListener('click', chiudiCartellino);
    // Il clic sul fondale arriva al dialogo stesso, fuori dal suo rettangolo.
    carta.addEventListener('click', function (e) {
      if (e.target !== carta) return;
      var r = carta.getBoundingClientRect();
      if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom) chiudiCartellino();
    });
    carta.addEventListener('close', function () {
      // Il taccuino, ridisegnato, ha un altro nodo per lo stesso nome.
      if (origine && !origine.isConnected && $('scheda').open) {
        origine = $('scheda-corpo').querySelector('.pagina:not([hidden]) .nome[data-scheda="' + origine.getAttribute('data-scheda') + '"]');
      }
      if (origine && origine.isConnected) origine.focus({ preventScroll: true });
      origine = null;
    });
    window.addEventListener('resize', sistemaCartellino);
    window.addEventListener('scroll', sistemaCartellino, { passive: true });

    $('apri-scheda').addEventListener('click', function () { apriScheda(); });
    $('chiudi-scheda').addEventListener('click', function () { $('scheda').close(); });
    $('scheda').addEventListener('click', function (e) { if (e.target === $('scheda') || e.target === $('segnaposti')) $('scheda').close(); });
    $('segnaposti').addEventListener('keydown', tastiSegnaposti);
    $('ricomincia').addEventListener('click', chiediRicomincia);
    $('chiudi-partita').addEventListener('click', function () { $('partita').close(); });
    $('apri-indice').addEventListener('click', function () { disegnaIndice(true); });

    var hot = window.claude && window.claude.hot;
    if (hot && hot.snapshot) hot.snapshot(function () { return stato; });
    if (hot && hot.ready) hot.ready(avvia);
    else avvia((hot && hot.data) || {});
  }

  prepara();
})();
