import { useContactLinks } from "@/hooks/useContactLinks";
import { WhatsAppButton } from "@/components/ui/WhatsAppButton";
import { PhoneButton } from "@/components/ui/PhoneButton";

export function CtaFinaleSection() {
  const { waGenerico, telHref, phone } = useContactLinks();

  return (
    <section id="contatti" className="bg-blu px-5 py-[clamp(72px,10vw,120px)] sm:px-6">
      <div className="mx-auto max-w-[760px] text-center">
        <h2 className="mb-4 text-balance font-display text-[clamp(28px,4.2vw,44px)] font-bold leading-[1.15] tracking-tight text-[#F7F3EA]">
          Vuoi solo un giardino in ordine, senza doverci più pensare?
        </h2>
        <p className="mb-8 text-[19px] leading-relaxed text-[#F7F3EA]/85">
          Scrivici due righe e due foto. Ti rispondiamo in giornata con il primo passo.
        </p>
        <div className="flex flex-wrap items-center justify-center gap-3.5">
          <WhatsAppButton href={waGenerico}>Scrivici su WhatsApp</WhatsAppButton>
          <PhoneButton href={telHref} variant="outline-light">
            Chiama: {phone}
          </PhoneButton>
        </div>
        <p className="mt-[18px] text-[15px] text-[#F7F3EA]/65">
          Rispondiamo in giornata. Il preventivo è gratuito e senza impegno.
        </p>
      </div>
    </section>
  );
}