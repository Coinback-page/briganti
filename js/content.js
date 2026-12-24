// Registro dei contenuti: unisce i capitoli (js/capitoli/c1.js … c9.js) in BRIGANTI.content.
// Nel browser i capitoli sono <script> dopo questo file; in node li carica da sé.
(function (root) {
  'use strict';
  var B = (root.BRIGANTI = root.BRIGANTI || {});
  var SEZIONI = ['persone', 'tratti', 'archivio', 'schede', 'nodi'];

  // Sempre lo stesso oggetto: si riempie a ogni `registra`.
  var content = {
    meta: {
      titolo: 'Briganti',
      sottotitolo: 'Vita di Carmine Crocco, raccontata da lui e da altri',
      versione: 2,
      inizio: null,
      capitoli: [],
      // Le qualità (v2.2): come il vecchio si vede. `su` e `giu` sono le righe che
      // compaiono sotto il testo quando una scelta le sposta.
      qualita: {
        paura: {
          nome: 'La paura che facevo',
          livelli: {
            bassa: 'Passavo, e i cani continuavano a dormire.',
            media: 'Quando entravo abbassavano la voce. Non tutti.',
            alta: 'Bastava il nome, e chiudevano le porte.'
          },
          su: 'Mi temevano un po\' di più.',
          giu: 'Quella volta feci meno paura.'
        },
        banda: {
          nome: 'I miei uomini',
          livelli: {
            bassa: 'Mi stavano vicino finché c\'era da mangiare.',
            media: 'Venivano con me, ma si guardavano indietro.',
            alta: 'Dicevo un posto, e non chiedevano quanto era lontano.'
          },
          su: 'I miei mi si fecero più vicini.',
          giu: 'Qualcuno dei miei guardò da un\'altra parte.'
        },
        testa: {
          nome: 'La testa',
          livelli: {
            bassa: 'Prima facevo, poi pensavo, se avanzava tempo.',
            media: 'I conti li sapevo fare. Qualcuno lo sbagliai.',
            alta: 'Guardavo una strada e vedevo già chi ci stava nascosto.'
          },
          su: 'Quella volta ragionai.',
          giu: 'Quella volta la testa non la usai.'
        },
        cuore: {
          nome: 'Il cuore',
          livelli: {
            bassa: 'Lo tenevo chiuso, e a tenerlo chiuso si è seccato.',
            media: 'Ce l\'avevo. Non sempre gli davo retta.',
            alta: 'Mi facevano pena anche quelli che non dovevano.'
          },
          su: 'Un po\' di cuore ce lo misi.',
          giu: 'Il cuore mi si fece più duro.'
        },
        ombra: {
          nome: 'L\'ombra',
          livelli: {
            bassa: 'È lunga quanto me. Quello che dico, più o meno, fu.',
            media: 'È più lunga di me. Dove non ricordo, ci metto del mio.',
            alta: 'È molto più grande di me. Di quello che fui, lì sotto, si vede poco.'
          },
          su: 'L\'ombra si allunga.',
          giu: 'L\'ombra si accorcia.'
        }
      }
    },
    persone: {}, tratti: {}, archivio: {}, schede: {}, nodi: {}
  };

  function ha(oggetto, chiave) {
    return Object.prototype.hasOwnProperty.call(oggetto, chiave);
  }

  // Controlla tutto prima di toccare il contenuto: una parte rifiutata non lascia tracce.
  function registra(parte) {
    var capitolo = parte && parte.capitolo;
    if (!capitolo || !capitolo.id || typeof capitolo.numero !== 'number') {
      throw new Error('registra: manca «capitolo» con «id» e «numero».');
    }
    var dove = 'Capitolo «' + capitolo.id + '»: ';
    content.meta.capitoli.forEach(function (altro) {
      if (altro.id === capitolo.id) throw new Error(dove + 'id già registrato.');
      if (altro.numero === capitolo.numero) {
        throw new Error(dove + 'il numero ' + capitolo.numero + ' è già del capitolo «' + altro.id + '».');
      }
    });
    if (!parte.nodi || !ha(parte.nodi, capitolo.inizio)) {
      throw new Error(dove + 'il nodo d\'inizio «' + capitolo.inizio + '» non è tra i suoi nodi.');
    }
    var doppi = [];
    SEZIONI.forEach(function (sezione) {
      Object.keys(parte[sezione] || {}).forEach(function (id) {
        if (ha(content[sezione], id)) doppi.push(sezione + '.' + id);
      });
    });
    if (doppi.length) throw new Error(dove + 'id già presenti nel gioco: ' + doppi.join(', ') + '.');

    SEZIONI.forEach(function (sezione) {
      Object.keys(parte[sezione] || {}).forEach(function (id) {
        content[sezione][id] = parte[sezione][id];
      });
    });
    content.meta.capitoli.push(capitolo);
    content.meta.capitoli.sort(function (a, b) { return a.numero - b.numero; });
    content.meta.inizio = content.meta.capitoli[0].inizio;
  }

  B.content = content;
  B.registra = registra;

  if (typeof module !== 'undefined' && module.exports) {
    var fs = require('fs');
    var path = require('path');
    var cartella = path.join(__dirname, 'capitoli');
    var numero = function (nome) { return Number(nome.match(/\d+/)[0]); };
    fs.readdirSync(cartella)
      .filter(function (nome) { return /^c\d+\.js$/.test(nome); })
      .sort(function (a, b) { return numero(a) - numero(b); })
      .forEach(function (nome) {
        try {
          require(path.join(cartella, nome));
        } catch (e) {
          e.message = 'js/capitoli/' + nome + ': ' + e.message;
          throw e;
        }
      });
    module.exports = content;
  }
})(typeof window !== 'undefined' ? window : globalThis);
