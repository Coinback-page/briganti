// Contenuto d'esempio minimo, già unito: il primo capitolo ha un nodo per ogni tipo, il
// secondo prova passaggio, eredità e mappa degli episodi. Si carica al posto di content.js e dei capitoli. Serve a motore, interfaccia
// e validatore. Non è testo del gioco.
(function (root) {
  var B = (root.BRIGANTI = root.BRIGANTI || {});
  B.content = {
    meta: { titolo: 'Briganti', sottotitolo: 'Esempio tecnico', versione: 2, inizio: 'apertura',
            capitoli: [
              { id: 'c1', numero: 1, titolo: 'Prova', sottotitolo: 'Un nodo per tipo', periodo: '1836–1845', inizio: 'apertura', orme: 'scalzo' },
              { id: 'c2', numero: 2, titolo: 'Seconda prova', periodo: '1849', inizio: 'c2_caserma', orme: 'scarpa' }
            ],
            qualita: {
              paura: { nome: 'La paura', livelli: { bassa: 'Paura bassa.', media: 'Paura media.', alta: 'Paura alta.' }, su: 'Più paura.', giu: 'Meno paura.' },
              banda: { nome: 'Gli uomini', livelli: { bassa: 'Banda bassa.', media: 'Banda media.', alta: 'Banda alta.' }, su: 'Più banda.', giu: 'Meno banda.' },
              testa: { nome: 'La testa', livelli: { bassa: 'Testa bassa.', media: 'Testa media.', alta: 'Testa alta.' }, su: 'Più testa.', giu: 'Meno testa.' },
              cuore: { nome: 'Il cuore', livelli: { bassa: 'Cuore basso.', media: 'Cuore medio.', alta: 'Cuore alto.' }, su: 'Più cuore.', giu: 'Meno cuore.' },
              ombra: { nome: 'L\'ombra', livelli: { bassa: 'Ombra corta.', media: 'Ombra media.', alta: 'Ombra lunga.' }, su: 'Più ombra.', giu: 'Meno ombra.' }
            } },
    persone: {
      padre: { nome: 'Francesco, tuo padre', chiamata: 'Tata', ruolo: 'pastore', legame_iniziale: 1,
               impressioni: { bassa: 'Non ti guarda quando parla.', media: 'Ti tratta da figlio, cioè da braccia.', alta: 'Ti parla come a un uomo.' } },
      donato: { nome: 'Donato, tuo fratello', chiamata: 'Donà', ruolo: 'fratello', legame_iniziale: 0,
                impressioni: { bassa: 'Fa di testa sua.', media: 'Ti segue, ma brontola.', alta: 'Farebbe qualunque cosa gli dici.' } },
      michele: { nome: 'Michele, il garzone', chiamata: 'Michè', ruolo: 'garzone', legame_iniziale: 0,
                 impressioni: { bassa: 'Ti evita.', media: 'Ti ascolta.', alta: 'Ti cerca con gli occhi prima di muoversi.' } },
      sergente: { nome: 'Il sergente', chiamata: 'Sergè', ruolo: 'sergente', legame_iniziale: -2,
                  impressioni: { bassa: 'Ti tiene d\'occhio.', media: 'Ti conta con gli altri.', alta: 'Ti chiama per nome.' } }
    },
    tratti: {
      leggere: { nome: 'Sai leggere', descrizione: 'Lo zio ti ha insegnato le lettere.' }
    },
    archivio: {
      arch_prova: { titolo: 'Voce di prova', etichetta: 'inventato',
                    testo: ['Questa voce esiste solo per provare l\'archivio.'], fonti: [] }
    },
    nodi: {
      apertura: { tipo: 'narrazione', luogo: 'Portoferraio', anno: '1902', titolo: 'Prova',
                  testo: ['Primo paragrafo, con una parola in *corsivo*.', 'Secondo paragrafo.'],
                  effetti: [{ memoria: 'Hai cominciato a raccontare.' }], prossimo: 'bivio' },
      bivio: { tipo: 'scelta', testo: ['Lo zio ti mostra un libro.'],
               opzioni: [
                 { id: 'impara', etichetta: 'Ti siedi e impari', testo: ['Impari le lettere.'], effetti: [{ tratto: 'leggere' }, { qualita: ['testa', 1] }] },
                 { id: 'scappa', etichetta: 'Scappi a giocare', effetti: [{ flag: 'ignorante' }, { qualita: ['ombra', 1] }] }
               ], prossimo: 'pecore' },
      pecore: { tipo: 'ordine_ricevuto', da: 'padre', luogo: 'Rionero', anno: '1836',
                testo: ['È l\'alba.', { se: { tratto: 'leggere' }, testo: 'Hai ancora le lettere in testa.' }],
                ordine: 'Porta le pecore al fosso, e non passare per la terra del signore.',
                esecuzioni: [
                  { id: 'fosso', fatto: 'obbedito', etichetta: 'Fai il giro lungo', testo: ['Arrivi tardi, ma senza guai.'] },
                  { id: 'taglia', fatto: 'disobbedito', etichetta: 'Tagli per la terra del signore', testo: ['Fai prima. Qualcuno ti ha visto.'], effetti: [{ flag: 'visto' }] }
                ],
                rapporto: { domanda: 'Sei passato per il fosso?',
                  risposte: [
                    { id: 'si_vero', detto: 'verita', etichetta: '«Sì, tata.»', se: { fatto: ['pecore', 'obbedito'] }, testo: ['Annuisce.'], effetti: [{ legame: ['padre', 1] }] },
                    { id: 'no_vero', detto: 'verita', etichetta: '«No. Ho tagliato.»', se: { fatto: ['pecore', 'disobbedito'] }, testo: ['Ti dà uno schiaffo, poi tace.'] },
                    { id: 'si_falso', detto: 'bugia', etichetta: '«Sì, tata.»', se: { fatto: ['pecore', 'disobbedito'] }, testo: ['Annuisce. Per ora.'], effetti: [{ flag: 'bugia_padre' }, { qualita: ['ombra', 1] }] }
                  ] },
                prossimo: 'fiume' },
      fiume: { tipo: 'ordine_dato', luogo: 'Ofanto', anno: '1845',
               testo: ['Un uomo è caduto nel fiume. Siete in tre.'],
               persone: ['donato', 'michele', 'io'],
               compiti: [
                 { id: 'acqua', etichetta: 'entrare in acqua', frase: 'entri in acqua', frase_io: 'entro in acqua', unico: true },
                 { id: 'corda', etichetta: 'tenere la corda', frase: 'tieni la corda', frase_io: 'tengo la corda' },
                 { id: 'aiuto', etichetta: 'correre a chiamare gente', frase: 'corri alla masseria e chiami gente', frase_io: 'corro alla masseria', solo: ['donato', 'michele'] }
               ],
               modi: [
                 { id: 'svelto', etichetta: 'in fretta', frase: 'e svelto' },
                 { id: 'piano', etichetta: 'con giudizio', frase: 'e bada a te' }
               ],
               obbligatori: ['acqua'],
               repliche: { donato: { acqua: '«Io non so nuotare.»' }, michele: { aiuto: '«Vado.»' } },
               esiti: [
                 { se: { assegna: { io: 'acqua', donato: 'corda' } }, testo: ['Lo tiri fuori tu.'], effetti: [{ flag: 'salvato_da_te' }, { legame: ['donato', 1] }, { qualita: ['cuore', 1] }, { qualita: ['banda', 2] }] },
                 { se: { assegna: { donato: 'acqua' } }, testo: ['Donato va sotto. Lo ripescate in due.'], effetti: [{ legame: ['donato', -2] }] },
                 { testo: ['In qualche modo l\'uomo esce vivo.'] }
               ],
               prossimo: 'versioni' },
      versioni: { tipo: 'carte', titolo: 'Chi lo ha salvato',
                  intro: ['Tre modi di raccontarla.'],
                  voci: [
                    { chi: 'Tu, da vecchio', tono: 'indulgente', etichetta: 'controverso', testo: ['Lo salvai io.', { se: { non: { flag: 'salvato_da_te' } }, testo: 'O così mi piace ricordarla.' }] },
                    { chi: 'Il salvato', tono: 'neutro', etichetta: 'inventato', testo: ['Ricordo solo l\'acqua.'] }
                  ],
                  sblocca: ['arch_prova'],
                  prossimo: [{ se: { flag: 'bugia_padre' }, vai: 'fine_bugia' }, { vai: 'fine_liscia' }] },
      fine_bugia: { tipo: 'fine', capitolo_successivo: 'c2', titolo: 'Fine della prova', testo: ['La bugia a tuo padre resta lì.'] },
      fine_liscia: { tipo: 'fine', capitolo_successivo: 'c2', titolo: 'Fine della prova', testo: ['Niente da nascondere.', { se: { qualita: ['ombra', '>=', 2] }, testo: 'O quasi.' }] },

      // Capitolo 2: ciò che si eredita ha sempre un'alternativa senza condizione.
      c2_caserma: { tipo: 'narrazione', luogo: 'Napoli', anno: '1849', titolo: 'La caserma',
                    testo: ['Una camerata lunga.', { se: { ordinato: ['fiume', 'io', 'acqua'] }, testo: 'Pensi ancora all\'acqua del fiume.' }],
                    effetti: [{ incontra: 'sergente' }], prossimo: 'c2_registro' },
      c2_registro: { tipo: 'scelta', testo: ['Il sergente vuole una firma.'],
                     opzioni: [
                       { id: 'croce', etichetta: 'Fai una croce', testo: ['Una croce come le altre.'] },
                       { id: 'firma', etichetta: 'Scrivi il tuo nome', se: { tratto: 'leggere' }, testo: ['Il sergente alza gli occhi.'], effetti: [{ legame: ['sergente', 1] }] }
                     ], prossimo: 'c2_mappa' },
      // Una mappa: due radici, un ramo di due rami, un episodio che c'è solo per chi sa leggere.
      c2_mappa: { tipo: 'mappa', luogo: 'Portoferraio', anno: '1902', titolo: 'Gli anni da soldato',
                  testo: ['Il signore gira pagina. «E in caserma?»',
                          { se: { episodio: 'c2_ep_rancio' }, testo: 'Del rancio ha già scritto.' }],
                  effetti: [{ legame: ['sergente', 1] }],
                  episodi: [
                    { id: 'c2_ep_rancio', titolo: 'Il rancio', nota: 'Una gavetta in due', vai: 'c2_rancio', obbligato: true },
                    { id: 'c2_ep_guardia', titolo: 'La guardia di notte', vai: 'c2_guardia', dopo: ['c2_ep_rancio'] },
                    { id: 'c2_ep_lettera', titolo: 'Una lettera da casa', vai: 'c2_lettera', dopo: ['c2_ep_rancio'], se: { tratto: 'leggere' } },
                    { id: 'c2_ep_congedo', titolo: 'Il congedo', vai: 'c2_congedo', dopo: ['c2_ep_guardia', 'c2_ep_lettera'] },
                    { id: 'c2_ep_mare', titolo: 'Il mare', vai: 'c2_mare' }
                  ],
                  esci: 'Basta con la caserma', prossimo: [{ se: { episodio: 'c2_ep_congedo' }, vai: 'c2_fine' }, { vai: 'c2_fine_corta' }] },
      c2_rancio: { tipo: 'scelta', testo: ['La gavetta è una, voi siete due.'],
                   opzioni: [
                     { id: 'dividi', etichetta: 'La dividi', effetti: [{ flag: 'c2_diviso' }] },
                     { id: 'tieni', etichetta: 'La tieni per te', effetti: [{ qualita: ['cuore', -1] }, { qualita: ['paura', 1] }] },
                     { id: 'comanda', etichetta: 'La fai portare a un altro', se: { qualita: ['paura', '>=', 3] }, effetti: [{ qualita: ['paura', 1] }] }
                   ], prossimo: 'c2_rancio_dopo' },
      c2_rancio_dopo: { tipo: 'narrazione', testo: ['Si lava la gavetta.', { se: { flag: 'c2_diviso' }, testo: 'In due si fa prima.' }], prossimo: 'c2_mappa' },
      c2_guardia: { tipo: 'narrazione', testo: ['La notte non passa.'], prossimo: 'c2_mappa' },
      c2_lettera: { tipo: 'narrazione', testo: ['La leggi due volte.'], prossimo: 'c2_mappa' },
      c2_congedo: { tipo: 'narrazione', testo: ['Un foglio col bollo.'], prossimo: 'c2_mappa' },
      c2_mare: { tipo: 'narrazione', testo: ['Non l\'avevi mai visto.'], prossimo: 'c2_mappa' },
      c2_fine_corta: { tipo: 'fine', titolo: 'Fine della seconda prova', testo: ['Il signore chiude il quaderno a metà.'] },
      c2_fine: { tipo: 'fine', titolo: 'Fine della seconda prova', testo: ['Si spegne il lume.'] }
    }
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = B.content;
})(typeof window !== 'undefined' ? window : globalThis);
