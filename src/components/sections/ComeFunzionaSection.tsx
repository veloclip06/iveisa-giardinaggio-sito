const steps = [
  { n: "1", title: "Scrivici", text: "Mandaci un messaggio su WhatsApp, anche solo due foto del giardino e il comune dove si trova." },
  { n: "2", title: "Preventivo scritto in 24 ore", text: "Se serve facciamo un sopralluogo gratuito. Poi ricevi un preventivo chiaro, per iscritto, con tutte le voci." },
  { n: "3", title: "Veniamo il giorno concordato", text: "Fissiamo una data e la rispettiamo. Se qualcosa cambia, ti avvisiamo noi — non sparisce nessuno." },
  { n: "4", title: "Ricevi le foto del lavoro finito", text: "A fine intervento ti mandiamo le foto del risultato e portiamo via tutti gli sfalci. Con fattura." },
];

export function ComeFunzionaSection() {
  return (
    <section id="come-funziona" className="bg-cream-dark px-5 py-[clamp(64px,9vw,112px)] sm:px-6">
      <div className="mx-auto max-w-container">
        <h2 className="mb-10 font-display text-[clamp(28px,4vw,40px)] font-bold leading-[1.15] tracking-tight text-blu">
          Come funziona
        </h2>
        <div className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,240px),1fr))] gap-[26px]">
          {steps.map((step) => (
            <div key={step.n}>
              <div className="mb-3 font-display text-[44px] font-extrabold leading-none text-gold">{step.n}</div>
              <h3 className="mb-2 font-display text-xl font-bold text-blu">{step.title}</h3>
              <p className="m-0 text-[16.5px] leading-relaxed">{step.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}