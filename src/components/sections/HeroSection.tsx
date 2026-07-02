import { useContactLinks } from "@/hooks/useContactLinks";
import { WhatsAppButton } from "@/components/ui/WhatsAppButton";
import { PhoneButton } from "@/components/ui/PhoneButton";
import { PlaceholderBlock } from "@/components/ui/PlaceholderBlock";

export function HeroSection() {
  const { waGenerico, telHref, phone } = useContactLinks();

  return (
    <section className="bg-cream px-6 py-[clamp(56px,8vw,100px)] pb-[clamp(64px,9vw,110px)]">
      <div className="mx-auto grid max-w-container animate-fade-up grid-cols-1 items-center gap-[clamp(36px,5vw,64px)] min-[440px]:grid-cols-[repeat(auto-fit,minmax(min(100%,440px),1fr))]">
        <div>
          <h1 className="mb-5 text-balance font-display text-[clamp(34px,5vw,54px)] font-extrabold leading-[1.08] tracking-tight text-blu">
            Il giardiniere che risponde, viene, e ti lascia il giardino in ordine.
          </h1>
          <p className="mb-7 max-w-[56ch] text-[clamp(18px,2vw,20px)] leading-relaxed">
            Manutenzione del verde a Poggibonsi, Colle di Val d&apos;Elsa e in tutta la Valdelsa. Preventivo scritto entro 24 ore, lavoro in regola con fattura, e le foto del risultato a fine intervento.
          </p>
          <div className="flex flex-wrap items-center gap-3.5">
            <WhatsAppButton href={waGenerico}>Scrivici su WhatsApp</WhatsAppButton>
            <PhoneButton href={telHref}>Chiama: {phone}</PhoneButton>
          </div>
          <p className="mt-4 text-[15px] text-[#75808C]">
            Rispondiamo in giornata. Il preventivo è gratuito e senza impegno.
          </p>
        </div>
        <PlaceholderBlock
          alt="Segnaposto — foto in arrivo"
          caption="[FOTO_HERO — giardino reale curato in Valdelsa, orizzontale, luce naturale. No stock, no AI.]"
        />
      </div>
    </section>
  );
}