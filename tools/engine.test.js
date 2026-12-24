// Controlli mirati sul motore. Uso: node tools/engine.test.js
'use strict';
const assert = require('assert');
const Engine = require('../js/engine.js');
const content = require('./fixture.js');
const fs = require('fs');
const path = require('path');
const os = require('os');
const { spawnSync } = require('child_process');
const vm = require('vm');
const { esplora, partiteIntere } = require('./playtest.js');

const continua = { tipo: 'continua' };
const scegli = (id) => ({ tipo: 'scegli', id });
const ordina = (assegnazioni) => ({ tipo: 'ordina', assegnazioni });

function congela(x) {
  if (x && typeof x === 'object') { Object.values(x).forEach(congela); Object.freeze(x); }
  return x;
}
congela(content);

// Ogni stato è congelato: se il motore lo mutasse, in modalità strict lancerebbe.
const gioca = (azioni, c = content) => azioni.reduce(
  (s, a) => congela(Engine.agisci(c, s, a)), congela(Engine.nuovaPartita(c)));
const vista = (s, c = content) => Engine.vista(c, s);

let falliti = 0;
function prova(nome, f) {
  try { f(); console.log('ok   ' + nome); }
  catch (e) { falliti++; console.log('NO   ' + nome + '\n     ' + e.message); }
}
const rifiuta = (stato, azione, messaggio, c = content) =>
  assert.throws(() => Engine.agisci(c, stato, azione), (e) => e instanceof Error && messaggio.test(e.message));

const alBivio = [continua];
const allOrdine = [...alBivio, scegli('impara'), continua];
const alRapporto = [...allOrdine, scegli('taglia'), continua];
const alFiume = [...alRapporto, scegli('si_falso'), continua];
const buono = {
  donato: { compito: 'corda', modo: 'svelto' }, michele: { compito: 'aiuto' }, io: { compito: 'acqua', modo: 'piano' }
};

prova('azioni fuori fase o sconosciute', () => {
  const s = gioca([]);
  rifiuta(s, scegli('impara'), /niente da scegliere/);
  rifiuta(s, ordina(buono), /non si danno ordini/);
  rifiuta(s, { tipo: 'vola' }, /Azione sconosciuta/);
  rifiuta(s, undefined, /Azione sconosciuta/);
  rifiuta(gioca(alBivio), continua, /bisogna decidere/);
  rifiuta(gioca(alFiume), continua, /bisogna decidere/);
});

prova('opzioni inesistenti o filtrate', () => {
  rifiuta(gioca(alBivio), scegli('boh'), /non esiste/);
  rifiuta(gioca(alRapporto), scegli('si_vero'), /non è disponibile/);
  assert.deepStrictEqual(vista(gioca(alRapporto)).opzioni.map((o) => o.id), ['no_vero', 'si_falso']);
});

prova('ordini non validi', () => {
  const s = gioca(alFiume);
  const con = (cambi) => ordina({ ...buono, ...cambi });
  rifiuta(s, { tipo: 'ordina' }, /non ha assegnazioni/);
  rifiuta(s, ordina({ io: buono.io }), /incompleto/);
  rifiuta(s, con({ padre: { compito: 'corda' } }), /non è tra le persone/);
  rifiuta(s, con({ donato: { compito: 'boh' } }), /non esiste/);
  rifiuta(s, con({ donato: { compito: 'corda', modo: 'boh' } }), /modo «boh» non esiste/);
  rifiuta(s, con({ donato: { compito: 'acqua' } }), /persona sola/);
  rifiuta(s, con({ io: { compito: 'aiuto' } }), /non può toccare/);
  rifiuta(s, con({ io: { compito: 'corda' } }), /deve toccare a qualcuno/);
});

prova('battute, repliche ed esito di un ordine', () => {
  const s = gioca([...alFiume, ordina(buono)]);
  const v = vista(s);
  assert.deepStrictEqual(v.ordini_detti, [
    '«Donà, tu tieni la corda — e svelto.»',
    '«Michè, tu corri alla masseria e chiami gente.»',
    '«Io entro in acqua.»'
  ]);
  assert.deepStrictEqual(v.repliche, [{ persona: 'michele', nome: 'Michele, il garzone', testo: '«Vado.»' }]);
  assert.deepStrictEqual(v.testo, ['Lo tiri fuori tu.']);
  assert.deepStrictEqual(s.ordini.fiume, buono);
});

prova('persone incontrate e impressioni', () => {
  assert.deepStrictEqual(vista(gioca(alBivio)).scheda.persone, []);
  const padre = (s) => vista(s).scheda.persone.find((p) => p.id === 'padre').impressione;
  assert.strictEqual(padre(gioca(allOrdine)), content.persone.padre.impressioni.media);
  assert.strictEqual(padre(gioca([...allOrdine, scegli('fosso'), continua, scegli('si_vero')])),
    content.persone.padre.impressioni.alta);
  const s = gioca([...alFiume, ordina({ donato: { compito: 'acqua' }, michele: { compito: 'corda' }, io: { compito: 'corda' } })]);
  assert.deepStrictEqual(vista(s).scheda.persone.map((p) => p.id), ['padre', 'donato', 'michele']);
  assert.strictEqual(vista(s).scheda.persone[1].impressione, content.persone.donato.impressioni.bassa);
});

prova('carte, archivio e finale', () => {
  const carte = gioca([...alFiume, ordina(buono), continua]);
  assert.deepStrictEqual(vista(carte).sbloccate, [{ id: 'arch_prova', titolo: 'Voce di prova', etichetta: 'inventato' }]);
  assert.deepStrictEqual(vista(carte).voci[0].testo, ['Lo salvai io.']);
  const fine = congela(Engine.agisci(content, carte, continua));
  assert.strictEqual(fine.nodo, 'fine_bugia');
  assert.strictEqual(vista(fine).fine, true);
  assert.ok(!('sbloccate' in vista(fine)));
  assert.strictEqual(vista(fine).scheda.archivio.length, 1);
  rifiuta(fine, continua, /capitolo è finito/);
});

prova('stato JSON puro, ingresso intatto', () => {
  const s = Engine.agisci(content, gioca(alFiume), ordina(buono));
  assert.deepStrictEqual(JSON.parse(JSON.stringify(s)), s);
  const originale = Engine.nuovaPartita(content);
  const prima = JSON.stringify(originale);
  Engine.agisci(content, originale, continua);
  assert.strictEqual(JSON.stringify(originale), prima);
});

// Un nodo solo, per provare ogni condizione dopo una serie di effetti.
function valuta(se, effetti = []) {
  const c = { ...content, nodi: { ...content.nodi, apertura: { tipo: 'narrazione', effetti, testo: [{ se, testo: 'sì' }] } } };
  return vista(Engine.nuovaPartita(c), c).testo.length === 1;
}

prova('condizioni ed effetti', () => {
  assert.ok(valuta({ flag: 'a' }, [{ flag: 'a' }]));
  assert.ok(!valuta({ flag: 'a' }, [{ flag: 'a' }, { togli_flag: 'a' }]));
  assert.ok(valuta({ tratto: 'leggere' }, [{ tratto: 'leggere' }]));
  for (const [op, n, atteso] of [['>=', 1, true], ['<=', 0, false], ['>', 1, false], ['<', 2, true], ['==', 1, true]]) {
    assert.strictEqual(valuta({ legame: ['padre', op, n] }), atteso, op);
  }
  assert.ok(valuta({ tutti: [{ non: { flag: 'a' } }, { uno: [{ flag: 'a' }, { flag: 'b' }] }] }, [{ flag: 'b' }]));
  assert.throws(() => valuta({ boh: 1 }), /Condizione sconosciuta/);
  assert.throws(() => valuta(null, [{ tratto: 'boh' }]), /non ha «boh»/);

  const s = gioca([...alFiume, ordina(buono)]);
  const nelFiume = (se) => {
    const fiume = { ...content.nodi.fiume, esiti: [{ testo: [{ se, testo: 'sì' }] }, ...content.nodi.fiume.esiti] };
    return vista(s, { ...content, nodi: { ...content.nodi, fiume } }).testo.length === 1;
  };
  assert.ok(nelFiume({ modo: { donato: 'svelto' } }));
  assert.ok(!nelFiume({ modo: { michele: 'svelto' } }));
  assert.ok(nelFiume({ ordinato: ['fiume', 'io', 'acqua'] }));
  assert.ok(nelFiume({ scelto: ['bivio', 'impara'] }));
  assert.ok(nelFiume({ fatto: ['pecore', 'disobbedito'] }));
  assert.ok(nelFiume({ detto: ['pecore', 'bugia'] }));
});

prova('immagini del nodo e dell\'archivio', () => {
  const immagine = { src: 'img/prova.jpg', alt: 'Prova' };
  const { pecore } = content.nodi;
  const c = {
    ...content,
    nodi: { ...content.nodi, pecore: { ...pecore, immagine } },
    archivio: { arch_prova: { ...content.archivio.arch_prova, immagine } }
  };
  // Tutte le fasi del nodo: ordine, esito, rapporto, risposta.
  const passi = [...allOrdine, scegli('taglia'), continua, scegli('si_falso')];
  for (let n = allOrdine.length; n <= passi.length; n++) {
    const v = vista(gioca(passi.slice(0, n), c), c);
    assert.strictEqual(v.nodo, 'pecore');
    assert.deepStrictEqual(v.immagine, immagine, v.fase);
  }
  assert.ok(!('immagine' in vista(gioca(alFiume, c), c)));
  const carte = gioca([...alFiume, ordina(buono), continua], c);
  assert.deepStrictEqual(vista(carte, c).scheda.archivio[0].immagine, immagine);
  assert.ok(!('immagine' in vista(carte, content).scheda.archivio[0]));
});

prova('schede dei nomi', () => {
  const schede = { la_torre: { nome: 'La Torre', testo: ['Prova.'] } };
  const { schede: _, ...senza } = content;
  const con = { ...content, schede };
  for (const passi of [[], alBivio, alRapporto, alFiume, [...alFiume, ordina(buono)]]) {
    assert.deepStrictEqual(vista(gioca(passi, con), con).schede, schede);
    assert.deepStrictEqual(vista(gioca(passi, senza), senza).schede, {});
  }
  const v = vista(gioca([], con), con);
  v.schede.la_torre.nome = 'altro';
  assert.strictEqual(schede.la_torre.nome, 'La Torre'); // è una copia
  assert.ok(!('schede' in gioca([], con)));
});

prova('storia delle scelte', () => {
  const { bivio, pecore } = content.nodi;
  const segna = (lista) => lista.map((o, i) => (i === 0 ? { ...o, storia: 'controverso', storia_nota: 'Nota.' }
    : i === 1 ? { ...o, storia: 'inventato' } : o));
  const c = { ...content, nodi: { ...content.nodi,
    bivio: { ...bivio, opzioni: segna(bivio.opzioni) },
    pecore: { ...pecore, esecuzioni: segna(pecore.esecuzioni),
              rapporto: { ...pecore.rapporto, risposte: segna(pecore.rapporto.risposte) } } } };
  const opzioni = (passi) => vista(gioca(passi, c), c).opzioni;
  for (const passi of [alBivio, allOrdine]) {
    const [a, b] = opzioni(passi);
    assert.deepStrictEqual([a.storia, a.storia_nota], ['controverso', 'Nota.']);
    assert.strictEqual(b.storia, 'inventato');
    assert.ok(!('storia_nota' in b));
  }
  // Nel rapporto la prima risposta è filtrata: restano «inventato» e una senza storia.
  const [no, si] = opzioni(alRapporto);
  assert.strictEqual(no.storia, 'inventato');
  assert.deepStrictEqual(Object.keys(si), ['id', 'etichetta']);
  const [vero] = opzioni([...allOrdine, scegli('fosso'), continua]);
  assert.deepStrictEqual([vero.storia, vero.storia_nota], ['controverso', 'Nota.']);
});

prova('avanzamento nel capitolo', () => {
  const punto = (passi) => vista(gioca(passi)).avanzamento;
  assert.deepStrictEqual(punto([]), { passo: 1, passi: 6 });
  let prima = 0;
  const tutto = [...alFiume, ordina(buono), continua, continua];
  for (let n = 0; n <= tutto.length; n++) {
    const { passo } = punto(tutto.slice(0, n));
    assert.ok(passo >= prima);
    prima = passo;
  }
  assert.deepStrictEqual(punto(tutto), { passo: 6, passi: 6 });
  assert.ok(!('avanzamento' in gioca(tutto)));

  // Contano anche i rami di opzioni ed esiti; una scorciatoia fa saltare in avanti.
  const nodi = {
    apertura: { tipo: 'scelta', testo: ['x'], prossimo: 'corta',
                opzioni: [{ id: 'a', etichetta: 'a' }, { id: 'b', etichetta: 'b', prossimo: 'lunga' }] },
    lunga: { tipo: 'ordine_dato', testo: ['x'], persone: ['io'], compiti: [{ id: 'c', etichetta: 'c', frase: 'c', frase_io: 'c' }],
             esiti: [{ testo: ['x'], prossimo: [{ se: { flag: 'mai' }, vai: 'extra' }, { vai: 'corta' }] }], prossimo: 'corta' },
    extra: { tipo: 'narrazione', testo: ['x'], prossimo: 'corta' },
    corta: { tipo: 'fine', testo: ['x'] }
  };
  const rami = { ...content, nodi };
  assert.deepStrictEqual(vista(gioca([], rami), rami).avanzamento, { passo: 1, passi: 4 });
  assert.deepStrictEqual(vista(gioca([scegli('b')], rami), rami).avanzamento, { passo: 2, passi: 4 });
  assert.deepStrictEqual(vista(gioca([scegli('a')], rami), rami).avanzamento, { passo: 4, passi: 4 });

  const { bivio } = content.nodi;
  const opzioni = [...bivio.opzioni, { id: 'torna', etichetta: 'Torna', prossimo: 'apertura' }];
  const ciclo = { ...content, nodi: { ...content.nodi, bivio: { ...bivio, opzioni } } };
  assert.ok(!('avanzamento' in vista(gioca([], ciclo), ciclo)));
  assert.ok(!('avanzamento' in vista(gioca([continua, scegli('torna')], ciclo), ciclo)));
  assert.strictEqual(esplora(ciclo).errori.size, 0);
});

prova('passaggio di capitolo', () => {
  const allaFine = [...alFiume, ordina(buono), continua, continua];
  const fine = gioca(allaFine);
  const v = vista(fine);
  assert.strictEqual(v.fine, true);
  assert.deepStrictEqual(v.prossimo_capitolo, { id: 'c2', numero: 2, titolo: 'Seconda prova', periodo: '1849' });
  assert.deepStrictEqual(v.capitolo, { id: 'c1', numero: 1, titolo: 'Prova', periodo: '1836–1845' });
  assert.deepStrictEqual(v.capitoli, [v.capitolo, v.prossimo_capitolo]);
  assert.strictEqual(v.orme, 'scalzo');

  const dopo = gioca([...allaFine, { tipo: 'vai_capitolo', id: 'c2' }]);
  assert.strictEqual(dopo.nodo, 'c2_caserma');
  assert.strictEqual(dopo.fase, 'narrazione');
  for (const campo of ['flags', 'tratti', 'legami', 'fatti', 'detti', 'scelte', 'ordini', 'archivio', 'memorie']) {
    assert.deepStrictEqual(dopo[campo], fine[campo], campo);
  }
  assert.deepStrictEqual(dopo.incontrati, [...fine.incontrati, 'sergente']);
  const v2 = vista(dopo);
  assert.strictEqual(v2.capitolo.id, 'c2');
  assert.strictEqual(v2.orme, 'scarpa');
  assert.deepStrictEqual(v2.avanzamento, { passo: 1, passi: 9 }); // tre nodi, la mappa e i suoi cinque episodi
  assert.strictEqual(v2.testo.length, 2); // legge l'ordine dato nel capitolo 1
  const registro = Engine.agisci(content, dopo, continua);
  assert.deepStrictEqual(vista(registro).opzioni.map((o) => o.id), ['croce', 'firma']);

  rifiuta(fine, { tipo: 'vai_capitolo', id: 'c1' }, /non si va al capitolo/);
  rifiuta(fine, { tipo: 'vai_capitolo' }, /non si va al capitolo/);
  rifiuta(gioca([]), { tipo: 'vai_capitolo', id: 'c2' }, /solo alla fine/);
});

prova('inizio da un capitolo qualunque', () => {
  const s = Engine.nuovaPartita(content, { capitolo: 'c2' });
  assert.strictEqual(s.nodo, 'c2_caserma');
  assert.strictEqual(s.v, 2);
  assert.deepStrictEqual([s.flags, s.tratti, s.fatti, s.memorie], [{}, [], {}, []]);
  assert.deepStrictEqual(s.legami, { padre: 1, donato: 0, michele: 0, sergente: -2 });
  assert.strictEqual(vista(s).testo.length, 1);
  assert.deepStrictEqual(vista(Engine.agisci(content, s, continua)).opzioni.map((o) => o.id), ['croce']);
  assert.throws(() => Engine.nuovaPartita(content, { capitolo: 'c7' }), /«c7» non esiste/);
  assert.deepStrictEqual(gioca([]), Engine.nuovaPartita(content, { capitolo: 'c1' }));
});

prova('capitolo successivo non ancora scritto', () => {
  const solo = { ...content, meta: { ...content.meta, capitoli: content.meta.capitoli.slice(0, 1) } };
  const fine = gioca([...alFiume, ordina(buono), continua, continua], solo);
  assert.strictEqual(vista(fine, solo).fine, true);
  assert.ok(!('prossimo_capitolo' in vista(fine, solo)));
  rifiuta(fine, { tipo: 'vai_capitolo', id: 'c2' }, /non c'è ancora/, solo);
  // La stessa partita salvata prosegue quando il capitolo arriva.
  assert.strictEqual(vista(fine).prossimo_capitolo.id, 'c2');
});

prova('partita salvata con la versione 1', () => {
  const { sergente, ...legami } = gioca(alBivio).legami; // il sergente allora non c'era
  const vecchio = congela({ ...gioca(alBivio), v: 1, legami });
  assert.deepStrictEqual(vista(vecchio), vista(gioca(alBivio)));
  assert.strictEqual(Engine.agisci(content, vecchio, scegli('impara')).v, 2);
  const inCaserma = Engine.nuovaPartita(content, { capitolo: 'c2' });
  assert.strictEqual(vista({ ...inCaserma, legami }).scheda.persone[0].impressione, 'Ti tiene d\'occhio.');
  assert.throws(() => vista({ ...vecchio, v: 3 }), /altra versione/);
});

// ---- mappa degli episodi: il capitolo 2 della prova

const ep = (id) => ({ tipo: 'episodio', id: 'c2_ep_' + id });
const esci = { tipo: 'esci' };
const daC2 = (azioni, c = content) => azioni.reduce(
  (s, a) => congela(Engine.agisci(c, s, a)), congela(Engine.nuovaPartita(c, { capitolo: 'c2' })));
const allaMappa = [continua, scegli('croce'), continua];
const rancio = [ep('rancio'), scegli('dividi'), continua];
const chiLegge = (tratti = ['leggere']) => congela({ ...daC2(allaMappa), tratti });
const poi = (s, ...azioni) => azioni.reduce((x, a) => congela(Engine.agisci(content, x, a)), s);
const stati = (s) => vista(s).episodi.map((e) => e.id.slice(6) + ':' + e.stato).join(' ');

prova('mappa: vista e stati degli episodi', () => {
  const s = daC2(allaMappa);
  const v = vista(s);
  assert.strictEqual(v.fase, 'mappa');
  assert.deepStrictEqual(v.episodi[0], { id: 'c2_ep_rancio', titolo: 'Il rancio', nota: 'Una gavetta in due', stato: 'aperto', obbligato: true, dopo: [] });
  assert.strictEqual(stati(s), 'rancio:aperto guardia:chiuso congedo:chiuso mare:aperto'); // niente lettera
  assert.deepStrictEqual(v.episodi[2].dopo, ['c2_ep_guardia']); // un `dopo` che qui non esiste non conta
  assert.strictEqual(v.puo_uscire, false);
  assert.strictEqual(v.esci, 'Basta con la caserma');
  assert.deepStrictEqual(v.saltati, ['Il rancio', 'La guardia di notte', 'Il congedo', 'Il mare']);
  for (const campo of ['continua', 'opzioni', 'componi', 'fine']) assert.ok(!(campo in v));
  const l = chiLegge();
  assert.strictEqual(stati(l), 'rancio:aperto guardia:chiuso lettera:chiuso congedo:chiuso mare:aperto');
  const meta = poi(l, ...rancio, ep('guardia'), continua);
  assert.strictEqual(stati(meta), 'rancio:fatto guardia:fatto lettera:aperto congedo:chiuso mare:aperto');
  assert.strictEqual(stati(poi(meta, ep('lettera'), continua)), 'rancio:fatto guardia:fatto lettera:fatto congedo:aperto mare:aperto');
  // Un episodio fatto resta sull'albero anche se la sua condizione non vale più.
  const letta = poi(meta, ep('lettera'), continua);
  assert.match(stati({ ...letta, tratti: [] }), /lettera:fatto/);
});

prova('mappa: azioni rifiutate, uscita e ritorno', () => {
  const s = daC2(allaMappa);
  rifiuta(s, esci, /episodi obbligati/);
  rifiuta(s, continua, /bisogna decidere/);
  rifiuta(s, scegli('x'), /niente da scegliere/);
  rifiuta(s, ep('guardia'), /non è ancora aperto/);
  rifiuta(s, ep('lettera'), /non c'è nella mappa/);
  rifiuta(s, { tipo: 'episodio' }, /non c'è nella mappa/);
  rifiuta(gioca([]), ep('rancio'), /non ci sono episodi/);
  rifiuta(gioca([]), esci, /non c'è una mappa/);
  const dentro = poi(s, ep('rancio'));
  assert.deepStrictEqual([dentro.nodo, dentro.episodi], ['c2_rancio', ['c2_ep_rancio']]); // segnato entrando
  const dopo = poi(s, ...rancio);
  assert.strictEqual(dopo.nodo, 'c2_mappa');
  assert.deepStrictEqual(vista(dopo).testo, ['Il signore gira pagina. «E in caserma?»', 'Del rancio ha già scritto.']);
  assert.strictEqual(dopo.legami.sergente, s.legami.sergente); // gli effetti della mappa valgono una volta
  rifiuta(dopo, ep('rancio'), /già stato raccontato/);
  assert.strictEqual(vista(dopo).puo_uscire, true);
  assert.strictEqual(poi(dopo, esci).nodo, 'c2_fine_corta');
  assert.strictEqual(poi(dopo, ep('guardia'), continua, ep('congedo'), continua, esci).nodo, 'c2_fine');
});

prova('mappa: partite salvate senza «episodi»', () => {
  const { episodi, ...vecchio } = daC2(allaMappa);
  assert.deepStrictEqual(vista(congela(vecchio)), vista(daC2(allaMappa)));
  assert.deepStrictEqual(Engine.agisci(content, vecchio, ep('mare')).episodi, ['c2_ep_mare']);
  const { episodi: _, ...inizio } = gioca([]);
  assert.deepStrictEqual(Engine.agisci(content, congela(inizio), continua).episodi, []);
});

prova('mappa: le orme vanno avanti con gli episodi', () => {
  const passi = [...allaMappa, ep('mare'), continua, ...rancio, ep('guardia'), continua, esci];
  const punti = passi.map((_, n) => vista(daC2(passi.slice(0, n + 1))).avanzamento);
  assert.ok(punti.every((p) => p.passi === 9));
  // registro ×2, mappa, mare, mappa, rancio ×2, mappa, guardia, mappa, fine
  assert.strictEqual(punti.map((p) => p.passo).join(), '2,2,3,4,4,5,5,5,6,6,9');
  assert.strictEqual(vista(daC2([...allaMappa, ep('mare')])).capitolo.id, 'c2');
});

prova('mappa: il playtest la percorre tutta', () => {
  const r = esplora(content, 'c2');
  assert.deepStrictEqual([...r.errori.keys(), ...r.avvisi], []);
  assert.deepStrictEqual([...r.finali].sort(), ['c2_fine', 'c2_fine_corta']);
  assert.ok(!r.offerte.has('c2_mappa/mappa/c2_ep_lettera')); // dallo stato vuoto non si sa leggere
  assert.ok(partiteIntere(content).offerte.has('c2_mappa/mappa/c2_ep_lettera'));

  // L'ordine non conta: con n episodi liberi e uguali, gli stati sono i sottoinsiemi.
  const episodi = Array.from({ length: 6 }, (_, i) => ({ id: 'e' + i, titolo: 'E', vai: 'c2_mare' }));
  const larga = { ...content, nodi: { ...content.nodi, c2_mappa: { ...content.nodi.c2_mappa, episodi } } };
  const l = esplora(larga, 'c2');
  assert.strictEqual(l.errori.size, 0);
  assert.ok(l.stati < 2 * 2 ** 6 + 10, String(l.stati));

  // Un episodio che non torna, e che quindi blocca l'uscita.
  const rotta = { ...content, nodi: { ...content.nodi, c2_rancio_dopo: { ...content.nodi.c2_rancio_dopo, prossimo: 'c2_rancio' } } };
  assert.match([...esplora(rotta, 'c2').errori.keys()].join(), /nessun finale/);
});

// Il validatore è un programma: gli si dà un file che rompe la fixture.
function valida(cambia) {
  const file = path.join(os.tmpdir(), `briganti-valida-${process.pid}.js`);
  fs.writeFileSync(file, `const c = require(${JSON.stringify(path.join(__dirname, 'fixture.js'))});\n` +
    `(${cambia})(c.nodi.c2_mappa, c.nodi, c);\nmodule.exports = c;\n`);
  try {
    const r = spawnSync(process.execPath, [path.join(__dirname, 'validate.js'), file], { encoding: 'utf8' });
    return { esito: r.status, testo: r.stdout };
  } finally { fs.unlinkSync(file); }
}

prova('mappa: il validatore', () => {
  const buona = valida((m) => m);
  assert.strictEqual(buona.esito, 0, buona.testo);
  assert.ok(!/avviso:.*(c2_mappa|c2_ep_|non raggiungibile)/.test(buona.testo), buona.testo);
  const no = (cambia, messaggio) => {
    const r = valida(cambia);
    assert.strictEqual(r.esito, 1, String(messaggio));
    assert.match(r.testo, messaggio);
  };
  no((m) => { m.episodi[4].id = 'c2_ep_rancio'; }, /già presente/);
  no((m) => { m.episodi[4].vai = 'boh'; }, /episodi\[4\]\.vai: nodo "boh" inesistente/);
  no((m) => { m.episodi[4].dopo = ['boh']; }, /dopo\[0\]: episodio "boh" inesistente/);
  no((m) => { m.episodi[0].dopo = ['c2_ep_congedo']; }, /aspetta sé stesso/);
  no((m, n) => { n.c2_guardia.prossimo = 'c2_guardia'; }, /gira in tondo/);
  no((m, n) => { n.c2_rancio_dopo.prossimo = 'c2_fine'; }, /non torna mai alla mappa/);
  no((m) => { m.prossimo[0].se = { episodio: 'boh' }; }, /episodio "boh" inesistente/);
  no((m) => { m.episodi[0].obligato = true; }, /chiave "obligato" non ammessa/);
  no((m) => { delete m.esci; }, /bottone di uscita/);
});

// ---- le qualità (v2.2)

const ZERI = { paura: 0, banda: 0, testa: 0, cuore: 0, ombra: 0 };
const conQualita = (s, q) => congela({ ...s, qualita: { ...ZERI, ...q } });
const livelli = (s) => vista(s).scheda.qualita.map((q) => q.livello).join();

prova('qualità: stato, effetti e limiti', () => {
  assert.deepStrictEqual(gioca([]).qualita, ZERI);
  assert.deepStrictEqual(gioca([...alBivio, scegli('impara')]).qualita, { ...ZERI, testa: 1 });
  // Somma, tetto a 20 e pavimento a 0.
  const effetti = (lista) => {
    const c = { ...content, nodi: { ...content.nodi, apertura: { ...content.nodi.apertura, effetti: lista.map((e) => ({ qualita: e })) } } };
    return Engine.nuovaPartita(c).qualita;
  };
  assert.deepStrictEqual(effetti([['paura', 2], ['paura', 1], ['cuore', -1], ['cuore', 1], ['ombra', 50]]), { ...ZERI, paura: 3, cuore: 1, ombra: 20 });
  assert.throws(() => effetti([['boh', 1]]), /Qualità sconosciuta/);
});

prova('qualità: condizioni', () => {
  const quattro = [{ qualita: ['paura', 4] }];
  for (const [op, n, atteso] of [['>=', 4, true], ['>=', 5, false], ['<=', 4, true], ['<=', 3, false], ['>', 3, true], ['>', 4, false], ['<', 5, true], ['<', 4, false]]) {
    assert.strictEqual(valuta({ qualita: ['paura', op, n] }, quattro), atteso, op + n);
  }
  assert.ok(valuta({ non: { qualita: ['cuore', '>=', 1] } }, quattro));
  assert.throws(() => valuta({ qualita: ['boh', '>=', 1] }), /Qualità sconosciuta/);
});

prova('qualità: livelli secondo il capitolo', () => {
  const c1 = gioca([]);
  const c2 = Engine.nuovaPartita(content, { capitolo: 'c2' });
  assert.strictEqual(livelli(conQualita(c1, { banda: 1, testa: 2, ombra: 20 })), 'bassa,media,alta,bassa,alta');
  assert.strictEqual(livelli(conQualita(c2, { banda: 1, testa: 2, ombra: 3 })), 'bassa,media,media,bassa,alta');
  // Capitolo 5: alta da 6, bassa fino a 2.
  const meta = { ...content.meta, capitoli: [{ ...content.meta.capitoli[0], numero: 5 }] };
  const cinque = Engine.vista({ ...content, meta }, conQualita(c1, { paura: 2, banda: 3, testa: 5, cuore: 6 })).scheda.qualita;
  assert.strictEqual(cinque.map((q) => q.livello).join(), 'bassa,media,media,alta,bassa');
  assert.deepStrictEqual(vista(conQualita(c1, { testa: 1 })).scheda.qualita[2],
    { id: 'testa', nome: 'La testa', valore: 1, livello: 'media', descrizione: 'Testa media.' });
  const { qualita, ...senza } = content.meta;
  assert.deepStrictEqual(Engine.vista({ ...content, meta: senza }, c1).scheda.qualita, []);
});

prova('qualità: spostamenti nella vista', () => {
  const s = gioca([...alBivio, scegli('impara')]);
  assert.deepStrictEqual(vista(s).spostamenti, [{ id: 'testa', nome: 'La testa', verso: 'su' }]);
  assert.ok(!('spostamenti' in vista(poi(s, continua)))); // vale per una schermata
  // Un'opzione senza testo porta al nodo dopo: la riga compare lì.
  const dopo = gioca([...alBivio, scegli('scappa')]);
  assert.strictEqual(dopo.nodo, 'pecore');
  assert.deepStrictEqual(vista(dopo).spostamenti, [{ id: 'ombra', nome: "L'ombra", verso: 'su' }]);
  // Prima quelle mosse di più.
  assert.deepStrictEqual(vista(gioca([...alFiume, ordina(buono)])).spostamenti.map((m) => m.id), ['banda', 'cuore']);
  // Da zero non si scende: niente riga per il cuore. Con qualcosa da perdere sì.
  const rancioTieni = (q) => vista(poi(conQualita(daC2(allaMappa), q), ep('rancio'), scegli('tieni'))).spostamenti;
  assert.deepStrictEqual(rancioTieni({}).map((m) => m.id + m.verso), ['paurasu']);
  assert.deepStrictEqual(rancioTieni({ cuore: 2 }).map((m) => m.id + m.verso), ['paurasu', 'cuoregiu']);
});

prova('qualità: partite salvate senza il campo, o col campo rovinato', () => {
  const { qualita, ...vecchia } = gioca(alBivio);
  assert.deepStrictEqual(vista(congela(vecchia)), vista(gioca(alBivio)));
  assert.deepStrictEqual(Engine.agisci(content, vecchia, scegli('impara')).qualita, { ...ZERI, testa: 1 });
  assert.deepStrictEqual(Engine.agisci(content, congela({ ...vecchia, v: 1 }), scegli('scappa')).qualita, { ...ZERI, ombra: 1 });
  const rovinata = congela({ ...vecchia, qualita: { paura: 'x', banda: -3, testa: 99, cuore: 1.5 } });
  assert.deepStrictEqual(vista(rovinata).scheda.qualita.map((q) => q.valore), [0, 0, 20, 0, 0]);
  // Esportata e ricaricata è la stessa partita, e passa da un capitolo all'altro.
  const fine = gioca([...alFiume, ordina(buono), continua, continua]);
  const tornata = congela(JSON.parse(JSON.stringify(fine)));
  assert.deepStrictEqual(poi(tornata, { tipo: 'vai_capitolo', id: 'c2' }).qualita, { ...ZERI, banda: 2, testa: 1, cuore: 1, ombra: 1 });
});

prova('qualità: il playtest', () => {
  const r = esplora(content, 'c2');
  // «comanda» vuole paura alta: da zero non si vede, da chi eredita sì.
  assert.ok(r.offerte.has('c2_rancio/scelta/comanda'));
  assert.ok(!r.daZero.offerte.has('c2_rancio/scelta/comanda'));

  // Un vicolo cieco che c'è solo per chi arriva con la paura alta.
  const opzioni = [{ id: 'x', etichetta: 'x', se: { qualita: ['paura', '<', 3] } }];
  const chiuso = { ...content, nodi: { ...content.nodi, c2_registro: { ...content.nodi.c2_registro, opzioni } } };
  assert.match([...esplora(chiuso, 'c2').errori.keys()].join(), /c2_registro:scelta.*vicolo cieco/);

  // Sei episodi che muovono ciascuno le qualità: quanti stati, secondo ciò che si legge dopo.
  const stati6 = (se, soloTesto) => {
    const nodi = { ...content.nodi };
    const episodi = Array.from({ length: 6 }, (_, i) => {
      nodi['q' + i] = { tipo: 'scelta', testo: ['x'], prossimo: 'c2_mappa', opzioni: [
        { id: 'a', etichetta: 'a', effetti: [{ qualita: ['paura', 1] }, { qualita: ['banda', 1] }] },
        { id: 'b', etichetta: 'b', effetti: [{ qualita: ['testa', 1] }, { qualita: ['cuore', -1] }] }] };
      return { id: 'e' + i, titolo: 'E', vai: 'q' + i };
    });
    const prossimo = soloTesto ? 'c2_fine_corta' : [{ se, vai: 'c2_fine' }, { vai: 'c2_fine_corta' }];
    nodi.c2_mappa = { ...nodi.c2_mappa, episodi, prossimo };
    nodi.c2_fine_corta = { ...nodi.c2_fine_corta, testo: ['x', { se, testo: 'y' }] };
    const e = esplora({ ...content, nodi }, 'c2');
    assert.strictEqual(e.errori.size, 0);
    return e.stati;
  };
  const nessuna = stati6({ flag: 'mai' });
  assert.strictEqual(stati6({ qualita: ['ombra', '>=', 3] }) <= 2 * nessuna, true); // letta, ma nessuno la muove: solo la classe
  assert.strictEqual(stati6({ qualita: ['paura', '>=', 20] }), nessuna);            // fuori portata: non si distingue niente
  assert.ok(stati6({ qualita: ['paura', '>=', 3] }) > nessuna);                     // in bilico: conta il valore
  assert.strictEqual(stati6({ qualita: ['paura', '>=', 3] }, true), stati6({ flag: 'mai' }, true)); // sceglie solo un paragrafo
});

// La riduzione degli stati non deve nascondere rami: si confronta con una ricerca senza riduzione.
prova('qualità: gli stati confusi dal playtest sono davvero uguali', () => {
  const nodi = {};
  const passo = (id, prossimo, delta, se) => {
    nodi[id] = { tipo: 'scelta', testo: ['x'], prossimo, opzioni: [
      { id: 'su', etichetta: 'su', effetti: [{ qualita: ['paura', delta] }] },
      { id: 'giu', etichetta: 'giu', effetti: [{ qualita: ['paura', -1] }] },
      { id: 'fermo', etichetta: 'fermo' }, ...(se ? [{ id: 'segreto', etichetta: 's', se }] : [])] };
  };
  passo('apertura', 'n1', 1);
  passo('n1', 'n2', 2, { qualita: ['paura', '>=', 3] });
  passo('n2', 'n3', 1, { qualita: ['paura', '<=', 0] });
  passo('n3', 'n4', 1, { qualita: ['paura', '>', 5] });
  nodi.n4 = { tipo: 'narrazione', testo: ['x'], prossimo: [{ se: { qualita: ['paura', '>=', 7] }, vai: 'f1' }, { se: { qualita: ['paura', '<', 1] }, vai: 'f2' }, { vai: 'f3' }] };
  for (const f of ['f1', 'f2', 'f3']) nodi[f] = { tipo: 'fine', testo: ['x'] };
  const c = { ...content, nodi };
  const r = esplora(c, 'c1');
  assert.strictEqual(r.errori.size, 0);

  const offerte = new Set();
  const finali = new Set();
  const visti = new Set();
  const coda = [0, 2].flatMap((n) => [conQualita(gioca([], c), { paura: n })]); // i valori dei tre profili nel capitolo 1
  while (coda.length) {
    const s = coda.pop();
    const k = JSON.stringify([s.nodo, s.fase, s.qualita]);
    if (visti.has(k)) continue;
    visti.add(k);
    const v = vista(s, c);
    if (v.fine) finali.add(s.nodo);
    (v.opzioni || []).forEach((o) => { offerte.add(`${s.nodo}/scelta/${o.id}`); coda.push(Engine.agisci(c, s, scegli(o.id))); });
    if (v.continua) coda.push(Engine.agisci(c, s, continua));
  }
  assert.deepStrictEqual([...r.offerte].sort(), [...offerte].sort());
  assert.deepStrictEqual([...r.finali].sort(), [...finali].sort());
  assert.ok(r.stati < visti.size, `${r.stati} contro ${visti.size}`);
});

prova('qualità: il validatore', () => {
  const con = (cambia, esito, messaggio) => {
    const r = valida(cambia);
    assert.strictEqual(r.esito, esito, messaggio + '\n' + r.testo.replace(/avviso: file .*\n/g, ''));
    assert.ok(messaggio.test(r.testo), messaggio + ' ' + r.testo.replace(/avviso: file .*\n/g, ''));
  };
  const buona = valida((m) => m).testo;
  assert.ok(!/fuori misura|senza uscita|avviso: nodi\.bivio/.test(buona), buona);
  con((m, n) => { n.c2_rancio.opzioni[2].se = { qualita: ['boh', '>=', 3] }; }, 1, /qualità "boh" inesistente/);
  con((m, n) => { n.c2_rancio.opzioni[2].se = { qualita: ['paura', '==', 3] }; }, 1, /valore "==" non ammesso/);
  con((m, n) => { n.c2_rancio.opzioni[2].effetti = [{ qualita: ['paura', 0.5] }]; }, 1, /numero intero diverso da zero/);
  con((m, n) => { n.c2_rancio.opzioni[2].effetti = [{ qualita: ['paura', 3] }]; }, 0, /avviso: .*3 è troppo/);
  // Soglie: nel capitolo 2 alta >= 3, bassa <= 0; gli stessi tagli scritti in altro modo vanno bene.
  con((m, n) => { n.c2_rancio.opzioni[2].se = { qualita: ['paura', '>=', 4] }; }, 0, /">= 4" fuori misura: nel capitolo c2 alta è ">= 3", bassa è "<= 0"/);
  for (const se of ["['paura', '>', 2]", "['paura', '<', 3]", "['paura', '>=', 1]", "['paura', '<=', 0]"]) {
    const { testo } = valida(`(m, n) => { n.c2_rancio.opzioni[2].se = { qualita: ${se} }; }`);
    assert.ok(!/fuori misura/.test(testo), se + testo);
  }
  // L'unica uscita non può dipendere da una qualità…
  con((m, n) => { n.c2_registro.opzioni = [{ id: 'x', etichetta: 'x', se: { qualita: ['paura', '>=', 3] } }]; }, 1, /c2_registro\.opzioni: con paura 2 non resta niente/);
  con((m, n) => { n.pecore.rapporto.risposte = [
    { id: 'a', detto: 'verita', etichetta: 'a', testo: ['x'], se: { fatto: ['pecore', 'obbedito'] } },
    { id: 'b', detto: 'bugia', etichetta: 'b', testo: ['x'], se: { tutti: [{ fatto: ['pecore', 'disobbedito'] }, { qualita: ['testa', '>=', 2] }] } }]; }, 1, /pecore\.rapporto\.risposte: con testa 1/);
  // … ma due metà che si completano sì, e anche i fatti di cui uno c'è sempre.
  con((m, n) => { n.c2_registro.opzioni = [{ id: 'x', etichetta: 'x', se: { qualita: ['paura', '>=', 3] } }, { id: 'y', etichetta: 'y', se: { qualita: ['paura', '<', 3] } }]; }, 0, /errori: 0/);
  con((m, n) => { n.pecore.rapporto.risposte.push({ id: 'q', detto: 'mezza', etichetta: 'q', testo: ['x'], se: { qualita: ['testa', '>=', 2] } }); }, 0, /errori: 0/);
  // Con due flag non si può sapere se uno c'è sempre: avviso, e decide il playtest.
  con((m, n) => { n.c2_registro.opzioni = [{ id: 'x', etichetta: 'x', se: { flag: 'visto' } }, { id: 'y', etichetta: 'y', se: { qualita: ['paura', '<', 3] } }]; }, 0, /avviso: .*forse senza uscita/);
  // Episodi obbligati.
  con((m) => { m.episodi[0].se = { qualita: ['paura', '>=', 3] }; }, 1, /c2_ep_rancio: obbligato, ma con paura 2 non c'è/);
  con((m) => {
    m.episodi[0].se = { qualita: ['paura', '>=', 3] };
    Object.assign(m.episodi[4], { obbligato: true, se: { qualita: ['paura', '<', 3] } });
  }, 0, /errori: 0/);
  // Scelte che non cambiano niente.
  con((m, n) => { n.c2_rancio.opzioni[0].effetti = []; }, 0, /avviso: nodi\.c2_rancio\.opzioni\[0\] \("dividi"\): scelta che non cambia niente/);
  con('(m, n, c) => { delete c.meta.qualita; }', 1, /meta\.qualita: manca/);
  con('(m, n, c) => { delete c.meta.qualita.ombra.su; }', 1, /meta\.qualita\.ombra\.su: manca/);
});

// js/content.js come nel browser: solo `window`, i capitoli registrati dopo.
function registro() {
  const window = {};
  const file = path.join(__dirname, '../js/content.js');
  vm.runInNewContext(fs.readFileSync(file, 'utf8'), { window });
  return window.BRIGANTI;
}
const parte = (n, altro = {}) => ({
  capitolo: { id: 'c' + n, numero: n, titolo: 'T' + n, periodo: 'p', inizio: `c${n}_a` },
  nodi: { [`c${n}_a`]: { tipo: 'fine', testo: ['x'], capitolo_successivo: 'c' + (n + 1) } }, ...altro
});

prova('registro dei capitoli', () => {
  const B = registro();
  const unito = B.content;
  assert.throws(() => Engine.nuovaPartita(unito), /Nessun capitolo/);
  B.registra(parte(2, { persone: { zio: {} }, tratti: { t: {} }, archivio: { a: {} }, schede: { s: {} } }));
  assert.ok(!('prossimo_capitolo' in Engine.vista(unito, Engine.nuovaPartita(unito))));
  B.registra(parte(1));
  assert.strictEqual(B.content, unito); // stesso oggetto, riempito
  assert.strictEqual(unito.meta.capitoli.map((c) => c.id).join(), 'c1,c2');
  assert.strictEqual(unito.meta.inizio, 'c1_a');
  const v = Engine.vista(unito, Engine.nuovaPartita(unito));
  assert.strictEqual(v.prossimo_capitolo.id, 'c2');
  assert.strictEqual(v.capitolo.id, 'c1'); // la mappa si rifà quando arriva un capitolo

  const prima = JSON.stringify(unito);
  const no = (p, messaggio) => assert.throws(() => B.registra(p), (e) => messaggio.test(e.message));
  for (const [sezione, id] of [['persone', 'zio'], ['tratti', 't'], ['archivio', 'a'], ['schede', 's']]) {
    no(parte(3, { [sezione]: { [id]: {} } }), new RegExp(`già presenti.*${sezione}\\.${id}`));
  }
  no(parte(3, { nodi: { ...parte(3).nodi, c1_a: {} } }), /già presenti.*nodi\.c1_a/);
  no(parte(1), /id già registrato/);
  no({ ...parte(3), capitolo: { ...parte(3).capitolo, numero: 2 } }, /il numero 2 è già/);
  no({ ...parte(3), nodi: {} }, /nodo d'inizio/);
  no({}, /manca «capitolo»/);
  assert.strictEqual(JSON.stringify(unito), prima); // una parte rifiutata non lascia tracce
});

// Il playtest deve accorgersi dei contenuti rotti.
prova('il playtest trova i difetti', () => {
  const con = (nodi) => [...esplora({ ...content, nodi: { ...content.nodi, ...nodi } }).errori.keys()].join('\n');
  assert.strictEqual(con({}), '');
  assert.match(con({ bivio: { tipo: 'scelta', testo: [], opzioni: [{ id: 'x', etichetta: 'x', se: { flag: 'mai' } }] } }), /vicolo cieco/);
  assert.match(con({ bivio: { tipo: 'narrazione', testo: ['x'], prossimo: 'apertura' } }), /nessun finale/);
  assert.match(con({ bivio: { tipo: 'narrazione', testo: ['x'], prossimo: 'boh' } }), /non ha «boh»/);
  assert.match(con({ fiume: { ...content.nodi.fiume, compiti: content.nodi.fiume.compiti.map(({ frase, ...c }) => c) } }), /battuta incompleta/);
  assert.match([...esplora(content, 'c1', { maxStati: 5 }).errori.keys()].join(), /interrotta a 5/);

  // Un vicolo cieco che esiste solo per chi eredita: dallo stato vuoto non si vede.
  const opzioni = [{ id: 'x', etichetta: 'x', se: { non: { scelto: ['bivio', 'impara'] } } }];
  const chiuso = { ...content, nodi: { ...content.nodi, c2_registro: { ...content.nodi.c2_registro, opzioni } } };
  assert.strictEqual(esplora(chiuso, 'c2').errori.size, 0);
  assert.match([...partiteIntere(chiuso).errori.keys()].join(), /c2_registro:scelta.*vicolo cieco/);
});

console.log(falliti ? `${falliti} prove fallite` : 'Tutte le prove superate');
process.exitCode = falliti ? 1 : 0;
