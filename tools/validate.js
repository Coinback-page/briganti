#!/usr/bin/env node
'use strict';
// Validatore statico dei contenuti di Briganti (vedi docs/SPEC.md, sezione «Contenuto»).
// Nessuna dipendenza, non usa il motore.
// Uso: node tools/validate.js [percorso]      (predefinito: js/content.js)
// Esce con 1 se ci sono errori, 0 altrimenti.

const fs = require('fs');
const path = require('path');

const TIPI = ['narrazione', 'scelta', 'ordine_ricevuto', 'ordine_dato', 'carte', 'mappa', 'fine'];
const ETICHETTE = ['documentato', 'controverso', 'inventato'];
const TONI = ['indulgente', 'accusatorio', 'neutro', 'popolare'];
const FATTI = ['obbedito', 'a_modo_tuo', 'disobbedito'];
const DETTI = ['verita', 'mezza', 'bugia'];
const OPERATORI = ['>=', '<=', '>', '<', '=='];
const CONDIZIONI = ['flag', 'tratto', 'legame', 'fatto', 'detto', 'scelto', 'assegna', 'modo', 'ordinato', 'episodio', 'qualita', 'non', 'tutti', 'uno'];
const QUALITA = ['paura', 'banda', 'testa', 'cuore', 'ombra'];
const OPERATORI_QUALITA = ['>=', '<=', '>', '<'];
const MAX_CASI = 200000; // combinazioni provate per nodo cercando un vicolo cieco
const EFFETTI = ['flag', 'togli_flag', 'tratto', 'legame', 'incontra', 'archivio', 'memoria', 'qualita'];
const ID_RE = /^[a-z0-9_]+$/;

const has = (o, k) => Object.prototype.hasOwnProperty.call(o, k);
const isObj = (x) => x !== null && typeof x === 'object' && !Array.isArray(x);
const elenco = (xs) => xs.join(', ');
const ROOT = path.join(__dirname, '..');
const ESTENSIONI_IMG = ['.svg', '.png', '.jpg', '.jpeg', '.webp'];
const CHIAVI_IMMAGINE = ['src', 'alt', 'didascalia', 'credito'];
const CHIAVI_EPISODIO = ['id', 'titolo', 'nota', 'vai', 'obbligato', 'dopo', 'se'];
const ORME = ['scalzo', 'scarpa', 'cavallo'];
const PREFISSO_CAP_RE = /^c\d+$/;
const pushMap = (m, k, v) => { if (!m.has(k)) m.set(k, []); m.get(k).push(v); };
// Il valore da cui una condizione su una qualità cambia: `>= 4` e `> 3` tagliano a 4,
// `<= 4` e `< 5` a 5. Due condizioni con lo stesso taglio dicono la stessa soglia.
const taglio = (op, n) => (op === '>=' || op === '<' ? n : n + 1);
const idsDi = (arr) => new Set((Array.isArray(arr) ? arr : []).filter(isObj).map((x) => x.id));

function controlla(c) {
  const errori = [];
  const avvisi = [];
  const err = (p, m) => { errori.push(`${p}: ${m}`); };

  const persone = isObj(c.persone) ? c.persone : {};
  const tratti = isObj(c.tratti) ? c.tratti : {};
  const archivio = isObj(c.archivio) ? c.archivio : {};
  const nodi = isObj(c.nodi) ? c.nodi : {};
  const P = new Set(Object.keys(persone));
  const T = new Set(Object.keys(tratti));
  const A = new Set(Object.keys(archivio));
  const N = new Set(Object.keys(nodi));

  const S = {
    flagCond: new Set(),
    flagSet: new Set(),
    trattiCond: new Set(),
    trattiSet: new Set(),
    sbloccate: new Set(),
    archivioEffetto: new Set(),
    immaginiUsate: new Set(),
    condRefs: [],
    qualita: [],       // condizioni su una qualità: { p, nodeId, archivio, op, n }
    letti: new Set(),  // «fatto|nodo|valore», «detto|…», «scelto|nodo|opzione», «ordinato|nodo»
    flagNodi: new Map(),
    archivioNodi: new Map(),
    fini: [],
    edges: {},
    cur: null,
  };
  // Episodi di tutte le mappe: id → nodo che li contiene (il primo, se l'id è ripetuto).
  const episodioDi = new Map();
  for (const [id, n] of Object.entries(nodi)) {
    if (!isObj(n) || n.tipo !== 'mappa' || !Array.isArray(n.episodi)) continue;
    n.episodi.forEach((e, i) => {
      if (!isObj(e) || typeof e.id !== 'string') return;
      if (episodioDi.has(e.id)) err(`nodi.${id}.episodi[${i}].id`, `episodio "${e.id}" già presente in "${episodioDi.get(e.id)}"`);
      else episodioDi.set(e.id, id);
    });
  }
  const perTipo = {};
  TIPI.forEach((t) => { perTipo[t] = 0; });

  const idOk = (p, id) => {
    if (!ID_RE.test(String(id))) { err(p, `id "${id}" non valido (solo minuscole, cifre e _)`); return false; }
    return true;
  };
  const enumOk = (p, v, lista) => {
    if (!lista.includes(v)) { err(p, `valore "${v}" non ammesso (ammessi: ${elenco(lista)})`); return false; }
    return true;
  };
  const lista = (p, x, min = 1) => {
    if (!Array.isArray(x) || x.length < min) {
      err(p, min > 1 ? `deve avere almeno ${min} voci` : 'deve essere una lista non vuota');
      return [];
    }
    return x;
  };
  const idUnico = (p, id, visti) => {
    if (typeof id !== 'string') { err(p, 'manca l\'id'); return; }
    idOk(p, id);
    if (visti.has(id)) err(p, `id "${id}" duplicato`);
    visti.add(id);
  };
  const etichettaOk = (p, x) => {
    if (typeof x.etichetta !== 'string') err(`${p}.etichetta`, 'manca o non è una stringa');
  };
  const nodoEsiste = (p, id) => {
    if (typeof id !== 'string' || !has(nodi, id)) { err(p, `nodo "${id}" inesistente`); return; }
    if (S.cur) {
      if (!S.edges[S.cur]) S.edges[S.cur] = new Set();
      S.edges[S.cur].add(id);
    }
  };
  // Come nodoEsiste, ma verifica anche il tipo del nodo (non crea archi).
  const nodoRef = (p, id, tipo) => {
    if (typeof id !== 'string' || !has(nodi, id)) { err(p, `nodo "${id}" inesistente`); return null; }
    const n = nodi[id];
    if (isObj(n) && n.tipo !== tipo) { err(p, `il nodo "${id}" è di tipo "${n.tipo}", serve "${tipo}"`); return null; }
    return isObj(n) ? n : null;
  };

  // Immagine: { src, alt, didascalia?, credito? }, facoltativa su nodi e voci d'archivio.
  const immagine = (p, x) => {
    if (!isObj(x)) { err(p, 'deve essere un oggetto {src, alt, didascalia?, credito?}'); return; }
    Object.keys(x).forEach((k) => {
      if (!CHIAVI_IMMAGINE.includes(k)) err(p, `chiave "${k}" non ammessa in immagine (ammesse: ${elenco(CHIAVI_IMMAGINE)})`);
    });
    if (typeof x.src !== 'string') {
      err(`${p}.src`, 'manca o non è una stringa');
    } else {
      const src = x.src;
      const ext = path.extname(src).toLowerCase();
      let ok = true;
      if (!src.startsWith('img/') || src.split('/').includes('..')) {
        err(`${p}.src`, `deve stare sotto "img/" senza ".." (trovato "${src}")`);
        ok = false;
      }
      if (!ESTENSIONI_IMG.includes(ext)) {
        err(`${p}.src`, `estensione "${ext}" non ammessa (ammesse: ${elenco(ESTENSIONI_IMG)})`);
        ok = false;
      }
      if (ok) {
        if (!fs.existsSync(path.join(ROOT, src))) err(`${p}.src`, `file inesistente: ${src}`);
        S.immaginiUsate.add(src);
      }
      if (src.startsWith('img/epoca/') && (typeof x.credito !== 'string' || x.credito.trim() === '')) {
        err(`${p}.credito`, 'obbligatorio per un\'immagine d\'epoca (img/epoca/…)');
      }
    }
    if (typeof x.alt !== 'string' || x.alt.trim() === '') err(`${p}.alt`, 'obbligatorio: testo non vuoto');
    if (x.didascalia !== undefined && typeof x.didascalia !== 'string') err(`${p}.didascalia`, 'deve essere una stringa');
    if (x.credito !== undefined && typeof x.credito !== 'string') err(`${p}.credito`, 'deve essere una stringa');
    if (typeof x.src === 'string' && x.src.startsWith('img/schede/') && !(typeof x.didascalia === 'string' && x.didascalia.trim() !== '')) {
      avvisi.push(`${p}: immagine sotto img/schede/ senza didascalia`);
    }
  };

  // Campi v1.4 su voci di opzioni, esecuzioni e risposte: storia (Etichetta), storia_nota (stringa).
  const storia = { documentato: 0, controverso: 0, inventato: 0, senza: 0 };
  const storiaGruppo = (p, voci) => {
    let totale = 0;
    let con = 0;
    (Array.isArray(voci) ? voci : []).forEach((v, i) => {
      if (!isObj(v)) return;
      const pv = `${p}[${i}]`;
      totale += 1;
      const haStoria = v.storia !== undefined;
      if (haStoria) {
        con += 1;
        if (enumOk(`${pv}.storia`, v.storia, ETICHETTE)) storia[v.storia] += 1;
      } else {
        storia.senza += 1;
      }
      if (v.storia_nota !== undefined) {
        if (typeof v.storia_nota !== 'string' || v.storia_nota.trim() === '') err(`${pv}.storia_nota`, 'deve essere una stringa non vuota');
        if (!haStoria) err(`${pv}.storia_nota`, 'c\'è "storia_nota" senza "storia"');
      }
    });
    if (con > 0 && con < totale) avvisi.push(`${p}: alcune voci hanno "storia" e altre no`);
  };

  // Condizione (Cond). ctx.ordine è il nodo ordine_dato se siamo in un suo esito.
  function cond(p, x, ctx) {
    if (!isObj(x)) { err(p, 'condizione non valida (serve un oggetto con una chiave)'); return; }
    const ks = Object.keys(x);
    if (ks.length !== 1) { err(p, `la condizione deve avere esattamente una chiave (trovate: ${ks.length ? elenco(ks) : 'nessuna'})`); return; }
    const k = ks[0];
    const v = x[k];
    const pk = `${p}.${k}`;
    if (!CONDIZIONI.includes(k)) { err(p, `chiave "${k}" non ammessa in una condizione (ammesse: ${elenco(CONDIZIONI)})`); return; }
    if (['flag', 'fatto', 'detto', 'scelto', 'ordinato'].includes(k)) {
      const ref = k === 'flag' ? v : (Array.isArray(v) ? v[0] : undefined);
      S.condRefs.push({ p: pk, kind: k, ref, where: ctx.where, nodeId: S.cur });
    }
    if (k === 'episodio') S.condRefs.push({ p: pk, kind: k, ref: episodioDi.get(v), where: ctx.where, nodeId: S.cur });
    if (['fatto', 'detto', 'scelto'].includes(k) && Array.isArray(v)) S.letti.add(`${k}|${v[0]}|${v[1]}`);
    if (k === 'ordinato' && Array.isArray(v)) S.letti.add(`ordinato|${v[0]}`);
    switch (k) {
      case 'qualita':
        if (!Array.isArray(v) || v.length !== 3) { err(pk, 'deve essere [qualità, operatore, numero]'); break; }
        if (!QUALITA.includes(v[0])) err(`${pk}[0]`, `qualità "${v[0]}" inesistente (ammesse: ${elenco(QUALITA)})`);
        enumOk(`${pk}[1]`, v[1], OPERATORI_QUALITA);
        if (!Number.isInteger(v[2])) err(`${pk}[2]`, 'deve essere un numero intero');
        else S.qualita.push({ p: pk, nodeId: S.cur, archivio: S.voce, op: v[1], n: v[2] });
        break;
      case 'episodio':
        if (!episodioDi.has(v)) err(pk, `episodio "${v}" inesistente`);
        break;
      case 'flag':
        if (typeof v !== 'string' || !ID_RE.test(v)) err(pk, `flag "${v}" non valido`);
        else S.flagCond.add(v);
        break;
      case 'tratto':
        if (!T.has(v)) err(pk, `tratto "${v}" inesistente`);
        else S.trattiCond.add(v);
        break;
      case 'legame':
        if (!Array.isArray(v) || v.length !== 3) { err(pk, 'deve essere [persona, operatore, numero]'); break; }
        if (!P.has(v[0])) err(`${pk}[0]`, `persona "${v[0]}" inesistente`);
        enumOk(`${pk}[1]`, v[1], OPERATORI);
        if (typeof v[2] !== 'number') err(`${pk}[2]`, 'deve essere un numero');
        break;
      case 'fatto':
      case 'detto': {
        const lista2 = k === 'fatto' ? FATTI : DETTI;
        if (!Array.isArray(v) || v.length !== 2) { err(pk, `deve essere [nodo, ${k === 'fatto' ? 'fatto' : 'detto'}]`); break; }
        nodoRef(`${pk}[0]`, v[0], 'ordine_ricevuto');
        enumOk(`${pk}[1]`, v[1], lista2);
        break;
      }
      case 'scelto': {
        if (!Array.isArray(v) || v.length !== 2) { err(pk, 'deve essere [nodo, opzione]'); break; }
        const n = nodoRef(`${pk}[0]`, v[0], 'scelta');
        if (n && !(Array.isArray(n.opzioni) && n.opzioni.some((o) => isObj(o) && o.id === v[1]))) {
          err(`${pk}[1]`, `opzione "${v[1]}" inesistente nel nodo "${v[0]}"`);
        }
        break;
      }
      case 'assegna':
      case 'modo': {
        if (!ctx.ordine) { err(pk, `"${k}" si usa solo negli esiti di un ordine_dato`); break; }
        if (!isObj(v)) { err(pk, 'deve essere {persona: id}'); break; }
        const persDell = new Set(ctx.ordine.persone || []);
        for (const per of Object.keys(v)) {
          const pp = `${pk}.${per}`;
          if (per !== 'io' && !P.has(per)) err(pp, `persona "${per}" inesistente`);
          else if (!persDell.has(per)) err(pp, `persona "${per}" non è tra le persone del nodo "${ctx.id}"`);
          if (k === 'assegna') {
            if (!idsDi(ctx.ordine.compiti).has(v[per])) err(pp, `compito "${v[per]}" inesistente nell'ordine`);
          } else if (!idsDi(ctx.ordine.modi).has(v[per])) {
            err(pp, `modo "${v[per]}" inesistente nell'ordine`);
          }
        }
        break;
      }
      case 'ordinato': {
        if (!Array.isArray(v) || v.length !== 3) { err(pk, 'deve essere [nodo, persona, compito]'); break; }
        const n = nodoRef(`${pk}[0]`, v[0], 'ordine_dato');
        if (v[1] !== 'io' && !P.has(v[1])) err(`${pk}[1]`, `persona "${v[1]}" inesistente`);
        if (n && !idsDi(n.compiti).has(v[2])) err(`${pk}[2]`, `compito "${v[2]}" inesistente nel nodo "${v[0]}"`);
        break;
      }
      case 'non':
        cond(pk, v, ctx);
        break;
      case 'tutti':
      case 'uno':
        if (!Array.isArray(v) || v.length === 0) { err(pk, 'deve essere una lista non vuota di condizioni'); break; }
        v.forEach((x2, i) => cond(`${pk}[${i}]`, x2, ctx));
        break;
      default:
        break;
    }
  }

  // Lista di effetti.
  function effetti(p, x) {
    if (x === undefined) return;
    if (!Array.isArray(x)) { err(p, 'deve essere una lista di effetti'); return; }
    x.forEach((e, i) => {
      const pi = `${p}[${i}]`;
      if (!isObj(e)) { err(pi, 'effetto non valido (serve un oggetto con una chiave)'); return; }
      const ks = Object.keys(e);
      if (ks.length !== 1) { err(pi, `l'effetto deve avere esattamente una chiave (trovate: ${ks.length ? elenco(ks) : 'nessuna'})`); return; }
      const k = ks[0];
      const v = e[k];
      const pk = `${pi}.${k}`;
      if (!EFFETTI.includes(k)) { err(pi, `chiave "${k}" sconosciuta negli effetti (ammesse: ${elenco(EFFETTI)})`); return; }
      switch (k) {
        case 'flag':
        case 'togli_flag':
          if (typeof v !== 'string' || !ID_RE.test(v)) err(pk, `flag "${v}" non valido`);
          else { S.flagSet.add(v); pushMap(S.flagNodi, v, S.cur); }
          break;
        case 'tratto':
          if (!T.has(v)) err(pk, `tratto "${v}" inesistente`);
          else S.trattiSet.add(v);
          break;
        case 'legame':
          if (!Array.isArray(v) || v.length !== 2) { err(pk, 'deve essere [persona, delta]'); break; }
          if (!P.has(v[0])) err(`${pk}[0]`, `persona "${v[0]}" inesistente`);
          if (typeof v[1] !== 'number') err(`${pk}[1]`, 'deve essere un numero');
          break;
        case 'qualita':
          if (!Array.isArray(v) || v.length !== 2) { err(pk, 'deve essere [qualità, delta]'); break; }
          if (!QUALITA.includes(v[0])) err(`${pk}[0]`, `qualità "${v[0]}" inesistente (ammesse: ${elenco(QUALITA)})`);
          if (!Number.isInteger(v[1]) || v[1] === 0) err(`${pk}[1]`, 'deve essere un numero intero diverso da zero');
          else if (Math.abs(v[1]) > 2) avvisi.push(`${pk}[1]: ${v[1]} è troppo: di solito 1, al massimo 2`);
          S.qualitaUsate = true;
          break;
        case 'incontra':
          if (!P.has(v)) err(pk, `persona "${v}" inesistente`);
          break;
        case 'archivio':
          if (!A.has(v)) err(pk, `voce d'archivio "${v}" inesistente`);
          else { S.archivioEffetto.add(v); pushMap(S.archivioNodi, v, S.cur); }
          break;
        case 'memoria':
          if (typeof v !== 'string') err(pk, 'deve essere una stringa');
          break;
        default:
          break;
      }
    });
  }

  // Testo: array di stringhe o di { se, testo }.
  function testo(p, x, ctx) {
    if (!Array.isArray(x)) { err(p, 'deve essere una lista di blocchi (stringhe o {se, testo})'); return; }
    x.forEach((b, i) => {
      const pi = `${p}[${i}]`;
      if (typeof b === 'string') return;
      if (!isObj(b)) { err(pi, 'blocco non valido (stringa o {se, testo})'); return; }
      if (typeof b.testo !== 'string') err(`${pi}.testo`, 'manca o non è una stringa');
      if (!has(b, 'se')) err(pi, 'blocco con "testo" ma senza "se"');
      else cond(`${pi}.se`, b.se, Object.assign({}, ctx, { where: 'testo' }));
      Object.keys(b).forEach((k) => {
        if (k !== 'se' && k !== 'testo') err(pi, `chiave "${k}" non ammessa in un blocco`);
      });
    });
  }

  // Prossimo: id di nodo, oppure lista di { se?, vai } con l'ultima senza se.
  function prossimo(p, x, ctx, obbligatorio) {
    if (x === undefined) {
      if (obbligatorio) err(p, 'manca (ogni nodo tranne "fine" ha un prossimo)');
      return;
    }
    if (typeof x === 'string') { nodoEsiste(p, x); return; }
    if (!Array.isArray(x) || x.length === 0) { err(p, 'deve essere un id di nodo o una lista non vuota di {se?, vai}'); return; }
    x.forEach((v, i) => {
      const pi = `${p}[${i}]`;
      const ultima = i === x.length - 1;
      if (!isObj(v)) { err(pi, 'voce non valida (serve {se?, vai})'); return; }
      if (typeof v.vai === 'string') nodoEsiste(`${pi}.vai`, v.vai);
      else err(`${pi}.vai`, 'manca il nodo di arrivo');
      if (ultima && has(v, 'se')) err(pi, 'l\'ultima voce non deve avere "se"');
      if (!ultima) {
        if (!has(v, 'se')) err(pi, 'voce non ultima senza "se"');
        else cond(`${pi}.se`, v.se, Object.assign({}, ctx, { where: 'prossimo' }));
      }
      Object.keys(v).forEach((k) => {
        if (k !== 'se' && k !== 'vai') err(pi, `chiave "${k}" non ammessa in un prossimo`);
      });
    });
  }

  // --- Vicoli ciechi dietro una qualità ---
  // Si provano tutte le combinazioni dei fatti letti da un gruppo di condizioni: è un difetto
  // se, a parità del resto, basta il valore di una qualità a togliere l'ultima strada.

  const contiene = (x, k) => isObj(x) && (has(x, k) || contiene(x.non, k)
    || [].concat(x.tutti || [], x.uno || []).some((y) => contiene(y, k)));

  // Le variabili lette da una condizione: nome → { valori, certa }. `certa`: ne vale sempre uno.
  function variabili(x, nodoId, vars) {
    if (!isObj(x)) return;
    const metti = (nome, valori, certa = false) => {
      if (!vars.has(nome)) vars.set(nome, { valori: new Set(), certa });
      valori.forEach((y) => vars.get(nome).valori.add(y));
    };
    const voci = (lista2, campo) => (Array.isArray(lista2) ? lista2 : []).filter(isObj).map((y) => y[campo]);
    ['flag', 'tratto', 'episodio'].forEach((k) => { if (has(x, k)) metti(`${k}:${x[k]}`, [true, false]); });
    if (has(x, 'legame')) metti(`legame:${x.legame[0]}`, [x.legame[2] - 1, x.legame[2], x.legame[2] + 1]);
    if (has(x, 'qualita')) {
      const t = taglio(x.qualita[1], x.qualita[2]);
      metti(`qualita:${x.qualita[0]}`, [t - 1, t].filter((y) => y >= 0 && y <= 20));
    }
    const passati = { fatto: ['esecuzioni', 'fatto'], detto: ['', 'detto'], scelto: ['opzioni', 'id'] };
    Object.entries(passati).forEach(([k, [dove, campo]]) => {
      if (!has(x, k)) return;
      const n = isObj(nodi[x[k][0]]) ? nodi[x[k][0]] : {};
      const valori = voci(k === 'detto' ? (n.rapporto || {}).risposte : n[dove], campo);
      const qui = k === 'fatto' && x[k][0] === nodoId;
      metti(`${k}:${x[k][0]}`, qui ? valori : [...valori, null], qui);
    });
    if (has(x, 'ordinato')) {
      const n = isObj(nodi[x.ordinato[0]]) ? nodi[x.ordinato[0]] : {};
      metti(`ordinato:${x.ordinato[0]}:${x.ordinato[1]}`, [...voci(n.compiti, 'id'), null]);
    }
    variabili(x.non, nodoId, vars);
    [].concat(x.tutti || [], x.uno || []).forEach((y) => variabili(y, nodoId, vars));
  }

  function veraCon(x, caso) {
    if (!x) return true;
    if (has(x, 'non')) return !veraCon(x.non, caso);
    if (has(x, 'tutti')) return x.tutti.every((y) => veraCon(y, caso));
    if (has(x, 'uno')) return x.uno.some((y) => veraCon(y, caso));
    const k = Object.keys(x)[0];
    const v = x[k];
    if (k === 'legame' || k === 'qualita') {
      const a = caso.get(`${k}:${v[0]}`);
      return { '>=': a >= v[2], '<=': a <= v[2], '>': a > v[2], '<': a < v[2], '==': a === v[2] }[v[1]];
    }
    if (k === 'ordinato') return caso.get(`ordinato:${v[0]}:${v[1]}`) === v[2];
    if (Array.isArray(v)) return caso.get(`${k}:${v[0]}`) === v[1];
    return caso.get(`${k}:${v}`);
  }

  // Cerca un caso in cui `buono` è falso ma, cambiando solo le qualità, sarebbe vero.
  // Restituisce null, 'troppi', oppure le qualità del caso trovato.
  function bloccoDaQualita(ses, nodoId, buono) {
    const vars = new Map();
    ses.forEach((x) => variabili(x, nodoId, vars));
    const nomi = [...vars.keys()];
    if ([...vars.values()].reduce((tot, v) => tot * v.valori.size, 1) > MAX_CASI) return 'troppi';
    const combina = (chiavi) => chiavi.reduce((casi, nome) => casi.flatMap((caso) =>
      [...vars.get(nome).valori].map((v) => [...caso, [nome, v]])), [[]]);
    const eQualita = (nome) => nome.startsWith('qualita:');
    const diQualita = combina(nomi.filter(eQualita));
    for (const resto of combina(nomi.filter((nome) => !eQualita(nome)))) {
      const prove = diQualita.map((q) => buono(new Map([...resto, ...q])));
      if (prove.includes(true) && prove.includes(false)) {
        return diQualita[prove.indexOf(false)].map(([nome, v]) => `${nome.slice(8)} ${v}`).join(', ');
      }
    }
    return null;
  }

  // Le voci fra cui si deve scegliere (opzioni, esecuzioni, risposte): ne resta sempre una?
  function uscite(p, voci, nodoId) {
    const ses = (Array.isArray(voci) ? voci : []).filter(isObj).map((v) => v.se);
    if (!ses.some((x) => contiene(x, 'qualita')) || ses.includes(undefined)) return;
    const caso = bloccoDaQualita(ses, nodoId, (c1) => ses.some((x) => veraCon(x, c1)));
    if (!caso) return;
    if (caso === 'troppi') { avvisi.push(`${p}: troppe condizioni per sapere se resta sempre una scelta: mettine una senza "se"`); return; }
    // Le voci senza qualità coprono forse gli altri casi (due flag di cui uno c'è sempre…):
    // da qui non si vede, lo dice il playtest.
    const vars = new Map();
    ses.forEach((x) => variabili(x, nodoId, vars));
    const incerta = ses.some((x) => !contiene(x, 'qualita'))
      && [...vars].some(([nome, v]) => !nome.startsWith('qualita:') && !v.certa);
    if (incerta) avvisi.push(`${p}: forse senza uscita (con ${caso}): serve una voce che non dipenda da una qualità; controlla col playtest`);
    else err(p, `con ${caso} non resta niente da scegliere: serve un'alternativa che non dipenda da una qualità`);
  }

  // Un episodio obbligato non può sparire per una qualità, se non lo sostituisce un altro obbligato.
  function obbligatiDaQualita(id, n) {
    const obbligati = (Array.isArray(n.episodi) ? n.episodi : []).filter((e) => isObj(e) && e.obbligato);
    const legati = obbligati.filter((e) => contiene(e.se, 'qualita'));
    const lette = (e) => {
      const vars = new Map();
      variabili(e.se, id, vars);
      return [...vars.keys()].filter((nome) => nome.startsWith('qualita:'));
    };
    legati.forEach((e) => {
      const gruppo = legati.filter((x) => lette(x).some((nome) => lette(e).includes(nome))); // e compreso
      const caso = bloccoDaQualita(gruppo.map((x) => x.se), id, (c1) => gruppo.some((x) => veraCon(x.se, c1)));
      if (!caso) return;
      const p = `nodi.${id}.episodi.${e.id}`;
      if (caso === 'troppi') avvisi.push(`${p}: obbligato con troppe condizioni per controllarlo: semplifica la "se"`);
      else err(p, `obbligato, ma con ${caso} non c'è: un episodio obbligato non sta dietro una qualità senza alternativa`);
    });
  }

  // Ciò che un'opzione cambia davvero: un flag che nessuno rilegge non conta.
  const cambiaQualcosa = (v) => v.prossimo !== undefined || (Array.isArray(v.effetti) ? v.effetti : [])
    .some((e) => isObj(e) && (!has(e, 'flag') || S.flagCond.has(e.flag)));

  function scelteVuote(id, n) {
    const p = `nodi.${id}`;
    const giro = (dove, voci, chiave) => (Array.isArray(voci) ? voci : []).forEach((v, i) => {
      if (!isObj(v) || S.letti.has(chiave(v)) || cambiaQualcosa(v)) return;
      avvisi.push(`${dove}[${i}]${v.id ? ` ("${v.id}")` : ''}: scelta che non cambia niente: nessun effetto, e nessuna condizione la rilegge`);
    });
    if (n.tipo === 'scelta') giro(`${p}.opzioni`, n.opzioni, (v) => `scelto|${id}|${v.id}`);
    if (n.tipo === 'ordine_ricevuto') {
      giro(`${p}.esecuzioni`, n.esecuzioni, (v) => `fatto|${id}|${v.fatto}`);
      if (isObj(n.rapporto)) giro(`${p}.rapporto.risposte`, n.rapporto.risposte, (v) => `detto|${id}|${v.detto}`);
    }
    if (n.tipo === 'ordine_dato') giro(`${p}.esiti`, n.esiti, () => `ordinato|${id}`);
  }

  function nodo(id, n) {
    const p = `nodi.${id}`;
    idOk(p, id);
    if (!isObj(n)) { err(p, 'non è un oggetto'); return; }
    S.cur = id;
    if (!TIPI.includes(n.tipo)) { err(`${p}.tipo`, `tipo "${n.tipo}" non ammesso (ammessi: ${elenco(TIPI)})`); return; }
    perTipo[n.tipo] += 1;
    if (n.capitolo_successivo !== undefined && n.tipo !== 'fine') err(`${p}.capitolo_successivo`, 'ammesso solo nei nodi fine');
    effetti(`${p}.effetti`, n.effetti);
    if (n.immagine !== undefined) immagine(`${p}.immagine`, n.immagine);
    const ctx0 = { ordine: null };
    const pt = `${p}.testo`;

    switch (n.tipo) {
      case 'narrazione':
        testo(pt, n.testo, ctx0);
        prossimo(`${p}.prossimo`, n.prossimo, ctx0, true);
        break;

      case 'fine':
        testo(pt, n.testo, ctx0);
        if (n.capitolo_successivo !== undefined && (typeof n.capitolo_successivo !== 'string' || !PREFISSO_CAP_RE.test(n.capitolo_successivo))) {
          err(`${p}.capitolo_successivo`, `id di capitolo "${n.capitolo_successivo}" non valido (formato cN, es. c2)`);
        }
        S.fini.push({ id, cs: n.capitolo_successivo });
        break;

      case 'scelta': {
        testo(pt, n.testo, ctx0);
        const visti = new Set();
        lista(`${p}.opzioni`, n.opzioni).forEach((o, i) => {
          const po = `${p}.opzioni[${i}]`;
          if (!isObj(o)) { err(po, 'opzione non valida'); return; }
          idUnico(`${po}.id`, o.id, visti);
          etichettaOk(po, o);
          if (has(o, 'se')) cond(`${po}.se`, o.se, ctx0);
          if (o.testo !== undefined) testo(`${po}.testo`, o.testo, ctx0);
          effetti(`${po}.effetti`, o.effetti);
          prossimo(`${po}.prossimo`, o.prossimo, ctx0, false);
        });
        storiaGruppo(`${p}.opzioni`, n.opzioni);
        prossimo(`${p}.prossimo`, n.prossimo, ctx0, true);
        break;
      }

      case 'ordine_ricevuto': {
        if (!P.has(n.da)) err(`${p}.da`, `persona "${n.da}" inesistente`);
        if (typeof n.ordine !== 'string') err(`${p}.ordine`, 'manca o non è una stringa');
        testo(pt, n.testo, ctx0);
        const visti = new Set();
        lista(`${p}.esecuzioni`, n.esecuzioni).forEach((e, i) => {
          const pe = `${p}.esecuzioni[${i}]`;
          if (!isObj(e)) { err(pe, 'esecuzione non valida'); return; }
          idUnico(`${pe}.id`, e.id, visti);
          enumOk(`${pe}.fatto`, e.fatto, FATTI);
          etichettaOk(pe, e);
          if (has(e, 'se')) cond(`${pe}.se`, e.se, ctx0);
          testo(`${pe}.testo`, e.testo, ctx0);
          effetti(`${pe}.effetti`, e.effetti);
        });
        storiaGruppo(`${p}.esecuzioni`, n.esecuzioni);
        if (n.rapporto !== undefined) {
          const r = n.rapporto;
          const pr = `${p}.rapporto`;
          if (!isObj(r)) {
            err(pr, 'non è un oggetto');
          } else {
            if (typeof r.domanda !== 'string') err(`${pr}.domanda`, 'manca o non è una stringa');
            const vr = new Set();
            lista(`${pr}.risposte`, r.risposte).forEach((x, i) => {
              const px = `${pr}.risposte[${i}]`;
              if (!isObj(x)) { err(px, 'risposta non valida'); return; }
              idUnico(`${px}.id`, x.id, vr);
              enumOk(`${px}.detto`, x.detto, DETTI);
              etichettaOk(px, x);
              if (has(x, 'se')) cond(`${px}.se`, x.se, ctx0);
              testo(`${px}.testo`, x.testo, ctx0);
              effetti(`${px}.effetti`, x.effetti);
            });
            storiaGruppo(`${pr}.risposte`, r.risposte);
          }
        }
        prossimo(`${p}.prossimo`, n.prossimo, ctx0, true);
        break;
      }

      case 'ordine_dato': {
        testo(pt, n.testo, ctx0);
        const ctxO = { ordine: n, id };
        const persone2 = Array.isArray(n.persone) ? n.persone : [];
        if (persone2.length === 0) err(`${p}.persone`, 'deve essere una lista non vuota');
        const vistePers = new Set();
        persone2.forEach((x, i) => {
          const px = `${p}.persone[${i}]`;
          if (x !== 'io' && !P.has(x)) err(px, `persona "${x}" inesistente`);
          if (vistePers.has(x)) err(px, `persona "${x}" ripetuta`);
          vistePers.add(x);
        });
        // Un compito è possibile per x se solo è assente o contiene x.
        const puo = (c, x) => !Array.isArray(c.solo) || c.solo.includes(x);

        const visti = new Set();
        const compiti = [];
        lista(`${p}.compiti`, n.compiti).forEach((c, i) => {
          const pc = `${p}.compiti[${i}]`;
          if (!isObj(c)) { err(pc, 'compito non valido'); return; }
          idUnico(`${pc}.id`, c.id, visti);
          etichettaOk(pc, c);
          if (typeof c.frase !== 'string') err(`${pc}.frase`, 'manca o non è una stringa');
          if (c.solo !== undefined) {
            if (!Array.isArray(c.solo)) err(`${pc}.solo`, 'deve essere una lista di persone');
            else c.solo.forEach((x, j) => {
              if (x !== 'io' && !P.has(x)) err(`${pc}.solo[${j}]`, `persona "${x}" inesistente`);
            });
          }
          if (vistePers.has('io') && puo(c, 'io') && typeof c.frase_io !== 'string') {
            err(`${pc}.frase_io`, 'manca: il compito può toccare a io');
          }
          if (c.unico !== undefined && typeof c.unico !== 'boolean') err(`${pc}.unico`, 'deve essere true o false');
          compiti.push(c);
        });
        if (n.modi !== undefined) {
          const vm = new Set();
          if (!Array.isArray(n.modi)) err(`${p}.modi`, 'deve essere una lista');
          else n.modi.forEach((m, i) => {
            const pm = `${p}.modi[${i}]`;
            if (!isObj(m)) { err(pm, 'modo non valido'); return; }
            idUnico(`${pm}.id`, m.id, vm);
            etichettaOk(pm, m);
            if (typeof m.frase !== 'string') err(`${pm}.frase`, 'manca o non è una stringa');
          });
        }
        if (n.obbligatori !== undefined) {
          if (!Array.isArray(n.obbligatori)) {
            err(`${p}.obbligatori`, 'deve essere una lista di compiti');
          } else {
            n.obbligatori.forEach((c, i) => {
              if (!visti.has(c)) err(`${p}.obbligatori[${i}]`, `compito "${c}" inesistente`);
            });
            if (n.obbligatori.length > persone2.length) err(`${p}.obbligatori`, 'ci sono più compiti obbligatori che persone');
          }
        }
        // Ogni persona deve poter ricevere almeno un compito.
        persone2.forEach((x) => {
          if (!compiti.some((c) => puo(c, x))) err(`${p}.persone`, `nessun compito possibile per "${x}"`);
        });
        if (n.repliche !== undefined) {
          if (!isObj(n.repliche)) {
            err(`${p}.repliche`, 'deve essere un oggetto {persona: {compito: testo}}');
          } else {
            Object.keys(n.repliche).forEach((per) => {
              const pp = `${p}.repliche.${per}`;
              if (!vistePers.has(per) || per === 'io') err(pp, `persona "${per}" non riceve ordini in questo nodo`);
              const rr = n.repliche[per];
              if (!isObj(rr)) { err(pp, 'deve essere un oggetto {compito: testo}'); return; }
              Object.keys(rr).forEach((cid) => {
                if (!visti.has(cid)) err(`${pp}.${cid}`, `compito "${cid}" inesistente`);
                if (typeof rr[cid] !== 'string') err(`${pp}.${cid}`, 'deve essere una stringa');
              });
            });
          }
        }
        const esiti = lista(`${p}.esiti`, n.esiti);
        esiti.forEach((e, i) => {
          const pe = `${p}.esiti[${i}]`;
          if (!isObj(e)) { err(pe, 'esito non valido'); return; }
          const ultimo = i === esiti.length - 1;
          if (ultimo && has(e, 'se')) err(`${pe}.se`, 'l\'ultimo esito non deve avere "se"');
          if (!ultimo && !has(e, 'se')) err(pe, 'esito senza "se" prima dell\'ultimo');
          if (has(e, 'se')) cond(`${pe}.se`, e.se, ctxO);
          testo(`${pe}.testo`, e.testo, ctxO);
          effetti(`${pe}.effetti`, e.effetti);
          prossimo(`${pe}.prossimo`, e.prossimo, ctxO, false);
        });
        prossimo(`${p}.prossimo`, n.prossimo, ctx0, true);
        break;
      }

      case 'carte': {
        if (typeof n.titolo !== 'string') err(`${p}.titolo`, 'manca o non è una stringa');
        if (n.intro !== undefined) testo(`${p}.intro`, n.intro, ctx0);
        lista(`${p}.voci`, n.voci, 2).forEach((v, i) => {
          const pv = `${p}.voci[${i}]`;
          if (!isObj(v)) { err(pv, 'voce non valida'); return; }
          if (typeof v.chi !== 'string') err(`${pv}.chi`, 'manca o non è una stringa');
          if (v.fonte !== undefined && typeof v.fonte !== 'string') err(`${pv}.fonte`, 'deve essere una stringa');
          enumOk(`${pv}.tono`, v.tono, TONI);
          enumOk(`${pv}.etichetta`, v.etichetta, ETICHETTE);
          testo(`${pv}.testo`, v.testo, ctx0);
        });
        if (n.sblocca !== undefined) {
          if (!Array.isArray(n.sblocca)) {
            err(`${p}.sblocca`, 'deve essere una lista di voci d\'archivio');
          } else {
            n.sblocca.forEach((a, i) => {
              if (!A.has(a)) err(`${p}.sblocca[${i}]`, `voce d'archivio "${a}" inesistente`);
              else { S.sbloccate.add(a); pushMap(S.archivioNodi, a, S.cur); }
            });
          }
        }
        prossimo(`${p}.prossimo`, n.prossimo, ctx0, true);
        break;
      }

      case 'mappa': {
        testo(pt, n.testo, ctx0);
        if (typeof n.esci !== 'string' || n.esci.trim() === '') err(`${p}.esci`, 'manca il testo del bottone di uscita');
        const qui = idsDi(n.episodi);
        lista(`${p}.episodi`, n.episodi).forEach((e, i) => {
          const pe = `${p}.episodi[${i}]`;
          if (!isObj(e)) { err(pe, 'episodio non valido'); return; }
          Object.keys(e).forEach((k) => {
            if (!CHIAVI_EPISODIO.includes(k)) err(pe, `chiave "${k}" non ammessa in un episodio (ammesse: ${elenco(CHIAVI_EPISODIO)})`);
          });
          if (typeof e.id !== 'string') err(`${pe}.id`, 'manca l\'id');
          else idOk(`${pe}.id`, e.id);
          if (typeof e.titolo !== 'string' || e.titolo.trim() === '') err(`${pe}.titolo`, 'manca o non è una stringa non vuota');
          if (e.nota !== undefined && typeof e.nota !== 'string') err(`${pe}.nota`, 'deve essere una stringa');
          if (e.obbligato !== undefined && typeof e.obbligato !== 'boolean') err(`${pe}.obbligato`, 'deve essere true o false');
          nodoEsiste(`${pe}.vai`, e.vai);
          if (e.dopo !== undefined) {
            if (!Array.isArray(e.dopo)) err(`${pe}.dopo`, 'deve essere una lista di episodi');
            else e.dopo.forEach((d, j) => {
              if (!qui.has(d)) err(`${pe}.dopo[${j}]`, `episodio "${d}" inesistente in questa mappa`);
            });
          }
          // Se la condizione è falsa l'episodio manca e basta: non serve un'alternativa.
          if (has(e, 'se')) cond(`${pe}.se`, e.se, Object.assign({}, ctx0, { where: 'episodio' }));
        });
        prossimo(`${p}.prossimo`, n.prossimo, ctx0, true);
        break;
      }

      default:
        break;
    }
  }

  // Gli episodi di una mappa, quando tutti gli archi sono noti: `dopo` senza cicli, e ogni
  // strada che parte da un episodio torna alla mappa o arriva a un `fine`.
  function controllaMappa(id, n) {
    const eps = (Array.isArray(n.episodi) ? n.episodi : []).filter((e) => isObj(e) && typeof e.id === 'string');
    const perId = new Map(eps.map((e) => [e.id, e]));
    const padri = (e) => (Array.isArray(e.dopo) ? e.dopo : []).map((d) => perId.get(d)).filter(Boolean);
    const prima = (e) => { // tutto ciò che va raccontato prima di e
      const trovati = new Set();
      const coda = padri(e);
      while (coda.length) {
        const x = coda.pop();
        if (!trovati.has(x)) { trovati.add(x); coda.push(...padri(x)); }
      }
      return trovati;
    };
    const tornano = new Set();
    eps.forEach((e) => {
      const p = `nodi.${id}.episodi.${e.id}`;
      if (!N.has(e.vai)) return;
      if (e.vai === id) { err(`${p}.vai`, 'porta alla mappa stessa: manca il racconto'); return; }
      const visti = new Set();
      const aperti = new Set();
      const cicli = new Set();
      const arriva = new Map(); // nodo → arriva a una fine o alla mappa
      const visita = (x) => {
        if (x === id) { tornano.add(e); return true; }
        if (aperti.has(x)) { cicli.add(x); return false; }
        if (visti.has(x)) return arriva.get(x);
        visti.add(x);
        const nodoX = nodi[x];
        if (!isObj(nodoX) || nodoX.tipo === 'fine') { arriva.set(x, true); return true; }
        if (nodoX.tipo === 'mappa') err(p, `passa per un'altra mappa ("${x}"): le mappe non si annidano`);
        aperti.add(x);
        let buono = false;
        for (const y of (nodoX.tipo === 'mappa' ? [] : S.edges[x] || [])) buono = visita(y) || buono;
        aperti.delete(x);
        arriva.set(x, buono);
        return buono;
      };
      visita(e.vai);
      cicli.forEach((x) => err(p, `il racconto gira in tondo passando per "${x}"`));
      arriva.forEach((buono, x) => {
        if (!buono && !cicli.size && nodi[x].tipo !== 'mappa') err(p, `dal nodo "${x}" non si torna alla mappa né si arriva a un "fine"`);
      });
    });
    eps.forEach((e) => {
      const p = `nodi.${id}.episodi.${e.id}`;
      const precedenti = prima(e);
      if (precedenti.has(e)) { err(`${p}.dopo`, 'ciclo: l\'episodio aspetta sé stesso'); return; }
      if (!e.obbligato || !N.has(e.vai)) return;
      [e, ...precedenti].forEach((x) => {
        if (N.has(x.vai) && x.vai !== id && !tornano.has(x)) {
          err(p, `obbligato, ma "${x.id}" non torna mai alla mappa: da qui non si può più uscire`);
        }
      });
    });
  }

  // --- Meta ---
  if (!isObj(c.meta)) {
    err('meta', 'manca o non è un oggetto');
  } else {
    if (typeof c.meta.titolo !== 'string') err('meta.titolo', 'manca o non è una stringa');
    if (c.meta.qualita !== undefined) {
      if (!isObj(c.meta.qualita)) err('meta.qualita', 'deve essere un oggetto {id: qualità}');
      else {
        Object.keys(c.meta.qualita).forEach((id) => {
          if (!QUALITA.includes(id)) err(`meta.qualita.${id}`, `qualità inesistente (ammesse: ${elenco(QUALITA)})`);
        });
        QUALITA.forEach((id) => {
          const q = c.meta.qualita[id];
          const p = `meta.qualita.${id}`;
          if (!isObj(q)) { err(p, 'manca o non è un oggetto'); return; }
          const frase = (dove, x) => { if (typeof x !== 'string' || x.trim() === '') err(`${p}.${dove}`, 'manca o non è una stringa non vuota'); };
          ['nome', 'su', 'giu'].forEach((k) => frase(k, q[k]));
          ['bassa', 'media', 'alta'].forEach((k) => frase(`livelli.${k}`, isObj(q.livelli) ? q.livelli[k] : undefined));
        });
      }
    }
    if (typeof c.meta.inizio !== 'string') err('meta.inizio', 'deve essere l\'id di un nodo');
    else if (!N.has(c.meta.inizio)) err('meta.inizio', `nodo "${c.meta.inizio}" inesistente`);
  }
  // --- Capitoli ---
  const capitoliLista = c.meta && Array.isArray(c.meta.capitoli) ? c.meta.capitoli : [];
  if (c.meta && has(c.meta, 'capitolo')) err('meta.capitolo', 'campo non più ammesso: usa meta.capitoli');
  if (capitoliLista.length === 0) err('meta.capitoli', 'deve essere una lista non vuota di capitoli');
  const capPer = new Map();
  const numeriCap = new Set();
  capitoliLista.forEach((cap, i) => {
    const p = `meta.capitoli[${i}]`;
    if (!isObj(cap)) { err(p, 'capitolo non valido'); return; }
    if (typeof cap.id !== 'string' || !PREFISSO_CAP_RE.test(cap.id)) err(`${p}.id`, `id "${cap.id}" non valido (formato cN, es. c2)`);
    else if (capPer.has(cap.id)) err(`${p}.id`, `id "${cap.id}" duplicato`);
    else capPer.set(cap.id, cap);
    if (typeof cap.numero !== 'number') err(`${p}.numero`, 'deve essere un numero');
    else if (numeriCap.has(cap.numero)) err(`${p}.numero`, `numero ${cap.numero} duplicato`);
    else numeriCap.add(cap.numero);
    if (typeof cap.titolo !== 'string') err(`${p}.titolo`, 'manca o non è una stringa');
    if (typeof cap.periodo !== 'string') err(`${p}.periodo`, 'manca o non è una stringa');
    if (cap.sottotitolo !== undefined && typeof cap.sottotitolo !== 'string') err(`${p}.sottotitolo`, 'deve essere una stringa');
    if (typeof cap.inizio !== 'string' || !N.has(cap.inizio)) err(`${p}.inizio`, `nodo "${cap.inizio}" inesistente`);
    if (cap.orme !== undefined) enumOk(`${p}.orme`, cap.orme, ORME);
  });
  if (capitoliLista[0] && isObj(capitoliLista[0]) && c.meta && c.meta.inizio !== capitoliLista[0].inizio) {
    err('meta.inizio', 'deve essere l\'inizio del primo capitolo');
  }

  [['persone', c.persone], ['tratti', c.tratti], ['archivio', c.archivio], ['nodi', c.nodi]].forEach(([nome, v]) => {
    if (!isObj(v)) err(nome, 'manca o non è un oggetto');
  });

  // --- Persone ---
  for (const id of Object.keys(persone)) {
    const p = `persone.${id}`;
    idOk(p, id);
    if (id === 'io') err(p, 'l\'id "io" è riservato al giocatore');
    const x = persone[id];
    if (!isObj(x)) { err(p, 'non è un oggetto'); continue; }
    ['nome', 'chiamata', 'ruolo'].forEach((k) => {
      if (typeof x[k] !== 'string') err(`${p}.${k}`, 'manca o non è una stringa');
    });
    if (x.legame_iniziale !== undefined && typeof x.legame_iniziale !== 'number') err(`${p}.legame_iniziale`, 'deve essere un numero');
    if (!isObj(x.impressioni)) {
      err(`${p}.impressioni`, 'manca o non è un oggetto');
    } else {
      ['bassa', 'media', 'alta'].forEach((k) => {
        if (typeof x.impressioni[k] !== 'string') err(`${p}.impressioni.${k}`, 'manca o non è una stringa');
      });
    }
  }

  // --- Tratti ---
  for (const id of Object.keys(tratti)) {
    const p = `tratti.${id}`;
    idOk(p, id);
    const x = tratti[id];
    if (!isObj(x)) { err(p, 'non è un oggetto'); continue; }
    if (typeof x.nome !== 'string') err(`${p}.nome`, 'manca o non è una stringa');
  }

  // --- Archivio ---
  for (const id of Object.keys(archivio)) {
    const p = `archivio.${id}`;
    idOk(p, id);
    const x = archivio[id];
    if (!isObj(x)) { err(p, 'non è un oggetto'); continue; }
    if (typeof x.titolo !== 'string') err(`${p}.titolo`, 'manca o non è una stringa');
    enumOk(`${p}.etichetta`, x.etichetta, ETICHETTE);
    S.voce = id;
    testo(`${p}.testo`, x.testo, { ordine: null });
    S.voce = null;
    if (x.fonti !== undefined && (!Array.isArray(x.fonti) || x.fonti.some((f) => typeof f !== 'string'))) {
      err(`${p}.fonti`, 'deve essere una lista di stringhe');
    }
    if (x.immagine !== undefined) immagine(`${p}.immagine`, x.immagine);
  }

  // --- Nodi ---
  const formaRotta = new Set();
  for (const id of Object.keys(nodi)) {
    const prima = errori.length;
    nodo(id, nodi[id]);
    if (errori.length > prima) formaRotta.add(id);
  }
  for (const id of Object.keys(nodi)) if (isObj(nodi[id]) && nodi[id].tipo === 'mappa') controllaMappa(id, nodi[id]);
  if ((S.qualita.length || S.qualitaUsate) && !(isObj(c.meta) && isObj(c.meta.qualita))) err('meta.qualita', 'manca, ma i nodi usano le qualità');
  for (const id of Object.keys(nodi)) {
    const n = nodi[id];
    if (!isObj(n)) continue;
    scelteVuote(id, n);
    if (formaRotta.has(id)) continue; // le condizioni malformate sono già tra gli errori
    if (n.tipo === 'scelta') uscite(`nodi.${id}.opzioni`, n.opzioni, id);
    if (n.tipo === 'ordine_ricevuto') {
      uscite(`nodi.${id}.esecuzioni`, n.esecuzioni, id);
      if (isObj(n.rapporto)) uscite(`nodi.${id}.rapporto.risposte`, n.rapporto.risposte, id);
    }
    if (n.tipo === 'mappa') obbligatiDaQualita(id, n);
  }

  // --- Schede dei nomi (v1.3), facoltative ---
  const SCHEDE_TIPI = ['persona', 'luogo', 'cosa'];
  const CHIAVI_SCHEDA = ['nome', 'tipo', 'nomi', 'etichetta', 'testo', 'immagine'];
  const schedeTipo = { persona: 0, luogo: 0, cosa: 0 };
  const formeUsate = new Map(); // forma -> id della scheda che la usa
  const schedeValide = []; // { id, forme }
  if (c.schede !== undefined) {
    if (!isObj(c.schede)) {
      err('schede', 'deve essere un oggetto {id: scheda}');
    } else {
      for (const id of Object.keys(c.schede)) {
        const p = `schede.${id}`;
        idOk(p, id);
        const x = c.schede[id];
        if (!isObj(x)) { err(p, 'non è un oggetto'); continue; }
        Object.keys(x).forEach((k) => {
          if (!CHIAVI_SCHEDA.includes(k)) err(p, `chiave "${k}" non ammessa in una scheda (ammesse: ${elenco(CHIAVI_SCHEDA)})`);
        });
        if (typeof x.nome !== 'string' || x.nome.trim() === '') err(`${p}.nome`, 'manca o non è una stringa non vuota');
        if (enumOk(`${p}.tipo`, x.tipo, SCHEDE_TIPI)) schedeTipo[x.tipo] += 1;
        const forme = [];
        if (!Array.isArray(x.nomi) || x.nomi.length === 0) {
          err(`${p}.nomi`, 'deve essere una lista non vuota di stringhe');
        } else {
          x.nomi.forEach((f, i) => {
            const pf = `${p}.nomi[${i}]`;
            if (typeof f !== 'string' || f.trim() === '') { err(pf, 'deve essere una stringa non vuota'); return; }
            if (f.length < 4) avvisi.push(`${pf}: forma "${f}" più corta di quattro caratteri`);
            if (formeUsate.has(f) && formeUsate.get(f) !== id) {
              err(pf, `forma "${f}" già usata nella scheda "${formeUsate.get(f)}"`);
            } else {
              formeUsate.set(f, id);
            }
            forme.push(f);
          });
        }
        enumOk(`${p}.etichetta`, x.etichetta, ETICHETTE);
        if (!Array.isArray(x.testo) || x.testo.length === 0
          || x.testo.some((b) => typeof b !== 'string' || b.trim() === '')) {
          err(`${p}.testo`, 'deve essere una lista non vuota di stringhe non vuote (niente blocchi condizionali)');
        }
        if (x.immagine !== undefined) immagine(`${p}.immagine`, x.immagine);
        schedeValide.push({ id, forme });
      }
    }
  }

  // Tutti i testi che il giocatore legge, per cercarvi i nomi delle schede.
  const testi = [];
  const daBlocchi = (x) => {
    if (!Array.isArray(x)) return;
    x.forEach((b) => {
      if (typeof b === 'string') testi.push(b);
      else if (isObj(b) && typeof b.testo === 'string') testi.push(b.testo);
    });
  };
  const daStringa = (x) => { if (typeof x === 'string') testi.push(x); };
  Object.values(nodi).filter(isObj).forEach((n) => {
    daBlocchi(n.testo);
    daBlocchi(n.intro);
    daStringa(n.ordine);
    if (Array.isArray(n.esecuzioni)) n.esecuzioni.forEach((e) => { if (isObj(e)) daBlocchi(e.testo); });
    if (isObj(n.rapporto)) {
      daStringa(n.rapporto.domanda);
      if (Array.isArray(n.rapporto.risposte)) n.rapporto.risposte.forEach((r) => { if (isObj(r)) daBlocchi(r.testo); });
    }
    if (Array.isArray(n.opzioni)) n.opzioni.forEach((o) => { if (isObj(o)) daBlocchi(o.testo); });
    if (Array.isArray(n.esiti)) n.esiti.forEach((e) => { if (isObj(e)) daBlocchi(e.testo); });
    if (isObj(n.repliche)) Object.values(n.repliche).forEach((r) => { if (isObj(r)) Object.values(r).forEach(daStringa); });
    if (Array.isArray(n.voci)) n.voci.forEach((v) => { if (isObj(v)) daBlocchi(v.testo); });
  });
  Object.values(archivio).filter(isObj).forEach((x) => daBlocchi(x.testo));

  // Confronto su parola intera, maiuscole comprese.
  const escRe = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const formaUsata = (f) => {
    const re = new RegExp(`(?<![\\p{L}\\p{N}_])${escRe(f)}(?![\\p{L}\\p{N}_])`, 'u');
    return testi.some((t) => re.test(t));
  };
  for (const s of schedeValide) {
    if (!s.forme.some(formaUsata)) avvisi.push(`scheda "${s.id}": nessuna forma compare nei testi`);
  }

  // --- Avvisi (non bloccano) ---
  const bfs = (start) => {
    const raggiunti = new Set([start]);
    const coda = [start];
    while (coda.length) {
      const x = coda.shift();
      for (const y of (S.edges[x] || [])) {
        if (!raggiunti.has(y)) { raggiunti.add(y); coda.push(y); }
      }
    }
    return raggiunti;
  };
  // Ogni nodo appartiene al capitolo dal cui inizio è raggiungibile.
  const capDi = new Map();
  for (const cap of capPer.values()) {
    if (!N.has(cap.inizio)) continue;
    for (const id of bfs(cap.inizio)) {
      if (capDi.has(id) && capDi.get(id).id !== cap.id) {
        err(`nodi.${id}`, `raggiungibile sia dal capitolo ${capDi.get(id).id} sia dal capitolo ${cap.id}`);
      } else if (!capDi.has(id)) {
        capDi.set(id, cap);
      }
    }
  }
  for (const id of N) {
    if (!capDi.has(id)) avvisi.push(`nodo "${id}" non raggiungibile da nessun inizio di capitolo`);
  }
  // Capitolo di una flag o di una voce d'archivio: quello del nodo che la usa per primo.
  const capDiNodi = (ids) => {
    let best = null;
    for (const id of ids || []) {
      const cap = capDi.get(id);
      if (cap && (!best || cap.numero < best.numero)) best = cap;
    }
    return best;
  };
  const prefissoOk = (cap, id) => cap.numero < 2 || id.startsWith(`${cap.id}_`);
  for (const [id, cap] of capDi) {
    if (!prefissoOk(cap, id)) avvisi.push(`nodo "${id}" nel capitolo ${cap.id} non comincia con "${cap.id}_"`);
  }
  for (const [flag, ids] of S.flagNodi) {
    const cap = capDiNodi(ids);
    if (cap && !prefissoOk(cap, flag)) avvisi.push(`flag "${flag}" nel capitolo ${cap.id} non comincia con "${cap.id}_"`);
  }
  for (const id of A) {
    const cap = capDiNodi(S.archivioNodi.get(id));
    if (cap && !prefissoOk(cap, id)) avvisi.push(`voce d'archivio "${id}" nel capitolo ${cap.id} non comincia con "${cap.id}_"`);
  }
  for (const [ep, mappa] of episodioDi) {
    const cap = capDi.get(mappa);
    if (cap && !prefissoOk(cap, ep)) avvisi.push(`episodio "${ep}" nel capitolo ${cap.id} non comincia con "${cap.id}_"`);
  }
  // Soglie delle qualità: due per capitolo, e nient'altro.
  for (const q of S.qualita) {
    const cap = q.nodeId ? capDi.get(q.nodeId) : capDiNodi(S.archivioNodi.get(q.archivio));
    if (!cap || typeof cap.numero !== 'number') continue;
    const alta = cap.numero + 1;
    const bassa = Math.floor((cap.numero - 1) / 2);
    if (![alta, bassa + 1].includes(taglio(q.op, q.n))) {
      avvisi.push(`${q.p}: soglia "${q.op} ${q.n}" fuori misura: nel capitolo ${cap.id} alta è ">= ${alta}", bassa è "<= ${bassa}"`);
    }
  }
  // Eredità: una condizione su cose di un capitolo precedente è ammessa solo nei testi e
  // nella `se` di un episodio.
  for (const r of S.condRefs) {
    if (r.where === 'testo' || r.where === 'episodio') continue;
    const cur = capDi.get(r.nodeId);
    const ref = r.kind === 'flag' ? capDiNodi(S.flagNodi.get(r.ref)) : capDi.get(r.ref);
    if (cur && ref && ref.numero < cur.numero) {
      avvisi.push(`${r.p}: condizione ereditata fuori dai testi: serve un'alternativa senza condizione`);
    }
  }
  // Fine: capitolo_successivo, se manca in un capitolo che non è l'ultimo.
  const numeriPresenti = [...capPer.values()].map((cap) => cap.numero).filter((x) => typeof x === 'number');
  const ultimo = numeriPresenti.length ? Math.max(...numeriPresenti) : null;
  for (const f of S.fini) {
    if (f.cs !== undefined) {
      if (typeof f.cs === 'string' && PREFISSO_CAP_RE.test(f.cs) && !capPer.has(f.cs)) {
        avvisi.push(`nodi.${f.id}.capitolo_successivo: capitolo ${f.cs} non ancora scritto`);
      }
    } else {
      const cap = capDi.get(f.id);
      if (cap && ultimo !== null && cap.numero < ultimo) {
        avvisi.push(`nodi.${f.id}: fine senza capitolo_successivo in un capitolo che non è l'ultimo`);
      }
    }
  }
  for (const id of A) {
    if (!S.sbloccate.has(id) && !S.archivioEffetto.has(id)) avvisi.push(`voce d'archivio "${id}" mai sbloccata`);
  }
  for (const id of T) {
    if (!S.trattiCond.has(id)) avvisi.push(`tratto "${id}" mai usato in una condizione`);
    if (!S.trattiSet.has(id)) avvisi.push(`tratto "${id}" mai assegnato`);
  }
  for (const f of S.flagCond) {
    if (!S.flagSet.has(f)) avvisi.push(`flag "${f}" usato in una condizione ma mai assegnato`);
  }
  // File sotto img/ mai usati dal contenuto (i file nascosti sono ignorati).
  const elenca = (dir, base) => {
    if (!fs.existsSync(dir)) return [];
    return fs.readdirSync(dir, { withFileTypes: true }).reduce((acc, e) => {
      if (e.name.startsWith('.')) return acc;
      const rel = `${base}/${e.name}`;
      return e.isDirectory() ? acc.concat(elenca(path.join(dir, e.name), rel)) : acc.concat([rel]);
    }, []);
  };
  for (const f of elenca(path.join(ROOT, 'img'), 'img')) {
    if (!S.immaginiUsate.has(f)) avvisi.push(`file "${f}" non usato dal contenuto`);
  }
  for (const f of S.flagSet) {
    if (!S.flagCond.has(f)) avvisi.push(`flag "${f}" assegnato ma mai usato in una condizione`);
  }

  // Riepilogo per capitolo: nodi per tipo, voci d'archivio, schede con prefisso cN_.
  const riepilogoCap = [...capPer.values()].sort((a, b) => a.numero - b.numero).map((cap) => {
    const tipi = {};
    TIPI.forEach((t) => { tipi[t] = 0; });
    for (const [id, dove] of capDi) {
      if (dove === cap && isObj(nodi[id]) && TIPI.includes(nodi[id].tipo)) tipi[nodi[id].tipo] += 1;
    }
    return {
      cap,
      tipi,
      archivio: [...A].filter((id) => capDiNodi(S.archivioNodi.get(id)) === cap).length,
      schede: schedeValide.filter((s) => s.id.startsWith(`${cap.id}_`)).length,
    };
  });
  const nonAssegnati = {
    nodi: [...N].filter((id) => !capDi.has(id)).length,
    archivio: [...A].filter((id) => !capDiNodi(S.archivioNodi.get(id))).length,
    schede: schedeValide.filter((s) => ![...capPer.keys()].some((cid) => s.id.startsWith(`${cid}_`))).length,
  };

  return {
    errori,
    avvisi,
    riepilogoCap,
    nonAssegnati,
    perTipo,
    conteggi: { persone: P.size, tratti: T.size, archivio: A.size, nodi: N.size, schede: schedeValide.length, schedeTipo, storia, episodi: episodioDi.size },
  };
}

function main() {
  const arg = process.argv[2] || path.join(__dirname, '..', 'js', 'content.js');
  const file = path.resolve(process.cwd(), arg);

  let c;
  try {
    const mod = require(file);
    c = mod && mod.meta !== undefined ? mod : (globalThis.BRIGANTI && globalThis.BRIGANTI.content);
  } catch (e) {
    console.log(`errore: impossibile caricare ${file}: ${e.message}`);
    process.exitCode = 1;
    return;
  }
  if (!c || typeof c !== 'object' || Array.isArray(c)) {
    console.log(`errore: ${file} non esporta un oggetto content (serve module.exports = BRIGANTI.content)`);
    process.exitCode = 1;
    return;
  }

  const { errori, avvisi, riepilogoCap, nonAssegnati, perTipo, conteggi } = controlla(c);
  console.log(`Controllo di ${file}`);
  errori.forEach((e) => console.log(e));
  avvisi.forEach((a) => console.log(`avviso: ${a}`));
  console.log('');
  console.log('Capitoli');
  riepilogoCap.forEach(({ cap, tipi, archivio, schede }) => {
    console.log(`  ${cap.id} «${cap.titolo}» (${cap.periodo}): nodi per tipo ${TIPI.map((t) => `${t} ${tipi[t]}`).join(', ')}; voci d'archivio ${archivio}; schede ${schede}`);
  });
  console.log(`  non assegnati: nodi ${nonAssegnati.nodi}, voci d'archivio ${nonAssegnati.archivio}, schede condivise ${nonAssegnati.schede}`);
  console.log('');
  console.log('Riepilogo');
  console.log(`  nodi per tipo: ${TIPI.map((t) => `${t} ${perTipo[t]}`).join(', ')}`);
  console.log(`  persone ${conteggi.persone}, tratti ${conteggi.tratti}, voci d'archivio ${conteggi.archivio}, nodi ${conteggi.nodi}, episodi ${conteggi.episodi}`);
  const st = conteggi.schedeTipo;
  console.log(`  schede ${conteggi.schede} (persona ${st.persona}, luogo ${st.luogo}, cosa ${st.cosa})`);
  const sy = conteggi.storia;
  console.log(`  voci con storia: documentato ${sy.documentato}, controverso ${sy.controverso}, inventato ${sy.inventato}; senza storia: ${sy.senza}`);
  console.log(`  errori: ${errori.length}, avvisi: ${avvisi.length}`);
  process.exitCode = errori.length ? 1 : 0; // non process.exit: taglierebbe l'uscita su una pipe
}

main();
