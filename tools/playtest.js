// Percorre col motore tutti gli stati raggiungibili, un capitolo alla volta, ciascuno dal
// suo inizio con lo stato vuoto, salvo le qualità, provate con più profili; poi gioca partite
// intere a caso, per provare ciò che un capitolo eredita dai precedenti.
// Uso: node tools/playtest.js [contenuto] [idCapitolo] [--max-stati=N]
//      (predefiniti: js/content.js, tutti i capitoli, 1500000)
'use strict';
const path = require('path');
const Engine = require('../js/engine.js');

const MAX_STATI = 1500000;  // per capitolo; oltre, la ricerca si ferma e il playtest fallisce
const MAX_ORDINI = 3000;    // oltre, i modi di un ordine_dato si provano a campione
const PARTITE = 300;        // partite intere a caso
const MAX_MOSSE = 3000;     // per partita
const QUALITA = ['paura', 'banda', 'testa', 'cuore', 'ombra'];
const NETTO = { min: -2, max: 3 }; // quanto una qualità può muoversi in un capitolo (ombra: mai sotto zero)
const MODALITA = ['opzioni', 'continua', 'componi', 'episodi', 'fine'];

// ---------------------------------------------------------------------- grafo

function successori(nodo) {
  return [nodo, ...(nodo.opzioni || []), ...(nodo.esiti || [])]
    .flatMap((voce) => [].concat(voce.prossimo || []))
    .map((ramo) => (typeof ramo === 'string' ? ramo : ramo.vai));
}

// I nodi raggiungibili da `inizio` compreso, condizioni ignorate; i `fine` chiudono.
// `fatti`: episodi già raccontati, in cui da una mappa non si rientra più.
function raggiungibili(content, inizio, fatti = []) {
  const trovati = new Set();
  const coda = [inizio];
  while (coda.length) {
    const id = coda.pop();
    const nodo = content.nodi[id];
    if (!nodo || trovati.has(id)) continue;
    trovati.add(id);
    if (nodo.tipo === 'fine') continue;
    coda.push(...successori(nodo));
    for (const e of nodo.episodi || []) if (!fatti.includes(e.id)) coda.push(e.vai);
  }
  return trovati;
}

// ------------------------------------------------------------- deduplicazione
//
// Due stati nello stesso nodo e fase sono equivalenti se danno lo stesso valore a ogni
// condizione elementare che si può ancora incontrare da lì alla fine del capitolo. Il
// resto (memorie, flag mai letti o già letti per l'ultima volta…) non cambia i percorsi.
// Finché si può tornare a una mappa conta anche quali suoi episodi sono fatti, come insieme:
// l'ordine in cui si sono raccontati no. Un episodio fatto non legge più niente.
// Una condizione che sceglie solo un paragrafo non cambia i percorsi e non conta, purché quel
// testo ne abbia almeno uno fisso: se no potrebbe restare vuoto, e allora conta.
//
// Di una qualità conta solo da che parte sta delle soglie che si possono ancora leggere. Il
// valore esatto serve soltanto se da qui all'ultima lettura di quella soglia i delta ancora
// raccoglibili bastano a scavalcarla: 0 contro «>= 6», con al massimo +3 davanti, è come 1.

const ELEMENTARI = ['flag', 'tratto', 'legame', 'fatto', 'detto', 'scelto', 'ordinato', 'episodio', 'assegna', 'modo'];

// Condizioni elementari lette da un nodo, e persone di cui il nodo cambia il legame.
function letture(nodo) {
  const atomi = new Map();
  const legamiMossi = new Set();
  const soglie = new Set(); // «qualità|taglio»: la condizione cambia fra taglio-1 e taglio
  const condizione = (c, soloTesto) => {
    if (!c || soloTesto) return;
    if (c.qualita) {
      const [q, op, n] = c.qualita;
      soglie.add(`${q}|${op === '>=' || op === '<' ? n : n + 1}`);
    }
    if (ELEMENTARI.some((k) => k in c)) atomi.set(JSON.stringify(c), c);
    if (c.non) condizione(c.non);
    (c.tutti || c.uno || []).forEach((d) => condizione(d));
  };
  const visita = (x, coperto) => {
    if (!x || typeof x !== 'object') return;
    if (!Array.isArray(x) && x.se) condizione(x.se, coperto && typeof x.testo === 'string');
    if (Array.isArray(x.effetti)) x.effetti.forEach((e) => { if (e.legame) legamiMossi.add(e.legame[0]); });
    // Un testo con almeno un paragrafo fisso non resta mai vuoto.
    const fisso = Array.isArray(x) && x.some((b) => typeof b === 'string');
    Object.values(x).forEach((y) => visita(y, fisso));
  };
  visita(nodo);
  return { atomi, legamiMossi, soglie };
}

function confronta(a, op, b) {
  return { '>=': a >= b, '<=': a <= b, '>': a > b, '<': a < b, '==': a === b }[op];
}

function valore(stato, c) {
  if (c.flag) return c.flag in stato.flags;
  if (c.tratto) return stato.tratti.includes(c.tratto);
  if (c.legame) return confronta(stato.legami[c.legame[0]], c.legame[1], c.legame[2]);
  if (c.fatto) return stato.fatti[c.fatto[0]] === c.fatto[1];
  if (c.detto) return stato.detti[c.detto[0]] === c.detto[1];
  if (c.scelto) return stato.scelte[c.scelto[0]] === c.scelto[1];
  if (c.ordinato) return stato.ordini[c.ordinato[0]]?.[c.ordinato[1]]?.compito === c.ordinato[2];
  if (c.episodio) return stato.episodi.includes(c.episodio);
  const campo = c.assegna ? 'compito' : 'modo';
  const ordine = stato.ordini[stato.nodo] || {};
  return Object.entries(c.assegna || c.modo).every(([p, atteso]) => ordine[p]?.[campo] === atteso);
}

// Per ogni soglia, quanto una qualità può ancora salire o scendere prima che la si legga per
// l'ultima volta. Sono limiti per eccesso (contano solo i delta del verso giusto, condizioni
// ignorate): al più si distinguono stati uguali, mai si confondono stati diversi.
function creaMargini(content, nodi, lette) {
  const verso = (effetti, q, segno) => (effetti || [])
    .reduce((tot, e) => tot + (e.qualita && e.qualita[0] === q ? Math.max(0, segno * e.qualita[1]) : 0), 0);
  const massimo = (voci, q, segno) => Math.max(0, ...(voci || []).map((v) => verso(v.effetti, q, segno)));
  // Ciò che un nodo può ancora dare in una certa fase, l'ingresso escluso.
  const resta = (nodo, fase, q, segno) => {
    const m = (voci) => massimo(voci, q, segno);
    if (fase === 'esito') return nodo.rapporto ? m(nodo.rapporto.risposte) : 0;
    if (fase === 'risposta') return 0;
    if (fase === 'rapporto') return m(nodo.rapporto.risposte);
    return m(nodo.opzioni) + m(nodo.esecuzioni) + m(nodo.rapporto && nodo.rapporto.risposte) + m(nodo.esiti);
  };

  // Per un insieme di episodi fatti: nodo → delta massimo raccoglibile da dopo le sue scelte.
  const calcola = (fatti, soglia, segno) => {
    const [q] = soglia.split('|');
    const legge = (id) => lette.get(id).soglie.has(soglia);
    const inizio = (id) => resta(content.nodi[id], null, q, segno);
    const ingresso = (id) => verso(content.nodi[id].effetti, q, segno);
    const memo = new Map();
    const aperti = new Set();
    let ciclo = false;
    // Il massimo di un episodio intero, dal primo nodo al ritorno alla mappa.
    const intero = (id, mappa, visti) => {
      if (id === mappa || !nodi.has(id)) return 0;
      if (visti.has(id)) return visti.get(id);
      visti.set(id, Infinity); // se ci si ripassa prima di aver finito è un ciclo
      const nodo = content.nodi[id];
      const poi = nodo.tipo === 'fine' ? [] : successori(nodo);
      const tot = ingresso(id) + inizio(id) + Math.max(0, ...poi.map((s) => intero(s, mappa, visti)));
      visti.set(id, tot);
      return tot;
    };
    const dopo = (id) => { // -Infinity: la soglia non si legge più
      if (!nodi.has(id)) return -Infinity;
      if (memo.has(id)) return memo.get(id);
      if (aperti.has(id)) { ciclo = true; return -Infinity; }
      aperti.add(id);
      const nodo = content.nodi[id];
      let tot = legge(id) ? 0 : -Infinity;
      if (nodo.tipo !== 'fine') {
        for (const s of successori(nodo)) {
          const giaVista = (content.nodi[s]?.episodi || []).some((e) => fatti.includes(e.id));
          if (nodi.has(s)) tot = Math.max(tot, (giaVista ? 0 : ingresso(s)) + inizio(s) + dopo(s));
        }
      }
      const mancano = (nodo.episodi || []).filter((e) => !fatti.includes(e.id));
      if (mancano.length) {
        const visti = new Map();
        const somma = mancano.reduce((t, e) => t + intero(e.vai, id, visti), 0);
        const dentro = mancano.some((e) => [...raggiungibili(content, e.vai, fatti)].some(legge));
        if (tot !== -Infinity || dentro) tot = somma + Math.max(tot, 0);
      }
      aperti.delete(id);
      memo.set(id, tot);
      return tot;
    };
    nodi.forEach(dopo);
    return (id) => (ciclo && memo.get(id) !== -Infinity ? Infinity : memo.get(id));
  };

  const soglie = [...new Set([...nodi].flatMap((id) => [...lette.get(id).soglie]))].sort();
  const tabelle = new Map();
  return (id, fase, fatti) => {
    const quali = fatti.join();
    if (!tabelle.has(quali)) {
      tabelle.set(quali, soglie.map((s) => ({ soglia: s, su: calcola(fatti, s, 1), giu: calcola(fatti, s, -1) })));
    }
    return tabelle.get(quali).filter((t) => t.su(id) !== -Infinity).map((t) => {
      const [q, taglio] = t.soglia.split('|');
      const nodo = content.nodi[id];
      return { q, taglio: Number(taglio),
        su: resta(nodo, fase, q, 1) + t.su(id), giu: resta(nodo, fase, q, -1) + t.giu(id) };
    });
  };
}

// Da che parte sta ogni qualità: sopra o sotto per sempre, oppure il valore se può ancora cambiare.
function classi(margini, qualita) {
  const incerte = new Set(margini.filter((m) => qualita[m.q] + m.su >= m.taglio && qualita[m.q] - m.giu < m.taglio).map((m) => m.q));
  return margini.map((m) => (incerte.has(m.q) ? m.q + qualita[m.q] : qualita[m.q] >= m.taglio ? 'a' : 'b')).join('');
}

// Per ogni nodo del capitolo, la funzione che riduce uno stato alla sua chiave.
function creaChiave(content, nodi) {
  const lette = new Map([...nodi].map((id) => [id, letture(content.nodi[id])]));
  // Mappa in cui sta ogni nodo d'episodio: lì l'avanzamento dipende dagli episodi fatti.
  const mappe = [...nodi].filter((id) => content.nodi[id].episodi);
  const dentro = new Map([...nodi].map((id) => [id, mappe.filter((m) => {
    const senzaRitorno = { nodi: { ...content.nodi, [m]: { tipo: 'fine' } } };
    return content.nodi[m].episodi.some((e) => raggiungibili(senzaRitorno, e.vai).has(id));
  })]));
  const vivi = new Map();
  const marginiDi = creaMargini(content, nodi, lette);
  const margini = new Map();
  const calcola = (id, fatti) => {
    const atomi = new Map();
    const mossi = new Set();
    const davanti = raggiungibili(content, id, fatti);
    for (const altro of davanti) {
      const l = lette.get(altro);
      l.legamiMossi.forEach((p) => mossi.add(p));
      for (const [k, c] of l.atomi) if (altro === id || !(c.assegna || c.modo)) atomi.set(k, c);
    }
    // Un legame che può ancora cambiare conta col suo valore, non solo coi confronti di adesso.
    const condizioni = [...atomi.values()];
    const eMosso = (c) => c.legame && mossi.has(c.legame[0]);
    return {
      episodi: new Set(mappe.filter((m) => davanti.has(m) || dentro.get(id).includes(m))
        .flatMap((m) => content.nodi[m].episodi.map((e) => e.id))),
      condizioni: condizioni.filter((c) => !eMosso(c)),
      legami: [...new Set(condizioni.filter(eMosso).map((c) => c.legame[0]))]
    };
  };
  return (stato) => {
    const fatti = [...stato.episodi].sort();
    const quale = [stato.nodo, ...fatti].join();
    if (!vivi.has(quale)) vivi.set(quale, calcola(stato.nodo, fatti));
    const v = vivi.get(quale);
    const punto = `${stato.fase}|${quale}`;
    if (!margini.has(punto)) margini.set(punto, marginiDi(stato.nodo, stato.fase, fatti));
    const u = stato.ultimo || {};
    return [stato.nodo, stato.fase, u.opzione ?? u.esito ?? '',
      v.condizioni.map((c) => (valore(stato, c) ? 1 : 0)).join(''),
      v.legami.map((p) => stato.legami[p]).join(','),
      classi(margini.get(punto), stato.qualita),
      fatti.filter((id) => v.episodi.has(id)).join(',')].join('|');
  };
}

// --------------------------------------------------------------------- azioni

function assegnazioniValide(componi) {
  const trovate = [];
  const prova = (indice, fin) => {
    if (indice === componi.persone.length) {
      const usati = Object.values(fin);
      if (componi.obbligatori.every((id) => usati.includes(id))) trovate.push(fin);
      return;
    }
    const persona = componi.persone[indice].id;
    for (const c of componi.compiti) {
      if (c.solo && !c.solo.includes(persona)) continue;
      if (c.unico && Object.values(fin).includes(c.id)) continue;
      prova(indice + 1, { ...fin, [persona]: c.id });
    }
  };
  prova(0, {});
  return trovate;
}

// Combinazioni di modi (null = nessun modo), una voce per persona.
function combinazioniModi(quante, modi, complete) {
  const scelte = [null, ...modi];
  if (complete) {
    let tutte = [[]];
    for (let i = 0; i < quante; i++) tutte = tutte.flatMap((t) => scelte.map((m) => [...t, m]));
    return tutte;
  }
  // Campione: lo stesso modo per tutti, e un solo modo a una sola persona.
  const campione = scelte.map((m) => Array(quante).fill(m));
  for (let i = 0; i < quante; i++) {
    for (const m of modi) campione.push(Array.from({ length: quante }, (_, j) => (j === i ? m : null)));
  }
  return campione;
}

function ordiniPossibili(componi) {
  const persone = componi.persone.map((p) => p.id);
  const modi = componi.modi.map((m) => m.id);
  const basi = assegnazioniValide(componi);
  const completo = basi.length * (modi.length + 1) ** persone.length <= MAX_ORDINI;
  const azioni = [];
  for (const base of basi) {
    for (const combinazione of combinazioniModi(persone.length, modi, completo)) {
      const assegnazioni = {};
      persone.forEach((p, i) => {
        assegnazioni[p] = { compito: base[p] };
        if (combinazione[i]) assegnazioni[p].modo = combinazione[i];
      });
      azioni.push({ tipo: 'ordina', assegnazioni });
    }
  }
  return { azioni, completo };
}

// Le mosse possibili da una vista. Gli ordini di un nodo sono sempre gli stessi: si contano una volta.
function creaMosse() {
  const ordini = new Map();
  return (v) => {
    if (v.continua) return { azioni: [{ tipo: 'continua' }], completo: true };
    if (v.opzioni) return { azioni: v.opzioni.map((o) => ({ tipo: 'scegli', id: o.id })), completo: true };
    if (v.episodi) {
      const azioni = v.episodi.filter((e) => e.stato === 'aperto').map((e) => ({ tipo: 'episodio', id: e.id }));
      if (v.puo_uscire) azioni.push({ tipo: 'esci' });
      return { azioni, completo: true };
    }
    if (v.componi) {
      if (!ordini.has(v.nodo)) ordini.set(v.nodo, ordiniPossibili(v.componi));
      return ordini.get(v.nodo);
    }
    return { azioni: [], completo: true };
  };
}

function descrivi(azione) {
  if (azione && azione.tipo === 'esci') return ' (uscendo)';
  return !azione || azione.tipo === 'continua' ? '' : ` (dopo ${azione.id || JSON.stringify(azione.assegnazioni)})`;
}

function segnaEpisodi(offerte, stato, v) {
  v.episodi.forEach((e) => { if (e.stato === 'aperto') offerte.add(`${stato.nodo}/mappa/${e.id}`); });
}

// Le schede dei nomi non toccano il gioco, ma la vista le ricopia ogni volta: qui rallentano e basta.
function senzaSchede(content) {
  return { ...content, schede: {} };
}

// -------------------------------------------------------------------- ricerca

// Con che qualità si può arrivare a un capitolo: niente, tutto alto, oppure solo l'ombra alta.
function profili(numero) {
  const alta = numero + 1;
  const tutte = (n) => Object.fromEntries(QUALITA.map((q) => [q, n]));
  return [
    { nome: 'da zero', qualita: tutte(0) },
    { nome: 'tutte alte', qualita: tutte(alta) },
    { nome: 'solo ombra alta', qualita: { ...tutte(0), ombra: alta } }
  ];
}

function esplora(content, idCapitolo = content.meta.capitoli[0].id, { maxStati = MAX_STATI } = {}) {
  content = senzaSchede(content);
  const capitolo = content.meta.capitoli.find((c) => c.id === idCapitolo);
  const previsti = raggiungibili(content, capitolo.inizio);
  const chiave = creaChiave(content, previsti);
  const mosse = creaMosse();
  const errori = new Map();       // messaggio → percorso d'esempio
  const avvisi = new Set();
  const nodi = new Set();
  const finali = new Set();
  const offerte = new Set();      // «nodo/fase/opzione» viste almeno una volta
  const daZero = { offerte: null, esiti: null }; // le stesse, col solo profilo da zero
  const nuovi = [];               // stati nuovi portati da ogni profilo
  const esiti = new Set();        // «nodo/indice» degli esiti di ordine_dato
  const ordiniVisti = new Set();  // «nodo/numero dell'ordine» di cui si è letta la vista
  const visti = new Map();        // chiave → indice in `stati`
  const stati = [];               // { nodo, fase, stato, da, azione, precedenti, passo }
  let transizioni = 0;
  let passi = null;               // lunghezza del capitolo secondo la vista

  const percorso = (indice) => {
    const tratti = [];
    for (let i = indice; i !== null && i !== undefined; i = stati[i].da) {
      tratti.unshift(stati[i].nodo + ':' + stati[i].fase + descrivi(stati[i].azione));
    }
    return tratti.join(' → ');
  };
  const segnala = (messaggio, indice) => {
    if (!errori.has(messaggio)) errori.set(messaggio, percorso(indice));
  };
  const accoda = (stato, da, azione) => {
    const k = chiave(stato);
    let n = visti.get(k);
    if (n === undefined) {
      n = stati.length;
      visti.set(k, n);
      stati.push({ nodo: stato.nodo, fase: stato.fase, stato, da, azione, precedenti: [], passo: null });
    }
    const { precedenti } = stati[n];
    if (da !== null && precedenti[precedenti.length - 1] !== da) precedenti.push(da);
  };

  const comincia = (qualita) => {
    try {
      const stato = Engine.nuovaPartita(content, { capitolo: idCapitolo });
      // Gli effetti del primo nodo si sommano a ciò che si eredita.
      QUALITA.forEach((q) => { stato.qualita[q] = Math.min(20, stato.qualita[q] + qualita[q]); });
      accoda(stato, null, null);
    } catch (e) {
      segnala('nuovaPartita: ' + e.message, null);
    }
  };

  const visita = (i) => {
    const { stato } = stati[i];
    stati[i].stato = null; // non serve più: libera memoria
    const dove = `[${stato.nodo}:${stato.fase}] `;
    const prima = JSON.stringify(stato);
    nodi.add(stato.nodo);

    let v;
    try {
      v = Engine.vista(content, stato);
    } catch (e) {
      segnala(dove + 'vista: ' + e.message, i);
      return;
    }

    const presenti = MODALITA.filter((m) => m in v);
    if (presenti.length !== 1) {
      segnala(dove + 'la vista deve avere una sola modalità, ha: ' + (presenti.join(', ') || 'nessuna'), i);
      return;
    }
    if (!Array.isArray(v.testo) || !v.scheda) segnala(dove + 'la vista non ha «testo» o «scheda»', i);
    if ((v.continua || v.fine) && !v.testo.length && !v.voci) avvisi.add(dove + 'schermata senza testo');
    if (v.capitolo?.id !== idCapitolo) segnala(dove + `il nodo risulta del capitolo «${v.capitolo?.id}»`, i);

    const punto = v.avanzamento;
    if (!punto) avvisi.add('avanzamento assente: il capitolo ha un ciclo o un nodo senza finale');
    else {
      passi = punto.passi;
      stati[i].passo = punto.passo;
      if (stati[i].da === null && punto.passo !== 1) segnala(dove + 'avanzamento: all\'inizio «passo» deve valere 1', i);
      if (v.fine && punto.passo !== punto.passi) segnala(dove + 'avanzamento: alla fine «passo» deve valere «passi»', i);
    }

    if (v.fine) finali.add(stato.nodo);
    if (v.opzioni) v.opzioni.forEach((o) => offerte.add(`${stato.nodo}/${stato.fase}/${o.id}`));
    if (v.episodi) segnaEpisodi(offerte, stato, v);
    if (v.tipo === 'ordine_dato' && stato.fase === 'esito') esiti.add(`${stato.nodo}/${stato.ultimo.esito}`);

    const { azioni, completo } = mosse(v);
    if (!completo) avvisi.add(dove + `troppi ordini possibili: tutti i compiti provati, modi a campione (${azioni.length} ordini)`);
    if (!v.fine && !azioni.length) segnala(dove + 'vicolo cieco: nessuna azione possibile', i);

    azioni.forEach((azione, numero) => {
      transizioni++;
      try {
        const nuovo = Engine.agisci(content, stato, azione);
        accoda(nuovo, i, azione);
        // Molti ordini portano allo stesso stato: le battute si controllano qui, una volta per ordine.
        const nome = `${stato.nodo}/${numero}`;
        if (azione.tipo === 'ordina' && !ordiniVisti.has(nome)) {
          ordiniVisti.add(nome);
          const detti = Engine.vista(content, nuovo).ordini_detti;
          if (detti.some((d) => d.includes('undefined'))) segnala(dove + 'battuta incompleta: ' + detti.join(' '), i);
        }
      } catch (e) {
        segnala(dove + 'agisci: ' + e.message, i);
      }
    });
    if (JSON.stringify(stato) !== prima) segnala(dove + 'il motore ha modificato lo stato in ingresso', i);
  };

  let i = 0;
  for (const profilo of profili(capitolo.numero)) {
    const prima = stati.length;
    comincia(profilo.qualita);
    while (i < stati.length && i < maxStati) visita(i++);
    nuovi.push(`${profilo.nome} ${stati.length - prima}`);
    if (!daZero.offerte) Object.assign(daZero, { offerte: new Set(offerte), esiti: new Set(esiti) });
  }

  // L'avanzamento non torna mai indietro, su nessuna mossa.
  stati.forEach((s, n) => {
    if (s.passo === null) return;
    for (const p of s.precedenti) {
      if (stati[p].passo > s.passo) segnala(`[${stati[p].nodo} → ${s.nodo}] l'avanzamento torna indietro`, n);
    }
  });

  const completa = i === stati.length;
  if (!completa) segnala(`ricerca interrotta a ${maxStati} stati: percorsi non tutti esplorati`, null);

  // A ritroso dai finali: chi resta fuori non può più arrivare alla fine.
  if (completa) {
    const salvi = new Set();
    const coda = [];
    stati.forEach((s, n) => { if (s.fase === 'fine') { salvi.add(n); coda.push(n); } });
    while (coda.length) {
      for (const p of stati[coda.pop()].precedenti) if (!salvi.has(p)) { salvi.add(p); coda.push(p); }
    }
    stati.forEach((s, n) => {
      if (!salvi.has(n)) segnala(`[${s.nodo}:${s.fase}] da qui non si arriva a nessun finale`, n);
    });
  }

  return { capitolo, previsti, errori, avvisi, nodi, finali, offerte, esiti, daZero, nuovi, stati: stati.length, transizioni, passi };
}

// ------------------------------------------------------------- partite intere

// Dal primo capitolo in avanti con `vai_capitolo`, scegliendo a caso (sempre lo stesso caso).
function partiteIntere(content, quante = PARTITE) {
  content = senzaSchede(content);
  const mosse = creaMosse();
  const errori = new Map();
  const arrivi = new Map();       // capitolo → quante partite ci sono entrate
  const netti = new Map();        // capitolo → { qualità: { min, max } }, quanto si è mossa dall'inizio alla fine
  const offerte = new Set();
  const esiti = new Set();
  let seme = 1861;
  const caso = (n) => { // mulberry32
    seme = (seme + 0x6D2B79F5) | 0;
    let t = Math.imul(seme ^ (seme >>> 15), 1 | seme);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return Math.floor((((t ^ (t >>> 14)) >>> 0) / 4294967296) * n);
  };

  for (let p = 0; p < quante; p++) {
    const tratti = [];
    try {
      let stato = Engine.nuovaPartita(content);
      let capitolo = null;
      let ereditate = stato.qualita;
      const chiudiConto = (finali) => {
        if (!netti.has(capitolo)) netti.set(capitolo, Object.fromEntries(QUALITA.map((q) => [q, { min: Infinity, max: -Infinity }])));
        for (const q of QUALITA) {
          const conto = netti.get(capitolo)[q];
          const netto = finali[q] - ereditate[q];
          conto.min = Math.min(conto.min, netto);
          conto.max = Math.max(conto.max, netto);
        }
        ereditate = finali;
      };
      for (let m = 0; ; m++) {
        if (m > MAX_MOSSE) throw new Error(`partita non finita dopo ${MAX_MOSSE} mosse`);
        tratti.push(stato.nodo + ':' + stato.fase);
        const v = Engine.vista(content, stato);
        if (v.capitolo.id !== capitolo) {
          capitolo = v.capitolo.id;
          arrivi.set(capitolo, (arrivi.get(capitolo) || 0) + 1);
        }
        if (v.opzioni) v.opzioni.forEach((o) => offerte.add(`${stato.nodo}/${stato.fase}/${o.id}`));
        if (v.episodi) segnaEpisodi(offerte, stato, v);
        if (v.ordini_detti) esiti.add(`${stato.nodo}/${stato.ultimo.esito}`);
        if (v.fine) chiudiConto(stato.qualita);
        if (v.fine && !v.prossimo_capitolo) break;
        const { azioni } = mosse(v);
        const azione = v.fine ? { tipo: 'vai_capitolo', id: v.prossimo_capitolo.id } : azioni[caso(azioni.length)];
        if (!azione) throw new Error('vicolo cieco: nessuna azione possibile');
        stato = Engine.agisci(content, stato, azione);
        if (v.fine && stato.nodo !== content.meta.capitoli.find((c) => c.id === azione.id).inizio) {
          throw new Error(`«${azione.id}» non comincia dal suo inizio`);
        }
      }
    } catch (e) {
      const messaggio = `[${tratti[tratti.length - 1]}] partita intera: ${e.message}`;
      if (!errori.has(messaggio)) errori.set(messaggio, '… ' + tratti.slice(-12).join(' → '));
    }
  }
  return { quante, errori, arrivi, netti, offerte, esiti };
}

// ------------------------------------------------------------------ riepilogo

const elenco = (lista) => (lista.length ? lista.join(', ') : 'nessuno');

const segno = (n) => (n > 0 ? '+' + n : String(n).replace('-', '−'));

function maiViste(content, r) {
  const opzioni = [];
  const esiti = [];
  for (const id of r.previsti) {
    const n = content.nodi[id];
    const gruppi = { scelta: n.opzioni, ordine: n.esecuzioni, rapporto: n.rapporto && n.rapporto.risposte, mappa: n.episodi };
    for (const [fase, lista] of Object.entries(gruppi)) {
      for (const o of lista || []) {
        const nome = `${id}/${fase}/${o.id}`;
        if (!r.offerte.has(nome)) opzioni.push(nome);
      }
    }
    (n.esiti || []).forEach((_, k) => { if (!r.esiti.has(`${id}/${k}`)) esiti.push(`${id}/${k}`); });
  }
  return { opzioni, esiti };
}

function stampaErrori(errori) {
  for (const [messaggio, dove] of [...errori].slice(0, 30)) {
    console.log('ERRORE: ' + messaggio + (dove ? '\n        percorso: ' + dove : ''));
  }
  if (errori.size > 30) console.log(`… e altri ${errori.size - 30} errori`);
}

function stampaCapitolo(content, r, intere) {
  const previsti = [...r.previsti];
  const finaliPrevisti = previsti.filter((id) => content.nodi[id].tipo === 'fine');
  const mai = maiViste(content, r);
  // Ciò che dallo stato vuoto non compare ma in una partita intera sì dipende dall'eredità.
  const dividi = (nomi, viste, tutte, daZero) => {
    const eredi = nomi.filter((n) => viste && viste.has(n));
    const alti = [...tutte].filter((n) => !daZero.has(n));
    return elenco(nomi.filter((n) => !eredi.includes(n))) + (eredi.length ? ` (solo ereditando: ${eredi.join(', ')})` : '')
      + (alti.length ? ` (solo con qualità ereditate: ${alti.join(', ')})` : '');
  };
  console.log(`\n== Capitolo ${r.capitolo.numero} (${r.capitolo.id}): ${r.capitolo.titolo}`);
  console.log(`Stati esplorati: ${r.stati} (${r.transizioni} mosse, ${r.secondi.toFixed(1)} s) — nuovi per profilo: ${r.nuovi.join(', ')}`);
  console.log(`Nodi raggiunti: ${r.nodi.size}/${previsti.length}`);
  console.log(`Nodi non raggiunti: ${elenco(previsti.filter((id) => !r.nodi.has(id)))}`);
  console.log(`Finali raggiunti: ${r.finali.size}/${finaliPrevisti.length} — ${elenco([...r.finali])}`);
  console.log(`Avanzamento: ${r.passi ? r.passi + ' passi' : 'assente'}`);
  console.log(`Opzioni ed episodi mai disponibili: ${dividi(mai.opzioni, intere && intere.offerte, r.offerte, r.daZero.offerte)}`);
  console.log(`Esiti d'ordine mai raggiunti (nodo/indice da 0): ${dividi(mai.esiti, intere && intere.esiti, r.esiti, r.daZero.esiti)}`);
  const mosse = intere && intere.netti.get(r.capitolo.id);
  if (mosse) {
    console.log('Qualità, netto nel capitolo (partite a caso): '
      + QUALITA.map((q) => `${q} ${segno(mosse[q].min)}…${segno(mosse[q].max)}`).join(', '));
    for (const q of QUALITA) {
      if (mosse[q].min < (q === 'ombra' ? 0 : NETTO.min) || mosse[q].max > NETTO.max) {
        console.log(`Avviso: «${q}» esce dalla misura del capitolo (fra ${segno(q === 'ombra' ? 0 : NETTO.min)} e ${segno(NETTO.max)})`);
      }
    }
  }
  for (const a of r.avvisi) console.log('Avviso: ' + a);
  stampaErrori(r.errori);
}

function leggiArgomenti(argomenti) {
  const liberi = [];
  let maxStati = MAX_STATI;
  for (const a of argomenti) {
    const m = /^--max-stati=(\d+)$/.exec(a);
    if (m && Number(m[1]) > 0) maxStati = Number(m[1]);
    else if (a.startsWith('--')) throw new Error(`Opzione non valida: ${a}`);
    else liberi.push(a);
  }
  return { file: path.resolve(liberi[0] || path.join(__dirname, '../js/content.js')), id: liberi[1], maxStati };
}

function principale() {
  let argomenti, content;
  try {
    argomenti = leggiArgomenti(process.argv.slice(2));
    content = require(argomenti.file);
  } catch (e) {
    console.error('Non riesco a cominciare: ' + e.message);
    return 2;
  }
  const { file, id, maxStati } = argomenti;
  const capitoli = content && content.nodi && content.persone && content.meta && content.meta.capitoli;
  if (!capitoli || !capitoli.length) {
    console.error(`${file} non esporta un contenuto valido (mancano nodi, persone o meta.capitoli).`);
    return 2;
  }
  if (id && !capitoli.some((c) => c.id === id)) {
    console.error(`Il capitolo «${id}» non c'è. Capitoli: ${capitoli.map((c) => c.id).join(', ')}`);
    return 2;
  }

  console.log('Contenuto: ' + file);
  let quantiErrori = 0;
  const intere = id ? null : partiteIntere(content);
  for (const c of capitoli) {
    if (id && c.id !== id) continue;
    const inizio = Date.now();
    const r = esplora(content, c.id, { maxStati });
    r.secondi = (Date.now() - inizio) / 1000;
    stampaCapitolo(content, r, intere);
    quantiErrori += r.errori.size;
  }
  if (intere) {
    console.log(`\n== Partite intere a caso: ${intere.quante}`);
    console.log('Capitoli attraversati: ' + [...intere.arrivi].map(([c, n]) => `${c} (${n})`).join(', '));
    const usati = new Set(capitoli.flatMap((c) => [...raggiungibili(content, c.inizio)]));
    console.log(`Nodi fuori da ogni capitolo: ${elenco(Object.keys(content.nodi).filter((n) => !usati.has(n)))}`);
    stampaErrori(intere.errori);
    quantiErrori += intere.errori.size;
  }
  console.log(quantiErrori ? `\nPlaytest FALLITO: ${quantiErrori} errori` : '\nPlaytest superato');
  return quantiErrori ? 1 : 0;
}

if (require.main === module) process.exitCode = principale();
module.exports = { esplora, partiteIntere };
