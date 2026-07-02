import { useContactLinks } from "@/hooks/useContactLinks";
import { WhatsAppButton } from "@/components/ui/WhatsAppButton";
import { CheckMark } from "@/components/ui/CheckMark";

const bullets = [
  "Calendario concordato in base al tuo giardino e alla stagione",
  "Prezzo definito in anticipo, per iscritto: nessuna sorpresa",
  "Foto dopo ogni passaggio, anche se non sei in casa",
  "Priorità sugli interventi extra quando ti servono",
];

export function ManutenzioneSection() {
  const { waManutenzione } = useContactLinks();

  return (
    <section id="manutenzione" className="bg-blu px-5 py-[clamp(72px,10vw,120px)] sm:px-6">
      <div className="mx-auto max-w-[900px]">
        <p className="mb-3.5 font-display text-sm font-bold uppercase tracking-[0.12em] text-gold-light">
          La formula che preferiscono i nostri clienti
        </p>
        <h2 className="mb-[18px] text-balance font-display text-[clamp(28px,4vw,42px)] font-bold leading-[1.15] tracking-tight text-[#F7F3EA]">
          Manutenzione programmata: il giardino in ordine tutto l&apos;anno, senza doverci pensare.
        </h2>
        <p className="mb-8 max-w-[62ch] text-[18.5px] leading-[1.65] text-[#F7F3EA]/85">
          Invece di chiamare un giardiniere ogni volta che l&apos;erba è già alta, concordiamo insieme un calendario: noi veniamo quando serve, tu non devi ricordarti di niente.
        </p>
        <div className="mb-9 grid grid-cols-[repeat(auto-fit,minmax(min(100%,340px),1fr))] gap-3.5">
          {bullets.map((text) => (
            <div key={text} className="flex items-start gap-3">
              <CheckMark />
              <span className="text-[17px] leading-snug text-[#F7F3EA]">{text}</span>
            </div>
          ))}
        </div>
        <div className="flex flex-wrap items-center gap-4">
          <WhatsAppButton href={waManutenzione}>Chiedi un preventivo per la manutenzione</WhatsAppButton>
          <span className="text-[15px] text-[#F7F3EA]/70">Preventivo gratuito e senza impegno.</span>
        </div>
      </div>
    </section>
  );
}