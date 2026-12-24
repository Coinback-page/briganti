# Disegnare per Briganti

Le immagini sono SVG generati da script Node, senza dipendenze. Si dipinge in grigi opachi, dal fondo verso il primo piano (il bianco è la carta, cioè la gomma). Alla fine un filtro trasforma lo scuro in carboncino su fondo trasparente e sfuma i bordi.

## Regole di lavoro

- Lavora solo in file tuoi: `cN_vignette.js` e `cN_schede.js`. **Non toccare** `lib.js`, `fig.js`, `scene.js`, `schede*.js` né i file degli altri capitoli: altri disegnatori li usano nello stesso momento. Se ti serve una funzione nuova, scrivila nel tuo file.
- L'elenco dei disegni è in `docs/immagini_cN.md`. Prima di disegnare leggi in `js/capitoli/cN.js` il nodo o la scheda: lato di una ferita, età, oggetti e luce devono tornare col testo.
- Uscite: `img/vignette/<nome>.svg` (1600×900, meglio sotto i 60 KB) e `img/schede/<id>.svg` (800×800, sotto i 40 KB).
- Finito il lavoro, aggiungi le righe a `docs/immagini.md` in una sezione «Capitolo N», senza riscrivere il resto del file.

## Esempio minimo

Salva come `tools/vignette/cN_vignette.js` e lancia `node tools/vignette/cN_vignette.js`:

<!-- esempio -->
```js
const path = require('path'), L = require('./lib'), F = require('./fig');
const { at, flat, shape, line, smudge, group, render, reset } = L;
const V = {};
V.cN_prova = () => {
  // fondo: tinta + tratteggio largo, poi sbavature col dito
  flat('0,0 1600,0 1600,640 0,640', { t: .2, o: 0, h: { a: 84, gap: 30, w: 30, t: .15 } });
  flat('0,640 1600,640 1600,900 0,900', { t: .4, o: 0, h: { a: 2, gap: 26, w: 20, t: .3 } });
  smudge(250, 250, 400, 300, .5);                 // ombra
  smudge(800, 420, 420, 300, .6, { rub: true });  // gomma: luce dietro la figura
  smudge(800, 806, 160, 20, .8);                  // ombra a terra
  // figura: origine ai piedi, 1 unità = 1 cm, guarda a destra
  group(6, () => at(800, 800, 3, () => F.sideMan({ hat: 'cone', beard: 'dark' })));
  return ['Titolo breve', 'Descrizione: la stessa frase del testo alt.'];
};
if (require.main === module) {
  const dir = path.join(__dirname, '../../img/vignette'), tutte = Object.keys(V), chi = process.argv.slice(2);
  for (const n of chi.length ? chi : tutte) {
    reset(100 + tutte.indexOf(n) * 37);           // seme fisso: il disegno non cambia a ogni giro
    const [titolo, desc] = V[n]();
    render(n, titolo, desc, { dir });
  }
}
```

Per una **scheda** cambia la cartella (`img/schede`) e la chiamata finale: `render(n, titolo, desc, { w: 800, h: 800, edge: 44, N: 8, M: 8, dir })`. Un ritratto si fa col corredo di `schede.js`:

```js
const { L, wash, T, body, head } = require('./schede');
L.reset(1);                                       // sempre prima di disegnare
wash('70,80 730,80 730,740 70,740', .3, 80);      // ombra del fondo
L.at(390, 400, 2.6, () => { body(T(.6)); head({ hair: 'dark', beard: 'must' }); });
L.render('cN_ritratto', 'Titolo', 'Descrizione.', { w: 800, h: 800, edge: 44, N: 8, M: 8, dir: require('path').join(__dirname, '../../img/schede') });
```

Esempi completi: `c9_vignette.js` e `c9_schede.js`.

## Le funzioni che contano

**Punti.** `'x,y x,y! x,y'`: linea curva; `!` fa uno spigolo. Per `limb` e `sleeve` ogni punto è `x,y,raggio`. Vanno bene anche gli array `[[x,y],…]`.

**`lib.js`**

| Funzione | A che serve |
| --- | --- |
| `shape(p,o)` / `flat(p,o)` | forma chiusa curva / poligono a spigoli |
| `limb(p,o)` | arto, ramo, bastone: spessore variabile |
| `sleeve(p,o)` | come `limb`, ma senza contorno sulla spalla |
| `ell(x,y,a,b,o,rot)`, `rect(x,y,w,h,o)` | ellisse, rettangolo |
| `line(p,spessore,tono,opacità)`, `lines([…],…)`, `seg(x,y,X,Y,…)` | segni |
| `cut(p,spessore,opacità)` | segno di gomma |
| `smudge(x,y,a,b,forza,{rub,rot})` | sbavatura scura; con `rub:true` schiarisce |
| `soft(fn)` | masse sfocate: ombre di un volto, di una stoffa |
| `group(alone,fn)` | figura con un alone di carta che la stacca dal fondo |
| `at(x,y,scala,fn,{flip,rot})` | sposta, scala, specchia, ruota; si può annidare |

Opzioni `o`: `t` tinta da 0 (carta) a .93 (nero), assente = senza riempimento; `o` spessore del contorno, 0 = nessuno; `h` tratteggio, uno o più `{a: angolo, gap: passo, w: spessore, t: opacità, r:[da,a], v:[da,a]}` (`r` e `v` lo limitano a una parte della larghezza o dell'altezza).

**`fig.js`**, figure intere per le vignette (scala 2,5–3,5 in primo piano, sotto 1,5 da lontano): `sideMan`, `backMan`, `woman`, `seated` (origine all'anca), `half` (busto dietro un tavolo), `gendarme`, `sheep`, `dog`. Cappelli: `cone, top, cap, bicorne, shako`; barbe: `white, dark, whisk, mous`. Per un ragazzo `hs: 1.2` e scala più piccola.

**`schede.js`**, ritratti di tre quarti: `head({hair, hat, beard, old, gaunt, boy, glass})`, `body`, `hand(x,y,rot,scala,flip)`, `T(tono)` per la stoffa. Si può caricare con `require`: disegna solo se lanciato da solo.

## Stile

- **Carta e carboncino.** Un solo colore, fondo trasparente, bordi che si perdono. Niente cornici, scritte leggibili, font, file esterni.
- **Prima le masse, poi i segni.** Tre o quattro tinte ben separate; i dettagli solo dove deve cadere l'occhio. Chiaro su scuro o scuro su chiaro: un oggetto nero su fondo nero sparisce, quindi prima schiarisci con `smudge(…,{rub:true})`.
- **Una cosa per immagine.** Si deve capire a 400 px (vignetta) e a 240 px (scheda).
- **Figure per posa e sagoma**, non per espressione. Niente caricature, facce «da cattivo», eroi in posa, folclore. La violenza non si mostra.
- **Persone reali:** ritratto d'invenzione, mai copiato da una foto. Se la scheda chiede oggetti, niente figura.
- **Trappole già viste:** righe fitte su stoffa chiara sembrano una maglia a righe (tieni `t` ≤ .06 nelle camicie); un cappello sopra una giacca appesa sembra una persona; un arco con la croce sembra una lapide; un braccio alzato accanto alla testa sembra capelli; una mano davanti al viso lo cancella; `group` schiarisce anche l'interno degli anelli (catene, ceppi).

## Riconoscere Carmine

| Età | Come si disegna |
| --- | --- |
| Ragazzo (cap. 1) | `boy: true`, capelli scuri arruffati (`shag`), niente barba, camicia chiara, piedi scalzi, più piccolo degli adulti |
| Soldato | robusto, capelli scuri corti, al massimo i baffi, divisa |
| Capobanda | **barba scura piena e lunga**, baffi, cappello floscio a tesa stretta un po' inclinato, giacca aperta a risvolti larghi sul panciotto abbottonato. La barba lunga è `beards.lunga`, aggiunta da `c9_vignette.js`: per usarla copiane la definizione nel tuo file |
| Processo e condanna (cap. 9, 1872–74) | stessa barba scura, giacca povera, senza cappello |
| Santo Stefano (1886) | rasato, capelli cortissimi, tempie alte, guance scavate, divisa a righe |
| Vecchio (Portoferraio) | barba bianca, berretto morbido, divisa a righe: lo stesso di `portoferraio.svg` e `c9_quaderno.svg` |

Il riferimento per l'aspetto è in `img/epoca/` (`crocco_ritratto.jpg`, `crocco_schizzo_penta.jpg`): guardalo, non ricalcarlo.

## Controllare

Va guardata **ogni** immagine, rasterizzata sul colore della carta: il codice non dice se una mano sembra un pesce. Da una cartella temporanea:

```sh
R=/percorso/di/briganti
echo "<body style='margin:0;background:#efe6d2'><img src='file://$R/img/vignette/cN_prova.svg' width=1600><img src='file://$R/img/vignette/cN_prova.svg' width=400>" > v.html
google-chrome --headless=new --hide-scrollbars --allow-file-access-from-files --window-size=1600,1300 --screenshot=v.png "file://$PWD/v.html"
```

(La finestra dev'essere più alta dell'immagine: Chrome ne taglia il fondo.) Apri `v.png` e chiediti: chi non ha letto il testo capisce la scena? Contraddice il testo? Mani e volti reggono da vicino? Per le schede usa 800 e 240 px.

Alla fine `node tools/validate.js`: nessun file mancante per il tuo capitolo.
