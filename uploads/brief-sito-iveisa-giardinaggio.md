# BRIEF DI BUILD — Sito "Iveisa Giardinaggio"

**Documento autosufficiente.** Contiene tutto ciò che serve per costruire il sito: contesto, struttura, copy definitivo, piano di conversione, checklist SEO e vincoli tecnici. Chi esegue non ha bisogno di altro contesto. Il copy va usato così com'è (salvo micro-aggiustamenti tipografici), non riscritto.

---

## 0. Contesto essenziale

- **Attività:** "Iveisa Giardinaggio" — manutenzione del verde in Valdelsa (provincia di Siena). Ditta individuale, un solo operatore sul campo. Ragione sociale su fattura: *Iveisa di Andries Ion*, Poggibonsi (SI).
- **Servizi attuali:** taglio erba/prati, siepi, potatura, piantumazione, pulizia aree verdi, smaltimento sfalci a norma. Giardinaggio "da lavoro" (manutenzione), **non** progettazione paesaggistica.
- **Posizionamento (deciso, non rimetterlo in discussione):** non vendiamo "passione per il verde", vendiamo **affidabilità e continuità**. Il problema vero dei clienti con gli artigiani è che non rispondono, non si presentano, non tornano. Prezzo in fascia media-professionale. Prove al posto degli aggettivi: preventivo scritto, fattura, assicurazione, foto a fine intervento.
- **Clienti prioritari:** (1) proprietari di seconde case / case vacanza, (2) agriturismi/B&B/affitti brevi, poi (3) proprietari locali senza tempo e (4) anziani.
- **Zona:** core 0–20 km da Poggibonsi/Colle di Val d'Elsa (Poggibonsi, Colle di Val d'Elsa, San Gimignano, Casole d'Elsa, Monteriggioni, Staggia Senese, Gracciano). Fino a 30 km solo per case vacanza/agriturismi.
- **Tagline ufficiale:** *"Il verde in ordine, senza pensieri."*
- **Canale di contatto principale:** WhatsApp (numero unico). Secondario: telefonata.
- **Stato asset:** foto, video e recensioni **non esistono ancora** → tutto ciò che li riguarda va costruito con placeholder chiari e sostituibili (vedi §6). Il profilo Google Business è in verifica → **il sito resta in locale, non si pubblica e non si linka il profilo Google per ora.**
- **Il sito riguarda solo il giardinaggio.** Nessun riferimento ad altre attività della ditta, in nessuna pagina, meta tag o testo alternativo.

---

## 1. Principi di conversione (fondamenta della build)

Sintesi delle best practice per siti di giardinieri/servizi locali, da rispettare in ogni scelta di layout:

1. **Chiarezza in 2 secondi.** Sopra la piega il visitatore deve capire: cosa facciamo, dove, e come contattarci. Headline con servizio + zona, non "Benvenuti nel nostro sito".
2. **Un solo obiettivo di conversione: il contatto WhatsApp.** Ogni sezione spinge lì. Niente menu dispersivi, niente scelte multiple che paralizzano.
3. **Mobile-first sul serio.** Oltre il 60% delle ricerche locali avviene da telefono. Numero e WhatsApp tappabili ovunque, tap target ≥ 44px, barra CTA fissa in basso su mobile.
4. **Attrito minimo.** Se si usa un form: massimo 3–4 campi (nome, telefono, comune, "di cosa hai bisogno?"). Ma il form è secondario: WhatsApp È il form.
5. **Prova visiva > testo.** Foto prima/dopo con didascalia (comune + tipo di lavoro) valgono più di qualsiasi paragrafo. Recensioni credibili = nome reale + paese.
6. **Rispondere al dubbio silenzioso "ma vieni da me?"** con una sezione zona servita esplicita (lista comuni).
7. **Velocità.** Pagina leggera, immagini ottimizzate e lazy, niente embed pesanti. I secondi di caricamento costano contatti.
8. **Indicazioni di prezzo trasparenti dove possibile** (come funziona il preventivo, cosa include): filtrano i curiosi e qualificano i contatti seri.

---

## 2. Architettura: one-page + fondamenta per crescere

**Scelta: one-page verticale** con navigazione ad ancore. Motivo: un solo operatore, pochi servizi, obiettivo unico (contatto). Un multi-pagina ora diluirebbe e costerebbe manutenzione.

**Ma costruita per crescere:** routing predisposto (anche se oggi c'è una sola route) così da poter aggiungere in futuro pagine per servizio o per comune (SEO locale) senza ristrutturare.

### Ordine delle sezioni (dall'alto in basso)

1. `header` — logo + nav ancore + CTA
2. `hero` — promessa + CTA primaria
3. `trust-bar` — i 4 differenziatori a colpo d'occhio
4. `problema` — il problema del cliente (empatia) e la nostra risposta
5. `servizi` — griglia servizi **(config-driven, vedi §6)**
6. `manutenzione` — l'offerta chiave: manutenzione programmata
7. `seconde-case` — la nicchia: seconde case & agriturismi
8. `come-funziona` — processo in 4 passi
9. `galleria` — prima/dopo **(config-driven + placeholder)**
10. `recensioni` — **(config-driven, visibile con placeholder espliciti)**
11. `zona` — comuni serviti
12. `faq` — 6 domande
13. `cta-finale` — ultima spinta al contatto
14. `footer` — dati legali + contatti

---

## 3. Copy definitivo, sezione per sezione

Regole di voce valide ovunque: calda, rassicurante, alla mano ma professionale. Si parte sempre dal problema del cliente, mai da quanto siamo bravi. **Parole bandite:** professionalità, serietà, puntualità, passione, eccellenza, qualità (come aggettivo vuoto), "soluzioni a 360°", "il tuo partner per". Si dà del "tu" al visitatore. La ditta parla in prima persona plurale ("rispondiamo", "veniamo") — è la voce dell'attività, funziona anche con un solo operatore.

I placeholder sono in `[PARENTESI QUADRE MAIUSCOLE]` e vanno mantenuti come tali nel codice/config finché non arrivano i dati reali.

### 3.1 Header

- Logo/wordmark: **Iveisa Giardinaggio** (testo, finché non c'è il logo definitivo).
- Nav ancore (solo desktop; su mobile menu hamburger o solo CTA): `Servizi · Manutenzione · Come funziona · Zona · Contatti`
- CTA header (sempre visibile): bottone **"Scrivici su WhatsApp"** → link `https://wa.me/[NUMERO_WHATSAPP]?text=[MESSAGGIO_PRECOMPILATO]`
  - Messaggio precompilato suggerito: `Ciao, ho bisogno di un preventivo per il giardino a [comune].`

### 3.2 Hero

- **H1:** `Il giardiniere che risponde, viene, e ti lascia il giardino in ordine.`
- **Sottotitolo:** `Manutenzione del verde a Poggibonsi, Colle di Val d'Elsa e in tutta la Valdelsa. Preventivo scritto entro 24 ore, lavoro in regola con fattura, e le foto del risultato a fine intervento.`
- **CTA primaria:** `Scrivici su WhatsApp` (bottone pieno, dominante)
- **CTA secondaria:** `Chiama: [NUMERO_TELEFONO]` (link `tel:`, stile ghost/outline)
- **Micro-rassicurazione sotto le CTA:** `Rispondiamo in giornata. Il preventivo è gratuito e senza impegno.`
- **Visual:** `[FOTO_HERO — placeholder: un giardino reale curato in Valdelsa, orizzontale, luce naturale. NON foto stock generica, NON immagine AI.]` Finché non esiste, usare un blocco placeholder dichiarato (vedi §6.3), non una foto finta.

### 3.3 Trust bar (subito sotto l'hero)

Quattro voci sintetiche, con icona semplice, in riga (desktop) / 2×2 (mobile):

1. `Preventivo scritto in 24 ore`
2. `Fattura e assicurazione`
3. `Foto a fine intervento`
4. `Valdelsa, entro 20 km`

### 3.4 Sezione "problema" (empatia + promessa)

- **H2:** `Il problema non è trovare un giardiniere. È trovarne uno che risponde.`
- **Corpo:**

> Chi ha un giardino lo sa: il difficile non è il taglio dell'erba, è tutto il resto. Il giardiniere che non richiama. Il preventivo detto a voce e poi "aggiustato" alla fine. L'appuntamento saltato senza una parola. E il giardino che intanto cresce.
>
> Noi lavoriamo al contrario: rispondiamo quando ci scrivi, mettiamo il preventivo per iscritto prima di iniziare, veniamo il giorno concordato, e quando abbiamo finito ti mandiamo le foto del lavoro. Tutto con fattura.
>
> Niente promesse: è semplicemente il nostro modo di lavorare, e lo puoi verificare dal primo messaggio.

- **CTA inline (link testuale):** `Mettici alla prova: scrivici su WhatsApp →`

### 3.5 Servizi — **sezione config-driven (requisito vincolante)**

- **H2:** `Cosa facciamo`
- **Intro (una riga):** `Manutenzione del verde, fatta bene e con costanza. Questi sono gli interventi che copriamo oggi.`

**⚠️ Requisito strutturale esplicito per chi costruisce:** i servizi NON vanno scritti a mano come blocchi JSX/HTML uno per uno. Vanno definiti come **array di dati in un file di configurazione** (es. `src/content/services.ts`) e la sezione si renderizza mappando l'array. Motivo: nel tempo verranno aggiunti nuovi servizi (es. potatura in quota / tree climbing) e deve bastare aggiungere un oggetto all'array, senza toccare il layout. Il layout (griglia di card) deve reggere bene da 4 a 10+ voci senza rotture.

Schema suggerito per ogni voce:

```ts
type Service = {
  id: string;            // slug, usato anche come ancora e per alt-text
  title: string;
  description: string;   // 1–2 frasi, voce del brand
  icon: string;          // nome icona (set semplice, coerente)
  badge?: string;        // es. "Novità" — opzionale
  visible: boolean;      // per preparare voci future senza pubblicarle
};
```

**Contenuto iniziale dell'array (copy definitivo):**

| id | title | description |
|---|---|---|
| `taglio-erba` | Taglio erba e prati | Tagli regolari o di ripristino, con bordi rifiniti e prato lasciato pulito. Anche per prati trascurati da tempo. |
| `siepi` | Siepi | Tosatura e riquadratura di siepi di ogni dimensione, con raccolta completa del materiale. |
| `potatura` | Potatura | Potature di alberi da frutto, ornamentali e arbusti, nel periodo giusto per ogni pianta. |
| `piantumazione` | Piantumazione | Messa a dimora di piante, siepi e alberi, con preparazione del terreno e consigli su cosa attecchisce bene in zona. |
| `pulizia-aree-verdi` | Pulizia aree verdi | Rimessa in ordine di giardini e terreni trascurati: sfalcio, decespugliamento, rimozione di rovi e infestanti. |
| `smaltimento` | Smaltimento sfalci a norma | Portiamo via tutto noi e lo smaltiamo secondo le regole. Il giardino resta pulito, e tu non devi pensare a niente. |

- **Chiusura sezione:** `Non trovi quello che ti serve? Scrivici comunque: se non è un lavoro per noi, te lo diciamo subito e onestamente.`

### 3.6 Manutenzione programmata (offerta chiave — visivamente in evidenza)

Questa è la sezione commercialmente più importante del sito: va trattata come un'offerta distinta, non come un servizio tra gli altri (card grande / sfondo differenziato).

- **Eyebrow:** `La formula che preferiscono i nostri clienti`
- **H2:** `Manutenzione programmata: il giardino in ordine tutto l'anno, senza doverci pensare.`
- **Corpo:**

> Invece di chiamare un giardiniere ogni volta che l'erba è già alta, concordiamo insieme un calendario: noi veniamo quando serve, tu non devi ricordarti di niente.

- **Bullet (4):**
  - `Calendario concordato in base al tuo giardino e alla stagione`
  - `Prezzo definito in anticipo, per iscritto: nessuna sorpresa`
  - `Foto dopo ogni passaggio, anche se non sei in casa`
  - `Priorità sugli interventi extra quando ti servono`
- **CTA:** `Chiedi un preventivo per la manutenzione` (stesso link WhatsApp, messaggio precompilato dedicato: `Ciao, vorrei un preventivo per la manutenzione programmata del giardino a [comune].`)

### 3.7 Seconde case & agriturismi (nicchia)

- **H2:** `Hai una casa in Valdelsa ma vivi altrove? Il giardino è in buone mani.`
- **Corpo:**

> Molti dei giardini che curiamo appartengono a chi in Valdelsa non ci abita tutto l'anno: seconde case, case vacanza, agriturismi e B&B. Per chi è lontano, il problema non è il prezzo: è potersi fidare senza esserci.
>
> Per questo dopo ogni intervento mandiamo un report con le foto del lavoro fatto. Tu vedi il giardino in ordine dal telefono, ovunque sei. E se arrivano ospiti, lo trovi pronto.

- **Bullet (3):**
  - `Interventi programmati anche quando non ci sei`
  - `Report fotografico dopo ogni passaggio`
  - `Giardino pronto per il tuo arrivo o per i tuoi ospiti`
- **CTA:** `Parliamone su WhatsApp` (messaggio precompilato: `Ciao, ho una casa in Valdelsa ma vivo altrove: vorrei informazioni sulla manutenzione a distanza.`)

### 3.8 Come funziona (processo in 4 passi)

- **H2:** `Come funziona`
- Timeline/step numerati:

1. **Scrivici** — `Mandaci un messaggio su WhatsApp, anche solo due foto del giardino e il comune dove si trova.`
2. **Preventivo scritto in 24 ore** — `Se serve facciamo un sopralluogo gratuito. Poi ricevi un preventivo chiaro, per iscritto, con tutte le voci.`
3. **Veniamo il giorno concordato** — `Fissiamo una data e la rispettiamo. Se qualcosa cambia, ti avvisiamo noi — non sparisce nessuno.`
4. **Ricevi le foto del lavoro finito** — `A fine intervento ti mandiamo le foto del risultato e portiamo via tutti gli sfalci. Con fattura.`

### 3.9 Galleria prima/dopo — **config-driven + placeholder**

- **H2:** `I lavori parlano da soli`
- **Intro:** `Una selezione di interventi recenti in zona, prima e dopo.`

**⚠️ Requisito strutturale esplicito:** anche la galleria è un **array di dati** (es. `src/content/gallery.ts`), non markup scritto a mano. Aggiungere un lavoro = aggiungere un oggetto. Schema suggerito:

```ts
type GalleryItem = {
  id: string;
  serviceId: string;       // collega al servizio (per filtri futuri)
  comune: string;          // es. "San Gimignano"
  label: string;           // es. "Ripristino prato e siepi"
  before: string;          // path immagine "prima"
  after: string;           // path immagine "dopo"
  visible: boolean;
};
```

- **Stato al lancio:** le foto non esistono ancora. La sezione va costruita, funzionante e **VISIBILE di default** (`showGallery: true`), popolata con **2–3 item placeholder dichiarati**: immagini segnaposto neutre con etichetta visibile tipo "Foto in arrivo — primo intervento documentato qui". Obiettivo: vedere la pagina completa nella sua struttura finale; le foto reali sostituiranno i placeholder negli stessi slot, senza cambiare layout. Il flag `showGallery` resta nel config come funzionalità disponibile, ma il default è `true` (il sito resta comunque in locale, non pubblicato).
- **Didascalia obbligatoria per ogni item reale futuro:** comune + tipo di lavoro (serve alla credibilità e alla SEO locale). Mai foto stock o generate: solo lavori veri.
- UI consigliata: slider prima/dopo o coppia affiancata; su mobile swipe. Lazy loading obbligatorio.

### 3.10 Recensioni — **config-driven, visibile con placeholder espliciti**

- **H2:** `Cosa dicono i clienti`

**⚠️ Requisito strutturale:** array `src/content/reviews.ts`:

```ts
type Review = {
  id: string;
  author: string;      // nome reale + iniziale cognome
  comune: string;      // es. "Poggibonsi"
  text: string;
  rating: 1|2|3|4|5;
  source: "google" | "diretta";
  visible: boolean;
};
```

- **Stato al lancio:** ZERO recensioni reali → sezione comunque **VISIBILE di default** (`showReviews: true`), popolata con 2–3 card segnaposto **esplicitamente riconoscibili come tali**: es. autore `[Nome cliente]`, comune `[Comune]`, testo `Recensione in arrivo — qui compariranno le parole dei primi clienti.` **Resta vietato inventare recensioni**, anche "di esempio realistico": il segnaposto deve dichiararsi segnaposto a colpo d'occhio, mai sembrare una recensione vera. Il flag `showReviews` resta nel config come funzionalità disponibile, ma il default è `true` (il sito resta in locale, non pubblicato).
- Quando arriveranno: mostrare nome + paese + stelle; in futuro (profilo Google attivo e pubblico) aggiungere link "Leggi tutte le recensioni su Google". **Per ora nessun link al profilo Google: è in verifica.**

### 3.11 Zona servita

- **H2:** `Dove lavoriamo`
- **Corpo:** `Siamo di Poggibonsi e lavoriamo in tutta la Valdelsa, entro circa 20 km:`
- **Lista comuni (anche questa come array `src/content/areas.ts`, per poterla estendere):** `Poggibonsi · Colle di Val d'Elsa · San Gimignano · Casole d'Elsa · Monteriggioni · Staggia Senese · Gracciano`
- **Riga aggiuntiva:** `Per case vacanza e agriturismi arriviamo anche un po' più lontano: scrivici e vediamo insieme.`
- **Visual:** niente embed Google Maps pesante. Opzioni: lista pulita con icona pin, oppure mappa statica/illustrata leggera della Valdelsa. La lista testuale dei comuni è la parte che conta (SEO + risposta al dubbio "vieni da me?").

### 3.12 FAQ

- **H2:** `Domande frequenti`
- Accordion, 6 voci (anche queste come array `src/content/faq.ts`):

1. **Quanto costa?** — `Dipende dal giardino: dimensioni, stato, accessi. Per questo il preventivo lo facciamo per iscritto e su misura, gratis e in 24 ore. Quello che ti garantiamo è che il prezzo lo sai prima che iniziamo, non dopo.`
2. **Fate fattura?** — `Sempre. Lavoriamo in regola, con fattura e assicurazione. È anche una tutela per te.`
3. **Portate via l'erba e i rami?** — `Sì, lo smaltimento a norma degli sfalci è incluso nei nostri interventi. Il giardino resta pulito.`
4. **Ogni quanto serve la manutenzione?** — `Dipende dal giardino e dalla stagione: in primavera l'erba corre, d'inverno si lavora su potature e pulizie. Con la manutenzione programmata il calendario lo costruiamo insieme, ed è sempre modificabile.`
5. **Non abito in zona: come funziona?** — `È una situazione che conosciamo bene. Concordiamo tutto a distanza su WhatsApp, interveniamo secondo il calendario e dopo ogni passaggio ti mandiamo le foto del lavoro. Molti nostri clienti il giardino lo vedono così.`
6. **In quanto tempo rispondete?** — `Ai messaggi rispondiamo in giornata. Il preventivo scritto arriva entro 24 ore dal sopralluogo (o dalle foto, per i lavori semplici).`

### 3.13 CTA finale

- **H2:** `Vuoi solo un giardino in ordine, senza doverci più pensare?`
- **Corpo:** `Scrivici due righe e due foto. Ti rispondiamo in giornata con il primo passo.`
- **CTA primaria:** `Scrivici su WhatsApp`
- **CTA secondaria:** `Chiama: [NUMERO_TELEFONO]`

### 3.14 Footer

- `Iveisa Giardinaggio — Il verde in ordine, senza pensieri.`
- `Iveisa di Andries Ion · P.IVA [PARTITA_IVA] · Poggibonsi (SI)`
- Contatti: `[NUMERO_TELEFONO]` (tel:) · `WhatsApp` (wa.me) · `[EMAIL — opzionale]`
- Link: Privacy/Cookie policy `[PLACEHOLDER — da predisporre come pagina/route, contenuto legale da inserire prima della pubblicazione]`
- **Nessun link social finché i profili non esistono.** Predisporre gli slot nel config (`socials: []`) ma non renderizzare se vuoti.

---

## 4. Piano CTA / conversione

### 4.1 Gerarchia delle azioni

1. **Primaria: messaggio WhatsApp** (`wa.me/[NUMERO]` con testo precompilato per sezione — vedi copy). È l'unica conversione che conta davvero: bottone dominante, ripetuto a ogni "battuta" della pagina (hero, fine problema, manutenzione, seconde case, CTA finale, barra mobile).
2. **Secondaria: chiamata** (`tel:`) — sempre disponibile ma visivamente subordinata. Serve al pubblico anziano/meno digitale.
3. **Nessun form al lancio.** WhatsApp con messaggio precompilato È il form, con meno attrito. Se in futuro servirà un form (es. per le ads), massimo 4 campi: nome, telefono, comune, "di cosa hai bisogno?".

### 4.2 Elementi obbligatori

- **Barra CTA fissa in basso su mobile** (sticky): due bottoni, `WhatsApp` (primario) + `Chiama` (secondario). Compare dopo lo scroll oltre l'hero, non copre contenuti critici, tap target ≥ 44px.
- **CTA header sempre visibile** anche su mobile (almeno l'icona WhatsApp).
- **Messaggi WhatsApp precompilati differenziati per sezione** (generico / manutenzione / seconde case): oltre a ridurre l'attrito, dicono subito da quale offerta arriva il contatto — misurazione a costo zero.
- **Micro-rassicurazioni accanto a ogni CTA principale:** "Rispondiamo in giornata", "Preventivo gratuito e senza impegno". Abbassano la soglia psicologica del primo messaggio.

### 4.3 Cosa NON fare

- Niente popup, niente chat widget di terze parti, niente banner "iscriviti alla newsletter".
- Niente CTA concorrenti (es. "seguici sui social") nelle sezioni di conversione.
- Niente numeri o contatori finti ("+200 clienti soddisfatti"): zero dati inventati, ovunque.

---

## 5. Checklist SEO locale

> Nota: il sito per ora resta **in locale** (profilo Google in verifica). La SEO va comunque implementata subito, così alla pubblicazione è già tutto pronto. Aggiungere `noindex` SOLO se si farà un deploy di staging pubblico prima del lancio; rimuoverlo al lancio.

### 5.1 Meta e struttura

- **Title:** `Giardiniere a Poggibonsi e Valdelsa | Iveisa Giardinaggio` (≤ 60 caratteri)
- **Meta description:** `Manutenzione giardini a Poggibonsi, Colle di Val d'Elsa e Valdelsa: taglio erba, siepi, potature. Preventivo scritto in 24 ore, fattura, foto a fine lavoro. Scrivici su WhatsApp.` (≤ 160 caratteri)
- **Un solo H1** (quello dell'hero). Gli H2 delle sezioni contengono dove possibile termini di servizio in modo naturale — senza keyword stuffing.
- **URL:** dominio consigliato `iveisagiardinaggio.it` (o `iveisa.it/giardinaggio` se si preferisce il dominio ombrello — decisione di Ion, fuori da questa build; usare placeholder nel config).
- **Lang:** `<html lang="it">`.
- **Open Graph + Twitter card:** title, description, immagine OG `[PLACEHOLDER_OG_IMAGE — 1200×630, da produrre]`.
- **Favicon** e `manifest` basilari.

### 5.2 Keyword di riferimento (da usare con naturalezza nel copy già scritto — non forzarle oltre)

- `giardiniere Poggibonsi` · `giardiniere Colle di Val d'Elsa` · `giardiniere Valdelsa`
- `manutenzione giardini Poggibonsi` · `manutenzione giardino Colle di Val d'Elsa`
- `taglio erba Poggibonsi` · `potatura siepi Valdelsa` · `pulizia giardini San Gimignano`
- `giardiniere case vacanza Valdelsa` · `manutenzione giardino agriturismo Siena`

I comuni nella sezione "Dove lavoriamo" e nelle didascalie della galleria coprono la coda lunga geografica.

### 5.3 Dati strutturati

- **JSON-LD `LocalBusiness`** (sottotipo adatto; in mancanza di uno specifico per giardinaggio va bene `LocalBusiness` con `description` accurata): name `Iveisa Giardinaggio`, `address` (Poggibonsi, SI), `telephone` `[NUMERO_TELEFONO]`, `areaServed` (lista comuni dall'array `areas`), `priceRange` `€€`.
- Campi da lasciare predisposti ma vuoti/commentati finché non esistono: `aggregateRating` (solo con recensioni vere), `url` del profilo Google (solo a verifica completata), `openingHours`.

### 5.4 Immagini e performance

- Alt text descrittivi con comune quando reale (es. `Siepe riquadrata dopo l'intervento, San Gimignano`). Per i placeholder: alt onesto (`Segnaposto — foto in arrivo`).
- Formati moderni (WebP/AVIF), dimensioni responsive, lazy loading sotto la piega.
- Obiettivo: Lighthouse mobile ≥ 90 su Performance e SEO. Niente librerie pesanti per animazioni decorative.

### 5.5 Evoluzioni future (solo predisporre, non costruire ora)

- Pagine per comune (`/giardiniere-san-gimignano`, ecc.) e per servizio: il routing e i dati config-driven devono renderle facili da aggiungere.
- Collegamento sito ↔ profilo Google Business quando sarà pubblico (link reciproci, stesso NAP identico: nome, indirizzo, telefono).

---

## 6. Requisiti tecnici e vincoli di build

### 6.1 Stack e principi

- **Non sovra-ingegnerizzare.** È una one-page statica il cui unico lavoro è convertire: niente CMS, niente backend, niente database, niente analytics invasivi (al massimo un contatore privacy-friendly, decisione rimandata).
- Stack libero purché produca un sito **statico, leggero e deployabile ovunque** (chi lo riceve lavora comodamente con Vite + React + TypeScript + Tailwind: va benissimo, ma una soluzione ancora più statica è accettabile se motivata).
- Mobile-first nel CSS e nelle decisioni di layout; testare a 360–390px di larghezza come caso principale.

### 6.2 Contenuti come dati (requisito centrale, ripetuto perché vincolante)

**Tutto il contenuto ripetibile vive in file di configurazione/dati separati dal layout:**

```
src/content/
  site.ts        // nome, tagline, telefono, whatsapp, messaggi precompilati,
                 // partita IVA, flag globali (showGallery, showReviews), socials[]
  services.ts    // array Service — AGGIUNGERE UN SERVIZIO = aggiungere un oggetto
  gallery.ts     // array GalleryItem
  reviews.ts     // array Review
  areas.ts       // array comuni
  faq.ts         // array FAQ
```

Il motivo è operativo: l'attività crescerà per aggiunta di skill/servizi (esempio concreto già previsto: potatura in quota). Aggiornare il sito deve significare **modificare un array e ricompilare**, mai ridisegnare una sezione. I componenti devono quindi reggere elegantemente numeri variabili di elementi (griglie che si riflowano, nessun layout che presuppone "esattamente 6 card").

### 6.3 Gestione placeholder (foto/video/recensioni non ancora esistenti)

- Ogni asset mancante è un **placeholder dichiarato e riconoscibile**: blocco neutro con etichetta (`Foto in arrivo`), mai immagini stock o AI spacciabili per lavori reali, mai testi inventati che sembrano dati veri.
- Sezioni interamente dipendenti da asset reali (galleria, recensioni) sono **costruite, testate e VISIBILI di default** con placeholder dichiarati (`showGallery: true`, `showReviews: true` in `site.ts`): la pagina deve mostrarsi da subito nella sua struttura finale completa. I flag restano come funzionalità disponibile (spegnere una sezione = flippare un boolean), ma non vanno usati ora. Sostituire i placeholder in futuro = riempire l'array con i dati reali, negli stessi slot.
- Un commento in testa a ogni file di content elenca cosa manca e in che formato va fornito (es. `before/after: JPG orizzontali min 1600px, stessa inquadratura`).

### 6.4 Design (direzione, senza vincolare l'esecuzione)

- Pulito, caldo, concreto: deve sembrare il sito di un artigiano vero e in ordine, non un template SaaS né una landing "AI-generated". Poche decorazioni, molta leggibilità, contrasto forte per il pubblico anziano.
- Tipografia leggibile anche a corpo grande; verde come famiglia cromatica naturale ma senza cliché (niente foglioline decorative ovunque, niente icone sparkle/stelline).
- Le CTA WhatsApp usano un verde riconoscibile come tale; il resto della palette non deve competere con esse.

### 6.5 Fuori scope di questa build

- Copy: è definitivo in questo brief, non riscriverlo.
- Profilo Google, recensioni, foto: arrivano da altri flussi di lavoro.
- Deploy/pubblicazione: il sito resta in locale; consegnare build funzionante + istruzioni per aggiornare i file di content.

---

## 7. Definition of done

1. One-page completa con tutte le 14 sezioni di §2, copy di §3 applicato testualmente.
2. Contenuti interamente config-driven (§6.2): aggiungere un servizio di prova all'array e verificarne il render senza toccare componenti.
3. Galleria e recensioni costruite e **visibili** con dati placeholder chiaramente segnaposto; flag `showGallery`/`showReviews` presenti nel config con default `true`.
4. CTA WhatsApp/telefono funzionanti con numeri placeholder, barra sticky mobile presente.
5. SEO on-page di §5 implementata (meta, JSON-LD con campi futuri commentati, alt, OG).
6. Lighthouse mobile ≥ 90 (Performance, SEO, Accessibility).
7. Nessuna parola bandita nel rendered output; nessun dato inventato; nessun riferimento ad attività diverse dal giardinaggio.
