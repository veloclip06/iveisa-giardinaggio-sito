import { useContactLinks } from "@/hooks/useContactLinks";

export function ProblemaSection() {
  const { waGenerico } = useContactLinks();

  return (
    <section className="bg-cream px-5 py-[clamp(64px,9vw,112px)] sm:px-6">
      <div className="mx-auto max-w-[780px]">
        <h2 className="mb-[22px] text-balance font-display text-[clamp(28px,4vw,40px)] font-bold leading-[1.15] tracking-tight text-blu">
          Il problema non è trovare un giardiniere. È trovarne uno che risponde.
        </h2>
        <p className="mb-4 text-lg leading-[1.68]">
          Chi ha un giardino lo sa: il difficile non è il taglio dell&apos;erba, è tutto il resto. Il giardiniere che non richiama. Il preventivo detto a voce e poi &quot;aggiustato&quot; alla fine. L&apos;appuntamento saltato senza una parola. E il giardino che intanto cresce.
        </p>
        <p className="mb-4 text-lg leading-[1.68]">
          Noi lavoriamo al contrario: rispondiamo quando ci scrivi, mettiamo il preventivo per iscritto prima di iniziare, veniamo il giorno concordato, e quando abbiamo finito ti mandiamo le foto del lavoro. Tutto con fattura.
        </p>
        <p className="mb-6 text-lg leading-[1.68]">
          Niente promesse: è semplicemente il nostro modo di lavorare, e lo puoi verificare dal primo messaggio.
        </p>
        <a href={waGenerico} className="text-[17px] font-bold text-whatsapp-hover underline underline-offset-4">
          Mettici alla prova: scrivici su WhatsApp →
        </a>
      </div>
    </section>
  );
}